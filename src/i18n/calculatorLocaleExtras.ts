import { CalculatorDefinition, CalculatorFaq } from '../data/calculators';
import { Lang } from './ui';

export type NonEnglishLang = Exclude<Lang, 'en'>;

export interface CalculatorExtraFields {
  shortName?: string;
  formulaTitle?: string;
  formulaExpression?: string;
  formulaNotes?: string;
  workedExample?: string;
  tableTitle?: string;
  tableHeaders?: string[];
  tableRows?: string[][];
  faqs?: CalculatorFaq[];
}

export const KO_COMPOUND_INTEREST_EXTRAS: CalculatorExtraFields = {
  shortName: '복리계산기',
  formulaTitle: '거치식 및 적립식 복리 계산 공식',
  formulaExpression:
    '거치식: FV = P × (1 + r/n)^(n×t)   |   월 적립식(월복리): FV = PMT × [((1 + r/12)^(12×t) − 1) ÷ (r/12)] × (1 + r/12)',
  formulaNotes:
    'P는 초기 투자 원금, PMT는 매월 추가 적립금, r은 연 이자율(소수), n은 연간 복리 횟수(일복리 365, 월복리 12, 분기복리 4, 연복리 1), t는 투자 기간(년)입니다.',
  workedExample:
    '초기 원금 1,000만 원에 매월 50만 원씩 연 8% 월복리로 10년(120개월) 투자하면 총 투자 원금은 7,000만 원, 세전 복리 이자는 약 4,475만 원이 되어 최종 평가액은 약 1억 1,475만 원이 됩니다.',
  tableTitle: '초기 원금 1,000만 원 기준 연복리 vs 월복리 수익 비교 (세전)',
  tableHeaders: ['투자 기간', '연 5% (월복리)', '연 8% (월복리)', '연 10% (월복리)', '연 12% (월복리)'],
  tableRows: [
    ['5년', '12,833,587원', '14,898,457원', '16,453,089원', '18,166,967원'],
    ['10년', '16,470,095원', '22,196,402원', '27,070,415원', '33,003,869원'],
    ['15년', '21,137,039원', '33,069,214원', '44,539,195원', '59,958,020원'],
    ['20년', '27,126,403원', '49,268,028원', '73,280,736원', '108,925,537원'],
    ['30년', '44,677,443원', '109,357,297원', '198,373,994원', '359,496,413원'],
  ],
  faqs: [
    {
      question: '복리계산기는 어떻게 사용하며 복리 계산 공식은 무엇인가요?',
      answer:
        '초기 투자 원금, 매월 추가 적립금(거치식만 계산하려면 0원), 연 수익률(%), 투자 기간(년), 복리 주기(일복리·월복리·분기복리·연복리)를 입력하면 즉시 결과가 계산됩니다. 거치식 복리 공식은 FV = P × (1 + r/n)^(n×t)이며, 이자가 원금에 재투자되어 다음 기간의 이자를 다시 불려줍니다.',
    },
    {
      question: '단리와 복리의 차이는 무엇이며 왜 장기 투자에서 복리가 유리한가요?',
      answer:
        '단리는 최초 원금에 대해서만 매 기간 동일한 이자가 붙지만, 복리는 원금에 붙은 이자까지 새로운 원금에 합산되어 이자에 이자가 붙습니다. 예를 들어 1,000만 원을 연 10%로 20년 운용하면 단리는 3,000만 원이지만, 월복리는 약 7,328만 원으로 2.4배 이상 격차가 벌어집니다.',
    },
    {
      question: '일복리, 월복리, 연복리 중 어느 주기가 가장 수익률이 높나요?',
      answer:
        '동일한 명목 연이자율(%)이라면 이자 정산 횟수(n)가 많은 일복리(365회) > 월복리(12회) > 분기복리(4회) > 연복리(1회) 순서로 실효 수익률(EAR)이 높아집니다. 예를 들어 연 10% 기준 실효 이자율은 연복리 10.00%, 월복리 10.47%, 일복리 10.52%입니다.',
    },
    {
      question: '72의 법칙이란 무엇이며 원금이 2배 되는 기간은 어떻게 구하나요?',
      answer:
        '72의 법칙은 복리 투자 시 원금이 2배로 불어나는 데 걸리는 대략적인 햇수를 구하는 공식(72 ÷ 연 수익률%)입니다. 연 8% 복리 수익률이라면 72 ÷ 8 = 약 9년마다 자산이 두 배가 되며, 연 12%라면 약 6년이 걸립니다.',
    },
    {
      question: '한국 예적금 이자소득세 15.4%와 비과세 계좌(ISA·연금저축)는 어떤 차이가 있나요?',
      answer:
        '한국 일반 예금·적금 및 배당소득에는 이자소득세 14%와 지방소득세 1.4%를 합한 15.4%가 원천징수됩니다. 복리계산기에서 "일반과세(15.4%)"를 선택하면 세후 실수령액을 바로 확인할 수 있으며, ISA(개인종합자산관리계좌)나 연금저축·IRP를 활용하면 과세이연과 절세 효과로 복리 눈덩이 속도가 더욱 빨라집니다.',
    },
    {
      question: '주식, ETF, 미국 배당주 적립식 투자에도 복리계산기를 활용할 수 있나요?',
      answer:
        '네, 가능합니다. 매월 일정 금액을 S&P 500 ETF, 나스닥 100, 배당성장주 등에 적립식으로 투자하고 배당금을 재투자할 때 예상 연평균 수익률(CAGR)과 월 적립금을 입력하면 10년·20년·30년 후 은퇴 자산 목표를 현실적으로 시뮬레이션할 수 있습니다.',
    },
  ],
};

