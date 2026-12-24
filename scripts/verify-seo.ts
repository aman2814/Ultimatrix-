import fs from 'node:fs';
import path from 'node:path';
import { CALCULATORS } from '../src/data/calculators';
import { getInfoPageContent, InfoPageSlug } from '../src/data/infoPages';
import { getLocalizedCalculator } from '../src/i18n/calculators';
import { SUPPORTED_LANGS } from '../src/i18n/ui';
import { DEFAULT_SITE_URL, normalizeBaseUrl } from '../src/seo/siteUrl';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const CANONICAL_ORIGIN = normalizeBaseUrl(process.env.NEXT_PUBLIC_SITE_URL || process.env.VITE_SITE_URL) || DEFAULT_SITE_URL;
const EXPECTED_HREFLANG_COUNT = SUPPORTED_LANGS.length + 1; // 14 locales + x-default
const FILE_EXT_RE = /\.(xml|txt|json|png|jpg|jpeg|svg|webp|ico|css|js)$/i;

const HANGUL_RE = /[\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F]/;
const ARABIC_RE = /[\u0600-\u06FF]/;
const CJK_KANA_RE = /[\u3040-\u30FF]/;
const HAN_RE = /[\u4E00-\u9FFF]/;

// Native language names intentionally displayed in footer/language switcher on all locales
const ALLOWED_NATIVE_LABELS = ['日本語', '한국어', 'العربية', '繁體中文'];

const errors: string[] = [];
const warnings: string[] = [];

function walkHtml(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out.sort();
}

function stripAllowedNativeLabels(text: string): string {
  return ALLOWED_NATIVE_LABELS.reduce((acc, label) => acc.split(label).join(''), text);
}

function validateJsonLdObject(rel: string, obj: Record<string, unknown>) {
  if (typeof obj.url === 'string' && (!obj.url.startsWith(`${CANONICAL_ORIGIN}/`) || !obj.url.endsWith('/'))) {
    errors.push(`${rel}: JSON-LD url non-canonical -> ${obj.url}`);
  }
  const publisher = obj.publisher as Record<string, unknown> | undefined;
  if (
    publisher &&
    typeof publisher.url === 'string' &&
    (!publisher.url.startsWith(`${CANONICAL_ORIGIN}/`) || !publisher.url.endsWith('/'))
  ) {
    errors.push(`${rel}: JSON-LD publisher.url non-canonical -> ${publisher.url}`);
  }
  const isPartOf = obj.isPartOf as Record<string, unknown> | undefined;
  if (
    isPartOf &&
    typeof isPartOf.url === 'string' &&
    (!isPartOf.url.startsWith(`${CANONICAL_ORIGIN}/`) || !isPartOf.url.endsWith('/'))
  ) {
    errors.push(`${rel}: JSON-LD isPartOf.url non-canonical -> ${isPartOf.url}`);
  }
  const items = Array.isArray(obj.itemListElement) ? obj.itemListElement : [];
  for (const el of items) {
    const item = String((el as Record<string, unknown>).item ?? '').split('#')[0];
    if (item && (!item.startsWith(`${CANONICAL_ORIGIN}/`) || !item.endsWith('/'))) {
      errors.push(`${rel}: BreadcrumbList item non-canonical -> ${item}`);
    }
  }
}

