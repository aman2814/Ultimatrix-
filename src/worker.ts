interface AssetFetcher {
  fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
}

export interface Env {
  ASSETS: AssetFetcher;
}

const CANONICAL_HOST = 'ultimatrixcalculator.com';
const WWW_HOST = `www.${CANONICAL_HOST}`;
const FILE_EXTENSION_RE = /\/[^/]+\.[a-z0-9]{1,10}$/i;
const INDEX_HTML_RE = /(.*)\/index\.html$/i;

function isProductionHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  return lower === CANONICAL_HOST || lower === WWW_HOST;
}

function isHttpsRequest(request: Request, url: URL): boolean {
  if (url.protocol === 'https:') {
    return true;
  }

  // Respect proxy-terminated HTTPS headers to prevent redirect loops
  // when Cloudflare "Always Use HTTPS" or Flexible/Full TLS is active.
  const forwardedProto = request.headers.get('x-forwarded-proto');
  if (forwardedProto && forwardedProto.split(',')[0].trim().toLowerCase() === 'https') {
    return true;
  }

  const cfVisitor = request.headers.get('cf-visitor');
  if (cfVisitor && /"scheme"\s*:\s*"https"/i.test(cfVisitor)) {
    return true;
  }

  return false;
}

function isFileAssetPath(pathname: string): boolean {
  if (pathname === '/sitemap.xml' || pathname === '/robots.txt' || pathname === '/404.html') {
    return true;
  }
  if (pathname.startsWith('/assets/') || pathname.startsWith('/images/')) {
    return true;
  }
  return FILE_EXTENSION_RE.test(pathname);
}

function normalizePathname(rawPathname: string): string {
  let pathname = rawPathname.replace(/\/{2,}/g, '/');
  if (!pathname.startsWith('/')) {
    pathname = `/${pathname}`;
  }

  if (pathname === '/' || isFileAssetPath(pathname)) {
    // Strip explicit /index.html while keeping /404.html and other real files intact
    const indexMatch = pathname.match(INDEX_HTML_RE);
    if (indexMatch) {
      return indexMatch[1] ? `${indexMatch[1]}/` : '/';
    }
    return pathname;
  }

  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

export function resolveCanonicalRedirect(request: Request): string | null {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return null;
  }

  const url = new URL(request.url);
  if (url.pathname.startsWith('/api/')) {
    return null;
  }

  const prodHost = isProductionHost(url.hostname);
  const needsHttps = prodHost && !isHttpsRequest(request, url);
  const needsApex = prodHost && url.hostname.toLowerCase() === WWW_HOST;
  const normalizedPath = normalizePathname(url.pathname);
  const needsPathFix = normalizedPath !== url.pathname;

  if (!needsHttps && !needsApex && !needsPathFix) {
    return null;
  }

  const targetProtocol = prodHost ? 'https:' : url.protocol;
  const targetHost = prodHost ? CANONICAL_HOST : url.host;
  return `${targetProtocol}//${targetHost}${normalizedPath}${url.search}`;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const redirectUrl = resolveCanonicalRedirect(request);
    if (redirectUrl) {
      return new Response(null, {
        status: 301,
        headers: {
          Location: redirectUrl,
          'Cache-Control': 'public, max-age=3600',
        },
      });
    }

    const response = await env.ASSETS.fetch(request);

    // Ensure 404 responses always emit X-Robots-Tag: noindex, nofollow
    if (response.status === 404) {
      const headers = new Headers(response.headers);
      if (!headers.has('X-Robots-Tag')) {
        headers.set('X-Robots-Tag', 'noindex, nofollow');
      }
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers,
      });
    }

    return response;
  },
};