export const LOCALIZED_FAQ_QUESTIONS: Partial<Record<NonEnglishLang, Record<string, string>>> = {
  es: {
    '/bmi-calculator': '¿Cómo se calcula el Índice de Masa Corporal (IMC) en kg/cm y libras?',
    '/bmi-calculator/men': '¿Cuál es el rango de IMC saludable para hombres adultos y deportistas?',
    '/bmi-calculator/women': '¿Cómo se interpreta el IMC femenino según la edad y la grasa corporal?',
    '/child-bmi-calculator': '¿Por qué el IMC infantil (2 a 19 años) utiliza percentiles por edad y sexo?',
    '/bmi-calculator-by-age': '¿Cambia la interpretación del IMC saludable desde la infancia hasta la tercera edad?',
    '/height-calculator': '¿Cómo se convierten pies y pulgadas a cm y se estima la estatura futura?',
    '/pregnancy-due-date-calculator': '¿Cómo se calcula la fecha probable de parto desde la última regla o FIV?',
    '/dog-pregnancy-due-date-calculator': '¿Cuántos días dura el embarazo de una perra y cómo se calcula el parto?',
    '/age-calculator': '¿Cómo se calcula la edad cronológica exacta en años, meses y días?',
    '/child-age-calculator': '¿Cómo se miden los meses y semanas exactos de un bebé para controles pediátricos?',
    '/date-calculator': '¿Cómo cuenta esta calculadora los días exactos entre dos fechas y años bisiestos?',
    '/time-duration-calculator': '¿Cómo se calcula el tiempo transcurrido entre dos horas o jornadas?',
    '/percentage-calculator': '¿Cuáles son las tres fórmulas principales para calcular porcentajes?',
    '/cgpa-to-percentage-calculator': '¿Cómo se convierte el promedio CGPA en escala de 10, 5 o 4 a porcentaje?',
    '/gpa-calculator': '¿Cómo se calcula el GPA universitario ponderado por créditos en escala 4.0?',
    '/high-school-gpa-calculator': '¿Cuál es la diferencia entre el GPA de secundaria no ponderado y el ponderado (AP/IB)?',
    '/weight-loss-percentage-calculator': '¿Cuál es la fórmula para calcular el porcentaje de pérdida de peso corporal?',
    '/scientific-calculator': '¿Qué funciones trigonométricas, logarítmicas y modos angulares incluye?',
    '/casio-fx-115es-scientific-calculator': '¿Cómo funcionan las fracciones, nPr/nCr y DEG/RAD en esta calculadora estilo Casio?',
    '/sharp-12-digit-scientific-calculator': '¿Qué ventajas ofrece el visor de 12 dígitos y la memoria M+/M- estilo Sharp?',
    '/discount-calculator': '¿Cómo se calculan dos descuentos porcentuales sucesivos sobre un precio?',
    '/discount-calculator-with-tax': '¿Se aplica primero el porcentaje de descuento o el impuesto de venta / IVA?',
    '/emi-calculator': '¿Cómo se calcula la cuota mensual (EMI) y los intereses de un préstamo?',
    '/hdfc-emi-calculator': '¿Cómo estimar la cuota mensual de préstamos de vivienda, auto o personales HDFC?',
    '/sip-calculator': '¿Cómo funciona el interés compuesto en un plan de inversión mensual SIP?',
    '/gst-calculator': '¿Cuál es la diferencia entre sumar impuesto GST/IVA y desglosar un precio con impuesto incluido?',
  },
  ja: {
    '/bmi-calculator': 'BMI（体格指数）の計算式と適正体重の目安はどのように決まりますか？',
    '/bmi-calculator/men': '成人男性の標準BMI範囲と筋肉質体型で注意すべき点は何ですか？',
    '/bmi-calculator/women': '女性のBMI評価と年齢別の適正体脂肪率の目安はどれくらいですか？',
    '/child-bmi-calculator': '子ども（2〜19歳）のBMI判定にパーセンタイル値を使う理由は何ですか？',
    '/bmi-calculator-by-age': '小児からシニアまで年齢によってBMIの判断基準はどう変わりますか？',
    '/height-calculator': 'フィート・インチからcmへの換算式と子どもの将来身長の予測方法は？',
    '/pregnancy-due-date-calculator': '最終月経日・受精日・体外受精（IVF）から出産予定日はどう計算しますか？',
    '/dog-pregnancy-due-date-calculator': '犬の妊娠期間（約63日）と出産予定日の目安はどのように算出しますか？',
    '/age-calculator': 'うるう年や月の日数の違いを含めて正確な満年齢をどう計算しますか？',
    '/child-age-calculator': '赤ちゃんの生後月齢・週齢・日数は健診や予防接種でどう数えますか？',
    '/date-calculator': '2つの日付の間の正確な日数差と日数の加算・減算の仕組みは？',
    '/time-duration-calculator': '日をまたぐシフトや経過時間（時間・分・秒）はどう計算されますか？',
    '/percentage-calculator': '割合・構成比・増減率の3種類のパーセント計算式はどう使い分けますか？',
    '/cgpa-to-percentage-calculator': '10段階・5段階・4段階のCGPAをパーセント表記へ換算する方法は？',
    '/gpa-calculator': '4.0スケールの大学単位加重GPAはどのような式で計算されますか？',
    '/high-school-gpa-calculator': '高校GPAにおける通常（非加重）とHonors・AP/IB加重の違いは何ですか？',
    '/weight-loss-percentage-calculator': '元の体重に対する減量パーセンテージ（％）はどの式で計算しますか？',
    '/scientific-calculator': 'このオンライン関数電卓で使える三角関数・対数・キーボード操作は？',
    '/casio-fx-115es-scientific-calculator': 'Casio fx-115ES風電卓で分数や順列・組合せ（nPr/nCr）はどう計算しますか？',
    '/sharp-12-digit-scientific-calculator': 'Sharpスタイル12桁電卓のメモリ（M+/M-）と桁区切り表示の特長は？',
    '/discount-calculator': '元の価格に二重割引（例：20%オフ＋さらに10%オフ）を適用するとどうなりますか？',
    '/discount-calculator-with-tax': 'セール価格を計算する際、割引と消費税はどちらを先に計算しますか？',
    '/emi-calculator': '元利均等返済の毎月返済額（EMI）と総利息額はどの公式で計算しますか？',
    '/hdfc-emi-calculator': '住宅ローン・自動車ローン・個人ローンの月額EMI試算では何を確認できますか？',
    '/sip-calculator': '毎月積立投資（SIP）で複利運用した場合の将来資産はどう計算されますか？',
    '/gst-calculator': '外税の加算計算と税込価格からの内税（逆算）計算の違いは何ですか？',
  },
  fr: {
    '/bmi-calculator': "Comment calcule-t-on l'Indice de Masse Corporelle (IMC) en kg/cm ou livres ?",
    '/bmi-calculator/men': "Quel est l'IMC idéal pour un homme adulte selon sa masse musculaire ?",
    '/bmi-calculator/women': "Comment interpréter l'IMC féminin et la masse grasse selon l'âge ?",
    '/child-bmi-calculator': "Pourquoi l'IMC des enfants (2 à 19 ans) utilise-t-il des courbes de percentiles ?",
    '/bmi-calculator-by-age': "Comment les repères d'IMC évoluent-ils de l'enfance à l'âge senior ?",
    '/height-calculator': "Comment convertir pieds/pouces en cm et prédire la taille adulte d'un enfant ?",
    '/pregnancy-due-date-calculator': "Comment est calculée la date prévue d'accouchement (DDR, conception ou FIV) ?",
    '/dog-pregnancy-due-date-calculator': "Combien de jours dure la gestation d'une chienne et comment estimer la mise bas ?",
    '/age-calculator': "Comment calculer l'âge chronologique exact en années, mois et jours ?",
    '/child-age-calculator': "Comment compter les mois et semaines exacts d'un bébé pour le suivi pédiatrique ?",
    '/date-calculator': 'Comment calculer le nombre exact de jours entre deux dates calendaires ?',
    '/time-duration-calculator': 'Comment additionner ou soustraire des heures, minutes et secondes ?',
    '/percentage-calculator': 'Quelles formules permettent de calculer un pourcentage, un ratio ou une variation ?',
    '/cgpa-to-percentage-calculator': 'Comment convertir une moyenne CGPA (échelle 10, 5 ou 4) en pourcentage ?',
    '/gpa-calculator': 'Comment est calculée la moyenne universitaire GPA pondérée par crédits sur 4.0 ?',
    '/high-school-gpa-calculator': 'Quelle est la différence entre un GPA lycée standard et un GPA pondéré Honors/AP ?',
    '/weight-loss-percentage-calculator': 'Quelle formule calcule le pourcentage exact de poids perdu ?',
    '/scientific-calculator': 'Quelles fonctions trigonométriques, logarithmiques et raccourcis clavier sont inclus ?',
    '/casio-fx-115es-scientific-calculator': 'Comment utiliser les fractions, nPr/nCr et modes DEG/RAD sur cette calculatrice Casio ?',
    '/sharp-12-digit-scientific-calculator': 'Quels sont les atouts de l’affichage 12 chiffres et de la mémoire M+/M- Sharp ?',
    '/discount-calculator': 'Comment calculer deux remises successives appliquées sur un même article ?',
    '/discount-calculator-with-tax': 'Faut-il appliquer la réduction avant ou après la TVA / taxe de vente ?',
    '/emi-calculator': 'Quelle formule calcule la mensualité (EMI) et le tableau d’amortissement d’un prêt ?',
    '/hdfc-emi-calculator': 'Comment simuler les mensualités d’un crédit immobilier, auto ou personnel HDFC ?',
    '/sip-calculator': "Comment les intérêts composés agissent-ils sur une épargne mensuelle SIP ?",
    '/gst-calculator': 'Comment passer du prix hors taxe (HT) au TTC et extraire la TVA/GST ?',
  },
  de: {
    '/bmi-calculator': 'Wie wird der Body-Mass-Index (BMI) in kg/cm und lbs berechnet?',
    '/bmi-calculator/men': 'Welcher BMI-Bereich gilt für erwachsene Männer unter Berücksichtigung von Muskelmasse?',
    '/bmi-calculator/women': 'Wie unterscheiden sich BMI- und Körperfett-Richtwerte für Frauen nach Alter?',
    '/child-bmi-calculator': 'Warum verwendet der Kinder-BMI (2–19 Jahre) Alters- und Geschlechtsperzentile?',
    '/bmi-calculator-by-age': 'Wie verändern sich empfohlene BMI-Richtwerte mit zunehmendem Lebensalter?',
    '/height-calculator': 'Wie rechnet man Fuß/Zoll in cm um und schätzt die zukünftige Kindergröße?',
    '/pregnancy-due-date-calculator': 'Wie berechnet der Geburtsterminrechner den Entbindungstermin nach Periode oder IVF?',
    '/dog-pregnancy-due-date-calculator': 'Wie lange dauert die Trächtigkeit einer Hündin und wann beginnt das Wurffenster?',
    '/age-calculator': 'Wie berechnet man das exakte Alter in Jahren, Monaten, Wochen und Tagen?',
    '/child-age-calculator': 'Wie zählt man Lebensmonate und Lebenswochen bei Babys exakt?',
    '/date-calculator': 'Wie zählt der Datumsrechner exakte Tage zwischen zwei Daten inklusive Schaltjahren?',
    '/time-duration-calculator': 'Wie berechnet man verstrichene Stunden, Minuten und Sekunden zwischen Uhrzeiten?',
    '/percentage-calculator': 'Welche Formeln nutzt der Prozentrechner für Prozentwert, Anteil und Steigerung?',
    '/cgpa-to-percentage-calculator': 'Wie rechnet man CGPA-Noten auf der 10er-, 5er- oder 4er-Skala in Prozent um?',
    '/gpa-calculator': 'Wie berechnet sich der kreditgewichtete Universitäts-GPA auf der 4.0-Skala?',
    '/high-school-gpa-calculator': 'Was unterscheidet den ungewichteten High-School-GPA vom gewichteten AP/IB-GPA?',
    '/weight-loss-percentage-calculator': 'Wie berechnet man den prozentualen Gewichtsverlust in kg oder Pfund?',
    '/scientific-calculator': 'Welche Trigonometrie-, Logarithmus- und Tastaturfunktionen bietet der Rechner?',
    '/casio-fx-115es-scientific-calculator': 'Wie nutzt man Brüche, nPr/nCr und DEG/RAD/GRAD im Casio fx-115ES-Stil?',
    '/sharp-12-digit-scientific-calculator': 'Welche Vorteile bieten das 12-Stellen-Display und die Speicherfunktionen M+/M-?',
    '/discount-calculator': 'Wie berechnet man den Endpreis bei zwei aufeinanderfolgenden Rabatten?',
    '/discount-calculator-with-tax': 'Wird bei Rabatt mit Mehrwertsteuer zuerst der Rabatt abgezogen oder die Steuer addiert?',
    '/emi-calculator': 'Wie berechnet man die monatliche Kreditrate (EMI) und den Tilgungsplan?',
    '/hdfc-emi-calculator': 'Wie lassen sich Monatsraten für Bau-, Auto- und Privatkredite mit HDFC-EMI planen?',
    '/sip-calculator': 'Wie wirkt der Zinseszinseffekt bei einem monatlichen SIP-Sparplan?',
    '/gst-calculator': 'Wie schlägt man MwSt./GST auf Nettobeträge auf und rechnet sie aus Bruttobeträgen heraus?',
  },
  pt: {
    '/bmi-calculator': 'Como calcular o Índice de Massa Corporal (IMC) em kg/cm e libras?',
    '/bmi-calculator/men': 'Qual é a faixa de IMC saudável para homens considerando massa muscular?',
    '/bmi-calculator/women': 'Como avaliar o IMC feminino e os percentuais de gordura por idade?',
    '/child-bmi-calculator': 'Por que o IMC infantil (2 a 19 anos) usa percentis por idade e sexo?',
    '/bmi-calculator-by-age': 'Os limites saudáveis de IMC mudam conforme a faixa etária?',
    '/height-calculator': 'Como converter pés e polegadas para cm e prever a altura adulta infantil?',
    '/pregnancy-due-date-calculator': 'Como calcular a data provável do parto pela DUM, concepção ou FIV?',
    '/dog-pregnancy-due-date-calculator': 'Quantos dias dura a gestação de uma cadela e qual é a janela de parto?',
    '/age-calculator': 'Como calcular a idade cronológica exata em anos, meses e dias?',
    '/child-age-calculator': 'Como contar os meses, semanas e dias exatos do bebê para pediatria?',
    '/date-calculator': 'Como calcular a diferença exata de dias entre duas datas com anos bissextos?',
    '/time-duration-calculator': 'Como calcular a duração exata ou somar horas, minutos e segundos?',
    '/percentage-calculator': 'Quais são as fórmulas dos três modos de cálculo de porcentagem?',
    '/cgpa-to-percentage-calculator': 'Como converter médias CGPA das escalas 10, 5 e 4 para porcentagem?',
    '/gpa-calculator': 'Como funciona o cálculo de GPA universitário ponderado por créditos na escala 4.0?',
    '/high-school-gpa-calculator': 'Qual a diferença entre GPA simples e GPA ponderado para cursos Honors e AP/IB?',
    '/weight-loss-percentage-calculator': 'Qual fórmula mede o percentual exato de peso corporal perdido?',
    '/scientific-calculator': 'Quais funções científicas, trigonométricas e atalhos de teclado estão disponíveis?',
    '/casio-fx-115es-scientific-calculator': 'Como usar frações, nPr/nCr e modos angulares nesta calculadora estilo Casio?',
    '/sharp-12-digit-scientific-calculator': 'Quais benefícios o visor de 12 dígitos e a memória M+/M- Sharp oferecem?',
    '/discount-calculator': 'Como funciona o cálculo de dois descontos sucessivos sobre o preço original?',
    '/discount-calculator-with-tax': 'O desconto é aplicado antes ou depois da cobrança do imposto?',
    '/emi-calculator': 'Como é calculada a parcela mensal (EMI) e o total de juros de um empréstimo?',
    '/hdfc-emi-calculator': 'Como simular parcelas mensais de financiamento imobiliário, veículo ou pessoal HDFC?',
    '/sip-calculator': 'Como o rendimento composto multiplica os aportes mensais em um plano SIP?',
    '/gst-calculator': 'Como adicionar imposto sobre o valor líquido ou extrair o imposto do valor bruto?',
  },
  ko: {
    '/bmi-calculator': 'BMI 체질량지수는 어떤 공식으로 계산하며 정상 체중 기준은 무엇인가요?',
    '/bmi-calculator/men': '성인 남성의 적정 BMI 범위와 근육량에 따른 해석 기준은 어떻게 되나요?',
    '/bmi-calculator/women': '여성의 연령별 권장 체지방률과 BMI 정상 범위는 얼마인가요?',
    '/child-bmi-calculator': '만 2~19세 소아·청소년 BMI에서 성인 기준 대신 백분위를 사용하는 이유는?',
    '/bmi-calculator-by-age': '나이에 따라 소아 백분위와 성인·시니어 BMI 해석 기준이 어떻게 달라지나요?',
    '/height-calculator': '피트/인치를 cm로 변환하는 공식과 부모 키 기반 자녀 예상 키 계산법은?',
    '/pregnancy-due-date-calculator': '마지막 생리일, 배란일, 시험관(IVF) 배아 이식일 기준 출산 예정일 계산법은?',
    '/dog-pregnancy-due-date-calculator': '강아지 평균 임신 기간(63일)과 예상 분만 가능 기간은 어떻게 계산하나요?',
    '/age-calculator': '생년월일 기준 정확한 만나이, 개월수, 총 일수는 어떻게 산출되나요?',
    '/child-age-calculator': '영유아 검진과 예방접종을 위한 아기 생후 개월수·주수 계산 기준은?',
    '/date-calculator': '두 날짜 사이의 정확한 일수 차이와 윤년을 반영한 날짜 더하기 방법은?',
    '/time-duration-calculator': '출퇴근·근무 시간 등 두 시각 사이의 경과 시간과 시·분·초 합산 방법은?',
    '/percentage-calculator': '전체 값의 퍼센트, 비율(%), 증감률을 구하는 3가지 공식은 무엇인가요?',
    '/cgpa-to-percentage-calculator': '10점·5점·4점 만점 CGPA 학점을 백분율(%) 점수로 환산하는 공식은?',
    '/gpa-calculator': '4.0 만점 대학교 이수 단위 가중 평점 평균(GPA)은 어떻게 계산하나요?',
    '/high-school-gpa-calculator': '고등학교 비가중 GPA와 Honors/AP/IB 가중 평점의 차이는 무엇인가요?',
    '/weight-loss-percentage-calculator': '다이어트 체중 감량률(%)을 계산하는 정확한 공식은 무엇인가요?',
    '/scientific-calculator': '이 공학용 계산기에서 삼각함수, 로그, 각도(DEG/RAD) 및 키보드를 어떻게 쓰나요?',
    '/casio-fx-115es-scientific-calculator': 'Casio fx-115ES 스타일에서 분수, 순열/조합(nPr/nCr), 각도 모드는 어떻게 사용하나요?',
    '/sharp-12-digit-scientific-calculator': 'Sharp 12자리 계산기의 자릿수 표시와 M+/M- 메모리 기능의 장점은?',
    '/discount-calculator': '기본 할인 후 추가 중복 할인(예: 20% + 10%)을 적용하면 최종 할인가가 얼마인가요?',
    '/discount-calculator-with-tax': '할인율과 부가세(세금)를 함께 계산할 때 어떤 순서로 적용되나요?',
    '/emi-calculator': '원리금균등 상환 방식에서 매월 대출 상환액(EMI)과 총 이자는 어떻게 구하나요?',
    '/hdfc-emi-calculator': 'HDFC 주택·자동차·신용대출 유형별 월 상환액과 연차별 상환표는 어떻게 확인하나요?',
    '/sip-calculator': '매월 적립식 투자(SIP)에서 복리 수익률이 장기 자산 형성에 미치는 영향은?',
    '/gst-calculator': '공급가액에 부가세/GST를 더하는 계산과 총액에서 세액을 역산하는 공식의 차이는?',
  },
  it: {
    '/bmi-calculator': "Come si calcola l'Indice di Massa Corporea (BMI) in kg/cm e libbre?",
    '/bmi-calculator/men': "Qual è l'intervallo di BMI ideale per un uomo adulto considerando la massa muscolare?",
    '/bmi-calculator/women': 'Come variano i valori salutari di massa grassa e BMI femminile per età?',
    '/child-bmi-calculator': 'Perché per bambini e ragazzi (2–19 anni) si usano i percentili invece delle soglie adulte?',
    '/bmi-calculator-by-age': "Come cambia l'interpretazione del BMI dall'infanzia alla terza età?",
    '/height-calculator': 'Come convertire piedi e pollici in cm e stimare la statura adulta futura?',
    '/pregnancy-due-date-calculator': 'Come si calcola la data presunta del parto da ultima mestruazione, concepimento o FIVET?',
    '/dog-pregnancy-due-date-calculator': 'Quanto dura la gravidanza di un cane e come si stima la data del parto?',
    '/age-calculator': "Come viene calcolata l'età cronologica esatta in anni, mesi e giorni?",
    '/child-age-calculator': 'Come calcolare esattamente mesi, settimane e giorni di un neonato?',
    '/date-calculator': 'Come si calcolano i giorni esatti tra due date inclusi gli anni bisestili?',
    '/time-duration-calculator': 'Come calcolare le ore lavorate o sommare ore, minuti e secondi?',
    '/percentage-calculator': 'Quali formule usano le tre modalità del calcolatore di percentuale?',
    '/cgpa-to-percentage-calculator': 'Come si converte il punteggio CGPA (scala 10, 5 o 4) in percentuale?',
    '/gpa-calculator': 'Come si calcola la media universitaria GPA ponderata per crediti su scala 4.0?',
    '/high-school-gpa-calculator': 'Qual è la differenza tra GPA scolastico non ponderato e ponderato Honors/AP?',
    '/weight-loss-percentage-calculator': 'Qual è la formula esatta per calcolare la percentuale di peso perso?',
    '/scientific-calculator': 'Quali funzioni trigonometriche, logaritmiche e tasti rapidi include la calcolatrice?',
    '/casio-fx-115es-scientific-calculator': 'Come usare frazioni, nPr/nCr e gradi/radianti in questa calcolatrice stile Casio?',
    '/sharp-12-digit-scientific-calculator': 'Quali vantaggi offrono il display a 12 cifre e la memoria M+/M- stile Sharp?',
    '/discount-calculator': 'Come si applicano due sconti percentuali successivi sullo stesso importo?',
    '/discount-calculator-with-tax': "Nel calcolo con sconto e IVA, si applica prima lo sconto o l'imposta?",
    '/emi-calculator': "Come si calcolano la rata mensile (EMI) e gli interessi totali di un prestito?",
    '/hdfc-emi-calculator': 'Come stimare rata e piano di ammortamento per mutui, prestiti auto e personali HDFC?',
    '/sip-calculator': 'Come agisce la capitalizzazione composta su un piano di accumulo mensile SIP?',
    '/gst-calculator': "Qual è la formula per aggiungere l'IVA/GST all'imponibile o eseguire lo scorporo dal lordo?",
  },
};