function checkPrerenderedHtml() {
  if (!fs.existsSync(DIST_DIR)) {
    errors.push(`dist/ directory not found at ${DIST_DIR}`);
    return;
  }

  const htmlFiles = walkHtml(DIST_DIR);
  const hreflangMapByUrl = new Map<string, Set<string>>();
  const seenTitles = new Map<string, string>();
  const expectedHostname = new URL(CANONICAL_ORIGIN).hostname;

  for (const file of htmlFiles) {
    const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
    if (rel === '404.html') continue;

    const routePath = rel === 'index.html' ? '/' : `/${rel.replace(/index\.html$/, '')}`;
    const expectedUrl = `${CANONICAL_ORIGIN}${routePath}`;
    const html = fs.readFileSync(file, 'utf-8');
    const htmlLang = html.match(/<html\b[^>]*\blang="([^"]+)"/i)?.[1] ?? '';

    // 1. Canonical tag: exactly 1, https apex, trailing slash, self-referencing
    const canonicals = [
      ...html.matchAll(/<link\b[^>]*\brel="canonical"[^>]*\bhref="([^"]+)"/gi),
    ].map((m) => m[1]);
    if (canonicals.length !== 1 || canonicals[0] !== expectedUrl) {
      errors.push(`${rel}: canonical mismatch (got ${JSON.stringify(canonicals)}, expected ${expectedUrl})`);
    }

    // 2. Duplicate <title> detection across routes
    const titleMatch = html.match(/<title>([^<]+)<\/title>/i)?.[1]?.trim();
    if (!titleMatch) {
      errors.push(`${rel}: missing <title>`);
    } else if (seenTitles.has(titleMatch)) {
      errors.push(`${rel}: duplicate <title> "${titleMatch}" (also on ${seenTitles.get(titleMatch)})`);
    } else {
      seenTitles.set(titleMatch, rel);
    }

    // 3. og:url matches canonical
    const ogUrl = html.match(/<meta\b[^>]*\bproperty="og:url"[^>]*\bcontent="([^"]+)"/i)?.[1];
    if (ogUrl !== expectedUrl) {
      errors.push(`${rel}: og:url mismatch (got ${ogUrl}, expected ${expectedUrl})`);
    }

    // 4. hreflang alternates: count, origin, trailing slash, self-reference
    const alts = [
      ...html.matchAll(/<link\b[^>]*\brel="alternate"[^>]*\bhreflang="([^"]+)"[^>]*\bhref="([^"]+)"/gi),
    ];
    if (alts.length !== EXPECTED_HREFLANG_COUNT) {
      errors.push(`${rel}: expected ${EXPECTED_HREFLANG_COUNT} hreflang tags, got ${alts.length}`);
    }
    const altByCode = new Map<string, string>();
    for (const [, code, href] of alts) {
      altByCode.set(code, href);
      if (!href.startsWith(`${CANONICAL_ORIGIN}/`) || !href.endsWith('/')) {
        errors.push(`${rel}: non-canonical hreflang [${code}] -> ${href}`);
      }
    }
    if (altByCode.get(htmlLang) !== expectedUrl) {
      errors.push(`${rel}: hreflang self [${htmlLang}]=${altByCode.get(htmlLang)} != ${expectedUrl}`);
    }
    hreflangMapByUrl.set(expectedUrl, new Set(altByCode.values()));

    // 5. Internal <a href> checks: no http://, no www, trailing slash on page routes
    for (const match of html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/gi)) {
      const href = match[1];
      if (!href || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('#')) {
        continue;
      }
      if (/^http:\/\//i.test(href)) {
        errors.push(`${rel}: insecure http:// link -> ${href}`);
        continue;
      }
      if (/^https?:\/\//i.test(href)) {
        try {
          const parsed = new URL(href);
          if (parsed.hostname.toLowerCase() === `www.${expectedHostname.toLowerCase()}`) {
            errors.push(`${rel}: www host link -> ${href}`);
          }
        } catch {
          errors.push(`${rel}: malformed absolute link -> ${href}`);
        }
        continue;
      }
      if (href.startsWith('/')) {
        const pathOnly = href.split('#')[0].split('?')[0];
        if (!FILE_EXT_RE.test(pathOnly) && !pathOnly.endsWith('/')) {
          errors.push(`${rel}: internal link missing trailing slash -> ${href}`);
        }
      }
    }

    // 6. All JSON-LD <script> tags (safe iteration over every block)
    const ldScripts = [
      ...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi),
    ];
    if (ldScripts.length === 0) {
      errors.push(`${rel}: missing JSON-LD script`);
    } else {
      for (let i = 0; i < ldScripts.length; i++) {
        try {
          const parsed = JSON.parse(ldScripts[i][1]);
          const nodes = Array.isArray(parsed) ? parsed : [parsed];
          for (const node of nodes) {
            if (node && typeof node === 'object') {
              validateJsonLdObject(rel, node as Record<string, unknown>);
            }
          }
        } catch {
          errors.push(`${rel}: invalid JSON-LD in script #${i + 1}`);
        }
      }
    }

    // 7. Cross-locale script leakage in visible HTML text
    const visibleText = stripAllowedNativeLabels(
      html
        .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
        .replace(/<[^>]+>/g, ' ')
    );
    if (htmlLang !== 'ko' && HANGUL_RE.test(visibleText)) {
      errors.push(`${rel} (lang=${htmlLang}): unexpected Hangul characters in body`);
    }
    if (htmlLang !== 'ar' && ARABIC_RE.test(visibleText)) {
      errors.push(`${rel} (lang=${htmlLang}): unexpected Arabic characters in body`);
    }
    if (htmlLang !== 'ja' && CJK_KANA_RE.test(visibleText)) {
      errors.push(`${rel} (lang=${htmlLang}): unexpected Japanese Kana characters in body`);
    }
    if (!['ja', 'zh-TW', 'ko'].includes(htmlLang) && HAN_RE.test(visibleText)) {
      errors.push(`${rel} (lang=${htmlLang}): unexpected CJK Han characters in body`);
    }
  }

  // 8. Reciprocal hreflang check
  for (const [src, targets] of hreflangMapByUrl.entries()) {
    for (const target of targets) {
      const back = hreflangMapByUrl.get(target);
      if (!back || !back.has(src)) {
        errors.push(`Non-reciprocal hreflang: ${src} -> ${target}`);
      }
    }
  }
}