export interface LocaleProseHelpers {
  formulaHeading: (name: string) => string;
  tableHeading: (name: string) => string;
  buildDirectAnswer: (name: string, h1: string, tagline: string, expression: string) => string;
  buildPrimaryFaqAnswer: (name: string, categoryLabel: string, expression: string, notes?: string) => string;
  buildSecondaryFaqs: (name: string, categoryLabel: string) => CalculatorFaq[];
}

export const LOCALE_PROSE: Record<NonEnglishLang, LocaleProseHelpers> = {
  es: {
    formulaHeading: (name) => `Fórmula matemática – ${name}`,
    tableHeading: (name) => `Tabla de referencia rápida – ${name}`,
    buildDirectAnswer: (name, _h1, tagline, expression) =>
      `${name} calcula el resultado en tiempo real directamente en tu navegador sin registros ni retrasos. ${tagline} Ecuación base: ${expression}.`,
    buildPrimaryFaqAnswer: (name, categoryLabel, expression) =>
      `Para usar ${name} dentro de la categoría ${categoryLabel}, introduce tus datos en el panel izquierdo y el cálculo se actualiza al instante aplicando la fórmula estándar: ${expression}.`,
    buildSecondaryFaqs: (name, categoryLabel) => [
      {
        question: `¿Los cálculos de ${name} son gratuitos y privados?`,
        answer: `Sí. Todas las operaciones de ${name} (${categoryLabel}) se ejecutan localmente en tu navegador, por lo que tus cifras nunca se envían a servidores externos.`,
      },
      {
        question: `¿Puedo usar ${name} desde el teléfono móvil y copiar el resultado?`,
        answer: `Sí. La interfaz adapta todos los controles a pantalla móvil y ofrece el botón "Copiar resultado" para guardar o compartir tus cifras con un clic.`,
      },
    ],
  },
  ja: {
    formulaHeading: (name) => `計算式と仕組み – ${name}`,
    tableHeading: (name) => `早見表・参考データ – ${name}`,
    buildDirectAnswer: (name, _h1, tagline, expression) =>
      `${name}は登録不要でブラウザ上から即座に算出できるツールです。${tagline} 基本計算式: ${expression}`,
    buildPrimaryFaqAnswer: (name, categoryLabel, expression) =>
      `${categoryLabel}カテゴリの${name}は、入力欄に数値を入力するだけで自動的に標準公式（${expression}）を適用し、リアルタイムで結果を算出します。`,
    buildSecondaryFaqs: (name, categoryLabel) => [
      {
        question: `${name}の入力データは安全に処理されますか？`,
        answer: `はい。${name}（${categoryLabel}）の計算はすべてお使いの端末のブラウザ内で完結し、入力値が外部サーバーへ保存されることはありません。`,
      },
      {
        question: `スマートフォンで${name}の利用や結果のコピーはできますか？`,
        answer: `はい。${name}はモバイル画面でも操作しやすいレイアウトになっており、「結果をコピー」ボタンから計算結果をそのままコピーできます。`,
      },
    ],
  },
  fr: {
    formulaHeading: (name) => `Formule de calcul – ${name}`,
    tableHeading: (name) => `Tableau de référence – ${name}`,
    buildDirectAnswer: (name, _h1, tagline, expression) =>
      `${name} fournit une estimation immédiate dans votre navigateur sans inscription. ${tagline} Formule appliquée : ${expression}.`,
    buildPrimaryFaqAnswer: (name, categoryLabel, expression) =>
      `Avec ${name} (catégorie ${categoryLabel}), saisissez vos paramètres dans le panneau de calcul : l'outil met automatiquement le résultat à jour selon l'équation ${expression}.`,
    buildSecondaryFaqs: (name, categoryLabel) => [
      {
        question: `Mes données saisies dans ${name} restent-elles confidentielles ?`,
        answer: `Oui. Tous les calculs de ${name} (${categoryLabel}) s'exécutent localement côté client dans votre navigateur, sans stockage sur serveur.`,
      },
      {
        question: `Puis-je copier facilement le résultat de ${name} sur mobile ou ordinateur ?`,
        answer: `Oui. Chaque résultat généré par ${name} peut être copié en un clic grâce au bouton dédié, sur smartphone comme sur ordinateur.`,
      },
    ],
  },
  de: {
    formulaHeading: (name) => `Berechnungsformel – ${name}`,
    tableHeading: (name) => `Referenztabelle – ${name}`,
    buildDirectAnswer: (name, _h1, tagline, expression) =>
      `${name} ermittelt präzise Werte direkt im Browser ohne Wartezeit. ${tagline} Zugrundeliegende Formel: ${expression}.`,
    buildPrimaryFaqAnswer: (name, categoryLabel, expression) =>
      `Geben Sie Ihre Werte direkt in ${name} (${categoryLabel}) ein. Die Berechnung erfolgt in Echtzeit nach der Formel ${expression} und zeigt das Ergebnis sofort an.`,
    buildSecondaryFaqs: (name, categoryLabel) => [
      {
        question: `Werden meine Eingaben im ${name} auf Servern gespeichert?`,
        answer: `Nein. Alle Berechnungen im Bereich ${categoryLabel} laufen vollständig lokal in Ihrem Browser ab, sodass Ihre Eingaben privat bleiben.`,
      },
      {
        question: `Funktioniert ${name} auch auf Smartphones mit Ergebnis-Kopie?`,
        answer: `Ja. Die Bedienelemente sind für Mobilgeräte optimiert und bieten eine direkte Funktion zum Kopieren des berechneten Ergebnisses.`,
      },
    ],
  },
  pt: {
    formulaHeading: (name) => `Fórmula utilizada – ${name}`,
    tableHeading: (name) => `Tabela de referência – ${name}`,
    buildDirectAnswer: (name, _h1, tagline, expression) =>
      `${name} realiza os cálculos instantaneamente no navegador sem necessidade de cadastro. ${tagline} Fórmula padrão: ${expression}.`,
    buildPrimaryFaqAnswer: (name, categoryLabel, expression) =>
      `Para usar ${name} na categoria ${categoryLabel}, basta informar seus valores nos campos indicados: o sistema aplica a equação ${expression} automaticamente em tempo real.`,
    buildSecondaryFaqs: (name, categoryLabel) => [
      {
        question: `Os dados informados em ${name} ficam salvos em algum servidor?`,
        answer: `Não. Todo o processamento de ${name} (${categoryLabel}) ocorre localmente no seu navegador, garantindo privacidade total.`,
      },
      {
        question: `É possível copiar e usar ${name} no celular?`,
        answer: `Sim. A ferramenta foi ajustada para telas móveis e possui botão para copiar o resultado completo com um toque.`,
      },
    ],
  },
  ko: {
    formulaHeading: (name) => `계산 공식 안내 – ${name}`,
    tableHeading: (name) => `참고 기준표 – ${name}`,
    buildDirectAnswer: (name, _h1, tagline, expression) =>
      `${name} 도구는 별도 로그인 없이 브라우저에서 즉시 계산 결과를 제공합니다. ${tagline} 적용 공식: ${expression}`,
    buildPrimaryFaqAnswer: (name, categoryLabel, expression) =>
      `${categoryLabel} 분야의 ${name} 화면에서 값을 입력하면 표준 수식(${expression})이 실시간으로 적용되어 결과와 세부 지표를 바로 확인할 수 있습니다.`,
    buildSecondaryFaqs: (name, categoryLabel) => [
      {
        question: `${name}에 입력한 수치가 외부 서버에 저장되나요?`,
        answer: `아니요. ${name}(${categoryLabel})의 모든 연산은 사용자의 웹 브라우저 내에서만 실행되므로 입력 정보가 서버로 전송되지 않습니다.`,
      },
      {
        question: `모바일에서도 ${name} 결과를 복사해 활용할 수 있나요?`,
        answer: `네. 모바일 화면 크기에 맞춰 최적화되어 있으며 '결과 복사' 버튼으로 계산 내역을 간편하게 복사할 수 있습니다.`,
      },
    ],
  },
  it: {
    formulaHeading: (name) => `Formula matematica – ${name}`,
    tableHeading: (name) => `Tabella di riferimento – ${name}`,
    buildDirectAnswer: (name, _h1, tagline, expression) =>
      `${name} elabora i risultati in tempo reale direttamente nel tuo browser. ${tagline} Formula applicata: ${expression}.`,
    buildPrimaryFaqAnswer: (name, categoryLabel, expression) =>
      `Inserisci i dati richiesti in ${name} (${categoryLabel}): il risultato si aggiorna automaticamente utilizzando la formula ${expression}.`,
    buildSecondaryFaqs: (name, categoryLabel) => [
      {
        question: `I dati inseriti in ${name} vengono salvati online?`,
        answer: `No. Tutti i calcoli di ${name} (${categoryLabel}) avvengono localmente nel browser senza inviare numeri o informazioni a server esterni.`,
      },
      {
        question: `Posso copiare il risultato di ${name} da smartphone?`,
        answer: `Sì. Il layout è ottimizzato per dispositivi mobili e include il pulsante "Copia risultato" per copiare i valori con un clic.`,
      },
    ],
  },
  id: {
    formulaHeading: (name) => `Rumus perhitungan – ${name}`,
    tableHeading: (name) => `Tabel referensi cepat – ${name}`,
    buildDirectAnswer: (name, _h1, tagline, expression) =>
      `${name} memproses angka secara real-time langsung di browser tanpa pendaftaran. ${tagline} Rumus utama: ${expression}.`,
    buildPrimaryFaqAnswer: (name, categoryLabel, expression) =>
      `Pada ${name} (${categoryLabel}), cukup masukkan angka pada kolom input dan hasil langsung dihitung memakai rumus ${expression}.`,
    buildSecondaryFaqs: (name, categoryLabel) => [
      {
        question: `Apakah data yang dimasukkan ke ${name} aman dan privat?`,
        answer: `Ya. Seluruh proses hitung ${name} (${categoryLabel}) berjalan lokal di perangkat Anda tanpa dikirim ke server mana pun.`,
      },
      {
        question: `Bisakah hasil ${name} disalin di ponsel?`,
        answer: `Bisa. Tersedia tombol "Salin Hasil" serta tampilan responsif yang nyaman digunakan dari ponsel maupun desktop.`,
      },
    ],
  },
  tr: {
    formulaHeading: (name) => `Matematiksel formül – ${name}`,
    tableHeading: (name) => `Hızlı referans tablosu – ${name}`,
    buildDirectAnswer: (name, _h1, tagline, expression) =>
      `${name} tarayıcınızda kayıt gerektirmeden anlık hesaplama yapar. ${tagline} Temel formül: ${expression}.`,
    buildPrimaryFaqAnswer: (name, categoryLabel, expression) =>
      `${categoryLabel} kategorisindeki ${name} aracına verilerinizi girdiğinizde sistem ${expression} denklemini anında uygulayarak sonucu gösterir.`,
    buildSecondaryFaqs: (name, categoryLabel) => [
      {
        question: `${name} aracına girilen veriler kaydediliyor mu?`,
        answer: `Hayır. ${name} (${categoryLabel}) üzerindeki tüm işlemler cihazınızın tarayıcısında yerel olarak gerçekleşir ve sunucuya gönderilmez.`,
      },
      {
        question: `Mobil cihazlarda ${name} sonucunu tek tıkla kopyalayabilir miyim?`,
        answer: `Evet. Mobil uyumlu arayüz üzerinden "Sonucu Kopyala" düğmesiyle hesaplama çıktısını kolayca kopyalayabilirsiniz.`,
      },
    ],
  },
  ar: {
    formulaHeading: (name) => `المعادلة الرياضية – ${name}`,
    tableHeading: (name) => `جدول مرجعي سريع – ${name}`,
    buildDirectAnswer: (name, _h1, tagline, expression) =>
      `تعمل أداة ${name} فوراً داخل متصفحك دون الحاجة لتسجيل حساب. ${tagline} المعادلة المعتمدة: ${expression}.`,
    buildPrimaryFaqAnswer: (name, categoryLabel, expression) =>
      `لاستخدام ${name} ضمن قسم ${categoryLabel}، أدخل القيم المطلوبة في الحقول المخصصة ليتم الحساب مباشرة وفق المعادلة: ${expression}.`,
    buildSecondaryFaqs: (name, categoryLabel) => [
      {
        question: `هل تبقى البيانات المدخلة في ${name} خاصة وآمنة؟`,
        answer: `نعم. جميع حسابات ${name} (${categoryLabel}) تتم محلياً داخل متصفح جهازك ولا يتم إرسالها أو حفظها على خوادم خارجية.`,
      },
      {
        question: `هل تدعم أداة ${name} الهواتف المحمولة ونسخ النتائج؟`,
        answer: `نعم، الواجهة متوافقة مع شاشات الجوال وتحتوي على زر لنسخ النتيجة بنقرة واحدة.`,
      },
    ],
  },
  pl: {
    formulaHeading: (name) => `Wzór obliczeniowy – ${name}`,
    tableHeading: (name) => `Tabela referencyjna – ${name}`,
    buildDirectAnswer: (name, _h1, tagline, expression) =>
      `${name} wylicza wynik na żywo bezpośrednio w przeglądarce bez rejestracji. ${tagline} Zastosowany wzór: ${expression}.`,
    buildPrimaryFaqAnswer: (name, categoryLabel, expression) =>
      `Wpisz dane wejściowe w narzędziu ${name} (${categoryLabel}), aby natychmiast uzyskać wynik obliczony według standardowej formuły: ${expression}.`,
    buildSecondaryFaqs: (name, categoryLabel) => [
      {
        question: `Czy dane wpisywane w ${name} są wysyłane na serwer?`,
        answer: `Nie. Wszystkie obliczenia w ${name} (${categoryLabel}) wykonują się lokalnie w Twojej przeglądarce z pełną prywatnością.`,
      },
      {
        question: `Czy mogę wygodnie korzystać z ${name} na smartfonie?`,
        answer: `Tak. Układ dopasowuje się do ekranów mobilnych i zawiera przycisk kopiowania wyniku jednym kliknięciem.`,
      },
    ],
  },
  vi: {
    formulaHeading: (name) => `Công thức tính – ${name}`,
    tableHeading: (name) => `Bảng tra cứu nhanh – ${name}`,
    buildDirectAnswer: (name, _h1, tagline, expression) =>
      `${name} tính toán tức thì ngay trên trình duyệt mà không cần đăng ký tài khoản. ${tagline} Công thức áp dụng: ${expression}.`,
    buildPrimaryFaqAnswer: (name, categoryLabel, expression) =>
      `Khi sử dụng ${name} thuộc mục ${categoryLabel}, bạn chỉ cần nhập số liệu để hệ thống áp dụng công thức ${expression} và hiển thị kết quả ngay lập tức.`,
    buildSecondaryFaqs: (name, categoryLabel) => [
      {
        question: `Dữ liệu nhập vào ${name} có được bảo mật không?`,
        answer: `Có. Toàn bộ phép tính của ${name} (${categoryLabel}) chạy cục bộ trên trình duyệt thiết bị của bạn và không lưu lên máy chủ.`,
      },
      {
        question: `Tôi có thể dùng ${name} trên điện thoại và sao chép kết quả không?`,
        answer: `Có. Giao diện tối ưu cho màn hình di động và tích hợp sẵn nút "Sao chép kết quả" chỉ với một lần chạm.`,
      },
    ],
  },
  'zh-tw': {
    formulaHeading: (name) => `計算公式說明 – ${name}`,
    tableHeading: (name) => `快速對照表 – ${name}`,
    buildDirectAnswer: (name, _h1, tagline, expression) =>
      `${name}可免註冊直接在瀏覽器中即時運算並顯示完整數值。${tagline} 核心公式：${expression}。`,
    buildPrimaryFaqAnswer: (name, categoryLabel, expression) =>
      `在${categoryLabel}分類的「${name}」中輸入數值後，系統會立即套用標準公式（${expression}）並更新即時結果。`,
    buildSecondaryFaqs: (name, categoryLabel) => [
      {
        question: `在「${name}」輸入的數字會上傳到伺服器嗎？`,
        answer: `不會。${name}（${categoryLabel}）的所有計算均於您的裝置瀏覽器本地端執行，輸入資料不會傳送或儲存在外部伺服器。`,
      },
      {
        question: `「${name}」是否支援手機版與一鍵複製結果？`,
        answer: `支援。介面已針對手機螢幕最佳化排版，並提供「複製結果」按鈕方便快速貼上或分享。`,
      },
    ],
  },
};

export function localizeVariantLabel(
  slug: string,
  defaultLabel: string,
  lang: Lang
): string {
  if (lang === 'en') return defaultLabel;
  if (slug === '/compound-interest-calculator') {
    const map: Record<NonEnglishLang, string> = {
      es: 'Interés Compuesto',
      ja: '複利',
      fr: 'Intérêts Composés',
      de: 'Zinseszins',
      pt: 'Juros Compostos',
      ko: '복리계산기',
      it: 'Interesse Composto',
      id: 'Bunga Majemuk',
      tr: 'Bileşik Faiz',
      ar: 'الفائدة المركبة',
      pl: 'Procent Składany',
      vi: 'Lãi Kép',
      'zh-tw': '複利',
    };
    return map[lang];
  }
  return defaultLabel;
}