function checkSitemapAndRobots() {
  const sitemapPath = path.join(DIST_DIR, 'sitemap.xml');
  if (!fs.existsSync(sitemapPath)) {
    errors.push('dist/sitemap.xml is missing');
  } else {
    const xml = fs.readFileSync(sitemapPath, 'utf-8');
    const urls = [
      ...[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]),
      ...[...xml.matchAll(/href="([^"]+)"/g)].map((m) => m[1]),
    ];
    for (const u of urls) {
      if (!u.startsWith(`${CANONICAL_ORIGIN}/`) || !u.endsWith('/')) {
        errors.push(`sitemap.xml non-canonical URL -> ${u}`);
      }
    }
  }

  const robotsPath = path.join(DIST_DIR, 'robots.txt');
  if (!fs.existsSync(robotsPath)) {
    errors.push('dist/robots.txt is missing');
  } else {
    const txt = fs.readFileSync(robotsPath, 'utf-8');
    const expectedSitemapLine = `Sitemap: ${CANONICAL_ORIGIN}/sitemap.xml`;
    if (!txt.includes(expectedSitemapLine)) {
      errors.push(`robots.txt missing expected line: "${expectedSitemapLine}"`);
    }
  }
}

function checkLocalizationGating() {
  // Ensure no non-English calculator page still leaks verbatim English formulaNotes, workedExample, or table data
  const infoSlugs: InfoPageSlug[] = ['/about', '/privacy-policy', '/terms-and-conditions', '/contact'];

  for (const lang of SUPPORTED_LANGS) {
    if (lang === 'en') continue;
    for (const base of CALCULATORS) {
      const loc = getLocalizedCalculator(base, lang);
      if (loc === base) {
        errors.push(`i18n missing calculator entry: [${lang}] ${base.slug}`);
        continue;
      }
      if (loc.formulaNotes && loc.formulaNotes === base.formulaNotes) {
        errors.push(`i18n leaked EN formulaNotes: [${lang}] ${base.slug}`);
      }
      if (loc.workedExample && loc.workedExample === base.workedExample) {
        errors.push(`i18n leaked EN workedExample: [${lang}] ${base.slug}`);
      }
      if (loc.tableHeaders.length > 0 && JSON.stringify(loc.tableHeaders) === JSON.stringify(base.tableHeaders)) {
        errors.push(`i18n leaked EN tableHeaders: [${lang}] ${base.slug}`);
      }
      if (loc.tableRows.length > 0 && JSON.stringify(loc.tableRows) === JSON.stringify(base.tableRows)) {
        errors.push(`i18n leaked EN tableRows: [${lang}] ${base.slug}`);
      }
    }

    // Warn on info page body sections still falling back to English
    for (const slug of infoSlugs) {
      const en = getInfoPageContent(slug, 'en');
      const loc = getInfoPageContent(slug, lang);
      if (JSON.stringify(loc.sections) === JSON.stringify(en.sections)) {
        warnings.push(`i18n EN fallback info sections: [${lang}] ${slug}`);
      }
    }
  }

  // Ensure /ko/compound-interest-calculator/ retains full Korean extras
  const ciBase = CALCULATORS.find((c) => c.slug === '/compound-interest-calculator');
  if (ciBase) {
    const ciKo = getLocalizedCalculator(ciBase, 'ko');
    if (!ciKo.formulaNotes || !ciKo.workedExample || ciKo.tableHeaders.length === 0 || ciKo.tableRows.length === 0) {
      errors.push('Expected /ko/compound-interest-calculator/ to retain full localized Korean extras.');
    }
  }

  // Ensure ja and fr secondary FAQs do not repeat verbatim across tools
  for (const lang of ['ja', 'fr'] as const) {
    const counts = new Map<string, number>();
    for (const base of CALCULATORS) {
      const loc = getLocalizedCalculator(base, lang);
      for (const faq of loc.faqs) {
        counts.set(faq.question, (counts.get(faq.question) ?? 0) + 1);
      }
    }
    for (const [q, n] of counts.entries()) {
      if (n > 1) {
        errors.push(`Duplicate FAQ question in [${lang}] (${n}x): ${q}`);
      }
    }
  }
}

checkPrerenderedHtml();
checkSitemapAndRobots();
checkLocalizationGating();

if (warnings.length > 0) {
  console.warn(`[verify-seo] ${warnings.length} info-page localization warning(s):`);
  for (const w of warnings.slice(0, 10)) console.warn(`  - ${w}`);
  if (warnings.length > 10) console.warn(`  ... and ${warnings.length - 10} more`);
}

if (errors.length > 0) {
  console.error(`[verify-seo] FAILED with ${errors.length} error(s):`);
  for (const e of errors.slice(0, 50)) console.error(`  - ${e}`);
  if (errors.length > 50) console.error(`  ... and ${errors.length - 50} more`);
  process.exit(1);
}

console.log('[verify-seo] PASSED — 0 errors across all prerendered HTML, canonicals, hreflang, links, JSON-LD, sitemap, robots.txt, and localization gates.');
