import type { SupportedLang } from '../constants/seo';

export interface EditorialSection {
  heading: string;
  subheadings: { title: string; body: string }[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TranslationBundle {
  seoTitle: string;
  seoDescription: string;
  navCalculator: string;
  navComparison: string;
  navSchedule: string;
  navGuide: string;
  navFaq: string;
  printReport: string;
  heroTitle: string;
  heroSubtitle: string;
  localOnlyBadge: string;
  presetsLabel: string;
  presetLabels: {
    mortgage_180k: string;
    loan_45k: string;
    amortize_vs_5pct: string;
    early_boost_300: string;
  };
  kpiInterestSavedTitle: string;
  kpiShorterTermLabel: string;
  kpiLowerPaymentLabel: string;
  kpiNewPaymentTitle: string;
  kpiBasePaymentPrefix: string;
  kpiTimeSavedTitle: string;
  kpiNewDurationPrefix: string;
  kpiAmortizeInvestTitle: string;
  kpiFavorsAmortize: string;
  kpiFavorsInvest: string;
  kpiNeutral: string;
  inputsHeading: string;
  currencyLabel: string;
  principalLabel: string;
  remainingTermLabel: string;
  yearsUnit: string;
  monthsUnit: string;
  annualRateLabel: string;
  earlyFeeLabel: string;
  monthlyExtraLabel: string;
  lumpSumsHeading: string;
  addLumpSumBtn: string;
  lumpMonthLabel: string;
  lumpAmountLabel: string;
  removeLumpAria: string;
  focusModeLabel: string;
  shortenTermBtn: string;
  lowerPaymentBtn: string;
  altReturnLabel: string;
  notesLabel: string;
  notesPlaceholder: string;
  notesPrivacyHint: string;
  copyLinkBtn: string;
  copiedLinkBtn: string;
  shareWhatsAppBtn: string;
  exportJsonBtn: string;
  importJsonBtn: string;
  importErrorMsg: string;
  resetBtn: string;
  sideBySideHeading: string;
  metricCol: string;
  baseCol: string;
  lowerCol: string;
  shorterCol: string;
  rowInitialPayment: string;
  rowRecalcPayment: string;
  rowDuration: string;
  rowTimeSaved: string;
  rowTotalInterest: string;
  rowPrepaymentFees: string;
  rowNetInterestSaved: string;
  rowTotalOutflow: string;
  chartHeading: string;
  chartBalanceTab: string;
  chartInterestTab: string;
  chartYearLabel: string;
  investPanelHeading: string;
  investLoanRateLabel: string;
  investExpectedNetLabel: string;
  investInterestSavedNetLabel: string;
  investPortfolioEarningsLabel: string;
  investDeltaAtMaturityLabel: string;
  investSummaryAmortize: string;
  investSummaryInvest: string;
  investSummaryNeutral: string;
  svgHeading: string;
  svgExtraPayment: string;
  svgLowerBranchTitle: string;
  svgLowerBranchDesc: string;
  svgShorterBranchTitle: string;
  svgShorterBranchDesc: string;
  svgResultCashflow: string;
  svgResultMaxSavings: string;
  scheduleHeading: string;
  exportCsvBtn: string;
  colYear: string;
  colOpening: string;
  colScheduledPrincipal: string;
  colExtraPrepayment: string;
  colFees: string;
  colInterest: string;
  colClosing: string;
  colCumulativeSaved: string;
  guideHeading: string;
  editorialSections: EditorialSection[];
  faqHeading: string;
  faqs: FaqItem[];
  disclaimerText: string;
  footerPrivacy: string;
  printHeaderTitle: string;
  printGeneratedOn: string;
  monthsShort: string;
  yearsShort: string;
  whatsappIntro: string;
}

export const TRANSLATIONS: Record<SupportedLang, TranslationBundle> = {
  en: {
    seoTitle: 'AmortizaCue — Early Loan Amortization: Lower Payment vs. Shorter Term',
    seoDescription:
      'Compare lower monthly payment vs. shorter loan term, simulate extra periodic or lump-sum payments, check amortize vs. invest returns, and export year-by-year CSV schedules locally.',
    navCalculator: 'Simulator',
    navComparison: 'Comparison',
    navSchedule: 'Schedule',
    navGuide: 'Guide',
    navFaq: 'FAQ',
    printReport: 'Print Report',
    heroTitle: 'Early Loan Amortization: Lower Payment vs. Shorter Term',
    heroSubtitle:
      'Simulate periodic and lump-sum prepayments, compare interest saved across both strategies, weigh debt payoff against investing, and export your year-by-year schedule locally.',
    localOnlyBadge: '100% client-side · Zero uploads · Auto-saved in browser',
    presetsLabel: 'Quick scenarios',
    presetLabels: {
      mortgage_180k: 'Mortgage €180k · 25y · 3.1% (+€150/mo & €10k Lump Sum)',
      loan_45k: 'Loan €45k · 7y · 6.4% (Shorten Term vs. Lower Payment)',
      amortize_vs_5pct: 'Amortize vs. 5% Net Return Comparison',
      early_boost_300: 'Early Payoff Boost (€300/mo Extra)',
    },
    kpiInterestSavedTitle: 'Net Interest Saved (Shorter vs. Lower)',
    kpiShorterTermLabel: 'Shorter Term',
    kpiLowerPaymentLabel: 'Lower Payment',
    kpiNewPaymentTitle: 'New Monthly Payment (Lower Mode)',
    kpiBasePaymentPrefix: 'Base',
    kpiTimeSavedTitle: 'Time Saved (Shorter Term)',
    kpiNewDurationPrefix: 'New payoff',
    kpiAmortizeInvestTitle: 'Amortize vs. Invest Delta',
    kpiFavorsAmortize: 'Favors Amortizing Early',
    kpiFavorsInvest: 'Favors Investing Instead',
    kpiNeutral: 'Roughly Equivalent',
    inputsHeading: 'Loan & Prepayment Parameters',
    currencyLabel: 'Currency',
    principalLabel: 'Remaining Principal',
    remainingTermLabel: 'Remaining Term',
    yearsUnit: 'Years',
    monthsUnit: 'Months',
    annualRateLabel: 'Nominal Annual Rate (%)',
    earlyFeeLabel: 'Prepayment Fee (%)',
    monthlyExtraLabel: 'Monthly Extra Payment',
    lumpSumsHeading: 'Extraordinary Lump Sums',
    addLumpSumBtn: 'Add Lump Sum',
    lumpMonthLabel: 'Month #',
    lumpAmountLabel: 'Amount',
    removeLumpAria: 'Remove lump sum',
    focusModeLabel: 'Primary Focus Mode',
    shortenTermBtn: 'Shorter Term',
    lowerPaymentBtn: 'Lower Payment',
    altReturnLabel: 'Alternative Investment Net Return (%/yr)',
    notesLabel: 'Scenario Notes (Local Only)',
    notesPlaceholder: 'E.g., Check lender annual fee-free cap before lump sum...',
    notesPrivacyHint: 'Never enter real names, addresses, IBANs, or credentials.',
    copyLinkBtn: 'Copy Share Link',
    copiedLinkBtn: 'Link Copied',
    shareWhatsAppBtn: 'WhatsApp',
    exportJsonBtn: 'Export JSON',
    importJsonBtn: 'Import JSON',
    importErrorMsg: 'Invalid JSON file format.',
    resetBtn: 'Reset',
    sideBySideHeading: 'Side-by-Side Comparison',
    metricCol: 'Metric',
    baseCol: 'Base (No Extra)',
    lowerCol: 'Lower Payment',
    shorterCol: 'Shorter Term',
    rowInitialPayment: 'Initial Monthly Payment',
    rowRecalcPayment: 'Adjusted Monthly Payment',
    rowDuration: 'Total Duration',
    rowTimeSaved: 'Time Saved',
    rowTotalInterest: 'Total Interest Paid',
    rowPrepaymentFees: 'Prepayment Fees',
    rowNetInterestSaved: 'Net Interest Saved',
    rowTotalOutflow: 'Total Cash Paid',
    chartHeading: 'Balance & Cumulative Interest Trajectory',
    chartBalanceTab: 'Remaining Balance',
    chartInterestTab: 'Cumulative Interest',
    chartYearLabel: 'Year',
    investPanelHeading: 'Amortize vs. Save / Invest Check',
    investLoanRateLabel: 'Guaranteed Loan Rate',
    investExpectedNetLabel: 'Expected Net Return',
    investInterestSavedNetLabel: 'Net Interest Saved (Active Mode)',
    investPortfolioEarningsLabel: 'Alt. Portfolio Net Earnings',
    investDeltaAtMaturityLabel: 'Maturity Wealth Advantage',
    investSummaryAmortize: 'Amortizing early yields a higher guaranteed net wealth outcome.',
    investSummaryInvest: 'Investing at this net return rate outperforms early loan payoff.',
    investSummaryNeutral: 'Both paths yield nearly identical net wealth at maturity.',
    svgHeading: 'How Early Amortization Splits',
    svgExtraPayment: 'Extra Prepayment',
    svgLowerBranchTitle: 'Lower Payment',
    svgLowerBranchDesc: 'Re-amortizes over original months',
    svgShorterBranchTitle: 'Shorter Term',
    svgShorterBranchDesc: 'Keeps current monthly payment',
    svgResultCashflow: 'Immediate monthly relief',
    svgResultMaxSavings: 'Maximum interest saved',
    scheduleHeading: 'Year-by-Year Amortization Schedule',
    exportCsvBtn: 'Export CSV',
    colYear: 'Year',
    colOpening: 'Opening Balance',
    colScheduledPrincipal: 'Scheduled Principal',
    colExtraPrepayment: 'Extra Prepayment',
    colFees: 'Fees',
    colInterest: 'Interest',
    colClosing: 'Closing Balance',
    colCumulativeSaved: 'Cum. Interest Saved',
    guideHeading: 'Early Loan Amortization Planning Guide',
    editorialSections: [
      {
        heading: 'Lower Payment vs. Shorter Term After an Early Prepayment',
        subheadings: [
          {
            title: 'How Both Options Work in Standard French Amortization',
            body: 'In a standard fixed-payment amortizing loan, each monthly installment covers accrued interest on the remaining principal plus a portion of capital repayment. When you make an extraordinary or periodic prepayment, the lender applies it directly to reduce outstanding principal—then offers two structural paths: recasting the lower balance over the remaining original months (Lower Payment) or maintaining the original installment so the balance hits zero sooner (Shorter Term).',
          },
          {
            title: 'Why Shorter Term Maximizes Interest Saved & When Lower Payment Helps',
            body: 'Keeping your monthly payment unchanged compounds your capital reduction every subsequent month, eliminating the final years of debt and maximizing total interest saved. Conversely, choosing Lower Payment immediately reduces your obligatory monthly outflow, which is valuable if you want extra breathing room in your household budget or anticipate variable income.',
          },
        ],
      },
      {
        heading: 'How to Use AmortizaCue Step by Step & Practical Worked Examples',
        subheadings: [
          {
            title: 'Step-by-Step Guide to Running Your Simulation',
            body: 'First, select your display currency and enter your remaining loan principal, remaining term in years or months, and nominal annual interest rate. Second, add any contractual prepayment fee percentage and configure either a recurring monthly extra payment or one-off lump sums at specific months. Third, enter your expected net annual return from savings or investments to review the side-by-side comparison table, interactive trajectory chart, and year-by-year schedule.',
          },
          {
            title: 'Worked Example: €180,000 Mortgage at 3.1% Over 25 Years',
            body: 'Suppose you hold €180,000 remaining over 25 years at 3.1% nominal interest (base payment €862.89/month, total interest €78,867). Adding €150/month plus a €10,000 lump sum in Month 1 saves roughly €30,800 in interest and cuts over 6 years off the term under Shorter Term, whereas Lower Payment immediately drops your required installment to roughly €814.95/month while still saving substantial interest.',
          },
        ],
      },
      {
        heading: 'Periodic Contributions, Lump Sums & Amortize vs. Invest',
        subheadings: [
          {
            title: 'Impact of Monthly Extras vs. One-Off Lump Sums',
            body: 'Adding a steady monthly extra payment chips away at principal continuously and creates a smooth snowball effect. Making a one-off lump sum early in the loan life cuts the compounding base immediately, avoiding years of future interest charges on that capital slice.',
          },
          {
            title: 'Comparing Risk-Free Loan Interest Against Net Investment Returns',
            body: 'Every euro or dollar used to prepay debt earns a guaranteed, risk-free return equal to your loan interest rate (minus any prepayment fee). By entering an expected net annual return after taxes and fees for savings or investments, AmortizaCue models an equal-budget comparison through original loan maturity so you can see which path builds greater net wealth.',
          },
        ],
      },
      {
        heading: 'Reading the Year-by-Year Schedule, CSV Export & Clean Printing',
        subheadings: [
          {
            title: 'Auditing Annual Principal, Interest & Payoff Horizon',
            body: 'The year-by-year table groups monthly ledger entries into annual snapshots showing opening balance, scheduled principal, extra prepayments, fees, annual interest, closing balance, and cumulative interest saved versus the base schedule. Export directly to CSV for spreadsheet modeling or print a clean report for side-by-side review.',
          },
        ],
      },
    ],
    faqHeading: 'Frequently Asked Questions',
    faqs: [
      {
        question: 'How do prepayment or early amortization fees affect savings?',
        answer:
          'Some loan contracts charge a percentage fee (for example 0.25% to 1%) on prepaid principal, or limit fee-free prepayments to an annual cap. AmortizaCue deducts the configured fee percentage directly from gross interest saved so you see net savings.',
      },
      {
        question: 'Should I deplete my emergency fund to pay down a mortgage faster?',
        answer:
          'Generally, financial planners recommend keeping a liquid emergency reserve covering several months of living expenses before committing cash to illiquid loan principal, especially when choosing Shorter Term where monthly obligations remain unchanged.',
      },
      {
        question: 'Does AmortizaCue send my loan numbers to any external server?',
        answer:
          'No. All amortization simulations, charts, CSV exports, JSON backups, and shareable #a= links run 100% locally in your browser with zero backend servers or external API calls.',
      },
      {
        question: 'Why might my bank statement differ slightly by a few cents?',
        answer:
          'Lenders use varying day-count conventions (30/360 vs. Actual/365), rounding intervals, or exact posting dates for lump sums. Always verify contractual terms with your lender before executing a prepayment.',
      },
    ],
    disclaimerText:
      '100% client-side loan early amortization, lower payment vs. shorter term comparison, extra periodic/lump-sum payments, amortize-vs-invest check, year-by-year schedule & CSV/print export guide. Educational financial-planning utility only — actual lender schedules, prepayment fees, day-count conventions, tax rules, and investment returns vary by contract and market conditions; verify terms with your lender or financial advisor. Never enter real names, exact addresses, IBAN/bank details, or login credentials. All scenarios, notes, and shared links run locally in your browser without a backend or external API calls.',
    footerPrivacy: '100% Client-Side Simulator · Zero Server Uploads',
    printHeaderTitle: 'AmortizaCue — Early Loan Amortization Report',
    printGeneratedOn: 'Generated locally on',
    monthsShort: 'mo',
    yearsShort: 'y',
    whatsappIntro: 'AmortizaCue simulation summary',
  },

  es: {
    seoTitle: 'AmortizaCue — Simulador de Amortización Anticipada: Bajar Cuota vs. Reducir Plazo',
    seoDescription:
      'Compara bajar cuota o reducir plazo tras amortizar hipoteca o préstamo, simula aportaciones periódicas o extraordinarias, compara amortizar vs. invertir y exporta la tabla año a año en CSV.',
    navCalculator: 'Simulador',
    navComparison: 'Comparativa',
    navSchedule: 'Tabla anual',
    navGuide: 'Guía',
    navFaq: 'FAQ',
    printReport: 'Imprimir informe',
    heroTitle: 'Amortización Anticipada: Bajar Cuota vs. Reducir Plazo',
    heroSubtitle:
      'Simula aportaciones mensuales y extraordinarias, compara intereses ahorrados entre ambas opciones, contrasta amortizar frente a invertir y exporta tu cuadro año a año en el navegador.',
    localOnlyBadge: '100 % en tu navegador · Sin envíos · Guardado automático local',
    presetsLabel: 'Escenarios rápidos',
    presetLabels: {
      mortgage_180k: 'Hipoteca 180k € · 25a · 3,1 % (+150 €/mes y 10k € puntual)',
      loan_45k: 'Préstamo 45k € · 7a · 6,4 % (Reducir plazo vs. Bajar cuota)',
      amortize_vs_5pct: 'Comparativa Amortizar vs. Rentabilidad Neta 5 %',
      early_boost_300: 'Impulso anticipado (+300 €/mes extra)',
    },
    kpiInterestSavedTitle: 'Intereses Netos Ahorrados (Plazo vs. Cuota)',
    kpiShorterTermLabel: 'Reducir plazo',
    kpiLowerPaymentLabel: 'Bajar cuota',
    kpiNewPaymentTitle: 'Nueva Cuota Mensual (Modo Bajar Cuota)',
    kpiBasePaymentPrefix: 'Base',
    kpiTimeSavedTitle: 'Tiempo Ahorrado (Reducir Plazo)',
    kpiNewDurationPrefix: 'Nuevo plazo',
    kpiAmortizeInvestTitle: 'Amortizar vs. Invertir',
    kpiFavorsAmortize: 'Favorece Amortizar',
    kpiFavorsInvest: 'Favorece Invertir',
    kpiNeutral: 'Prácticamente equivalente',
    inputsHeading: 'Parámetros del Préstamo y Aportaciones',
    currencyLabel: 'Moneda',
    principalLabel: 'Capital pendiente',
    remainingTermLabel: 'Plazo restante',
    yearsUnit: 'Años',
    monthsUnit: 'Meses',
    annualRateLabel: 'Tipo de interés nominal anual (%)',
    earlyFeeLabel: 'Comisión amortización anticipada (%)',
    monthlyExtraLabel: 'Aportación extra mensual',
    lumpSumsHeading: 'Aportaciones Extraordinarias Puntuales',
    addLumpSumBtn: 'Añadir aportación',
    lumpMonthLabel: 'Mes nº',
    lumpAmountLabel: 'Importe',
    removeLumpAria: 'Eliminar aportación puntual',
    focusModeLabel: 'Estrategia principal destacada',
    shortenTermBtn: 'Reducir plazo',
    lowerPaymentBtn: 'Bajar cuota',
    altReturnLabel: 'Rentabilidad neta alternativa (%/año)',
    notesLabel: 'Notas del escenario (solo local)',
    notesPlaceholder: 'Ej.: Revisar límite anual sin comisión en escritura...',
    notesPrivacyHint: 'No introduzcas nombres reales, direcciones, IBAN ni credenciales.',
    copyLinkBtn: 'Copiar enlace',
    copiedLinkBtn: 'Enlace copiado',
    shareWhatsAppBtn: 'WhatsApp',
    exportJsonBtn: 'Exportar JSON',
    importJsonBtn: 'Importar JSON',
    importErrorMsg: 'Formato de archivo JSON no válido.',
    resetBtn: 'Restablecer',
    sideBySideHeading: 'Comparativa Lado a Lado',
    metricCol: 'Concepto',
    baseCol: 'Base (Sin extra)',
    lowerCol: 'Bajar cuota',
    shorterCol: 'Reducir plazo',
    rowInitialPayment: 'Cuota mensual inicial',
    rowRecalcPayment: 'Cuota mensual ajustada',
    rowDuration: 'Duración total',
    rowTimeSaved: 'Tiempo ahorrado',
    rowTotalInterest: 'Intereses totales pagados',
    rowPrepaymentFees: 'Comisiones de amortización',
    rowNetInterestSaved: 'Intereses netos ahorrados',
    rowTotalOutflow: 'Desembolso total',
    chartHeading: 'Evolución del Capital Pendiente e Intereses Acumulados',
    chartBalanceTab: 'Capital pendiente',
    chartInterestTab: 'Intereses acumulados',
    chartYearLabel: 'Año',
    investPanelHeading: 'Contraste: Amortizar vs. Ahorrar / Invertir',
    investLoanRateLabel: 'Tipo garantizado del préstamo',
    investExpectedNetLabel: 'Rentabilidad neta esperada',
    investInterestSavedNetLabel: 'Intereses netos ahorrados (modo activo)',
    investPortfolioEarningsLabel: 'Ganancia neta inversión alternativa',
    investDeltaAtMaturityLabel: 'Ventaja patrimonial a vencimiento',
    investSummaryAmortize: 'Amortizar anticipadamente genera mayor patrimonio neto garantizado.',
    investSummaryInvest: 'Invertir con esa rentabilidad neta supera el ahorro de intereses del préstamo.',
    investSummaryNeutral: 'Ambas opciones arrojan un resultado patrimonial prácticamente idéntico.',
    svgHeading: 'Cómo actúa la amortización anticipada',
    svgExtraPayment: 'Aportación extra',
    svgLowerBranchTitle: 'Bajar cuota',
    svgLowerBranchDesc: 'Recalcula manteniendo los meses',
    svgShorterBranchTitle: 'Reducir plazo',
    svgShorterBranchDesc: 'Mantiene la cuota actual',
    svgResultCashflow: 'Alivio mensual inmediato',
    svgResultMaxSavings: 'Máximo ahorro de intereses',
    scheduleHeading: 'Tabla de Amortización Año a Año',
    exportCsvBtn: 'Exportar CSV',
    colYear: 'Año',
    colOpening: 'Saldo inicial',
    colScheduledPrincipal: 'Capital ordinario',
    colExtraPrepayment: 'Amort. anticipada',
    colFees: 'Comisión',
    colInterest: 'Intereses',
    colClosing: 'Saldo final',
    colCumulativeSaved: 'Ahorro acum. intereses',
    guideHeading: 'Guía Práctica de Amortización Anticipada',
    editorialSections: [
      {
        heading: 'Bajar cuota frente a reducir plazo tras una amortización anticipada',
        subheadings: [
          {
            title: 'Funcionamiento en un préstamo de amortización francesa',
            body: 'En el sistema francés de cuota constante, cada mensualidad paga primero los intereses devengados sobre el capital pendiente y destina el resto a reducir deuda. Al realizar una amortización anticipada, ese capital extra se descuenta directamente del principal vivo y permite recalcular una cuota más baja manteniendo los meses restantes, o conservar la misma cuota para terminar de pagar mucho antes.',
          },
          {
            title: 'Por qué reducir plazo maximiza intereses ahorrados y cuándo bajar cuota',
            body: 'Mantener la cuota al reducir plazo acelera la devolución de capital mes tras mes y recorta los últimos años del préstamo, maximizando el ahorro total de intereses. Bajar cuota resulta útil cuando necesitas ganar liquidez mensual inmediata en el presupuesto familiar sin comprometer tu margen de maniobra.',
          },
        ],
      },
      {
        heading: 'Cómo usar el simulador paso a paso y ejemplo práctico',
        subheadings: [
          {
            title: 'Pasos para simular tu hipoteca o préstamo sin errores',
            body: 'Primero selecciona la moneda e introduce el capital pendiente, el plazo restante en años o meses y el tipo de interés nominal anual. Segundo, indica si tu escritura contempla comisión por amortización anticipada y añade tu aportación mensual extra o entregas puntuales en meses concretos. Por último, introduce una rentabilidad neta alternativa para comparar en segundos la tabla lado a lado, el gráfico de saldo y el cuadro anual.',
          },
          {
            title: 'Ejemplo práctico: hipoteca de 180.000 € a 25 años al 3,1 %',
            body: 'Con una cuota base de 862,89 €/mes y 78.867 € de intereses totales sin amortizaciones, aportar 10.000 € en el mes 1 más 150 €/mes adicionales reduce el plazo en más de 6 años y ahorra en torno a 30.800 € de intereses en modo Reducir plazo, mientras que Bajar cuota rebaja la obligación mensual inicial hacia ~814,95 €/mes liberando liquidez inmediata.',
          },
        ],
      },
      {
        heading: 'Aportaciones periódicas o extraordinarias y amortizar vs. invertir',
        subheadings: [
          {
            title: 'Efecto de aportaciones mensuales frente a entregas puntuales',
            body: 'Una aportación mensual periódica reduce de forma continua la base sobre la que se calculan los intereses, mientras que una entrega extraordinaria temprana elimina de golpe intereses compuestos de todos los años futuros.',
          },
          {
            title: 'Contrastar retorno libre de riesgo frente a rentabilidad neta de inversión',
            body: 'Amortizar deuda ofrece un retorno garantizado y libre de riesgo equivalente al tipo de interés del préstamo (descontando posibles comisiones). Al compararlo con una rentabilidad neta anual esperada en ahorro o inversión bajo un mismo presupuesto mensual hasta el vencimiento original, puedes evaluar con rigor qué alternativa genera mayor patrimonio neto.',
          },
        ],
      },
      {
        heading: 'Cómo leer la tabla año a año, exportar CSV e imprimir el plan',
        subheadings: [
          {
            title: 'Seguimiento anual del saldo restante y ahorro acumulado',
            body: 'La tabla año a año resume el saldo inicial de cada ejercicio, el capital amortizado ordinario y anticipado, los intereses anuales, las comisiones y el saldo final, junto con el ahorro acumulado de intereses frente al escenario base. Puedes descargar el detalle completo en CSV o imprimir el informe limpio desde tu navegador.',
          },
        ],
      },
    ],
    faqHeading: 'Preguntas Frecuentes',
    faqs: [
      {
        question: '¿Cómo afectan las comisiones de amortización anticipada?',
        answer:
          'Algunos contratos incluyen una comisión porcentual sobre el capital amortizado anticipadamente o límites exentos anuales. AmortizaCue resta esa comisión configurable del ahorro bruto para mostrarte el ahorro neto real.',
      },
      {
        question: '¿Conviene agotar el fondo de emergencia para amortizar hipoteca?',
        answer:
          'Por prudencia financiera suele recomendarse conservar primero un colchón de liquidez para imprevistos antes de inmovilizar ahorros en la reducción de deuda, especialmente si eliges reducir plazo y mantienes intacta la cuota mensual.',
      },
      {
        question: '¿Mis datos financieros salen del navegador?',
        answer:
          'No. Todos los cálculos, gráficos, exportaciones CSV/JSON y enlaces compartibles (#a=...) se ejecutan al 100 % en tu navegador sin servidores ni llamadas a APIs externas.',
      },
      {
        question: '¿Por qué puede haber pequeñas diferencias de céntimos frente al banco?',
        answer:
          'Cada entidad aplica criterios propios de redondeo, cómputo de días (30/360 o Actual/365) o fecha exacta de cargo. Revisa siempre tu cuadro contractual con tu entidad.',
      },
    ],
    disclaimerText:
      'Herramienta 100 % client-side de amortización anticipada, comparativa bajar cuota vs. reducir plazo, aportaciones periódicas o puntuales, contraste amortizar vs. invertir, tabla año a año y exportación CSV/impresión. Uso exclusivamente educativo de planificación financiera: los cuadros reales, comisiones, convenciones de días, fiscalidad y rentabilidades dependen de cada contrato y mercado; verifica siempre con tu entidad o asesor. No introduzcas nombres reales, direcciones exactas, IBAN ni credenciales. Todos los cálculos y enlaces funcionan localmente sin backend ni llamadas a APIs de IA.',
    footerPrivacy: 'Simulador 100 % local en el navegador · Cero envíos a servidores',
    printHeaderTitle: 'AmortizaCue — Informe de Amortización Anticipada',
    printGeneratedOn: 'Generado localmente el',
    monthsShort: 'm',
    yearsShort: 'a',
    whatsappIntro: 'Resumen de simulación AmortizaCue',
  },

  fr: {
    seoTitle: 'AmortizaCue — Remboursement Anticipé : Baisser la Mensualité ou Réduire la Durée',
    seoDescription:
      'Comparez baisse de mensualité et réduction de durée, simulez des versements mensuels ou ponctuels, évaluez rembourser vs investir et exportez votre tableau annuel en CSV.',
    navCalculator: 'Simulateur',
    navComparison: 'Comparatif',
    navSchedule: 'Tableau annuel',
    navGuide: 'Guide',
    navFaq: 'FAQ',
    printReport: 'Imprimer',
    heroTitle: 'Remboursement Anticipé : Baisser la Mensualité vs. Réduire la Durée',
    heroSubtitle:
      'Simulez vos remboursements anticipés réguliers ou ponctuels, comparez les intérêts économisés, arbitrez face à l’épargne et exportez le tableau annuel localement.',
    localOnlyBadge: '100 % dans le navigateur · Aucun envoi · Sauvegarde locale auto',
    presetsLabel: 'Scénarios rapides',
    presetLabels: {
      mortgage_180k: 'Prêt immo 180k € · 25a · 3,1 % (+150 €/m & 10k € ponctuel)',
      loan_45k: 'Prêt 45k € · 7a · 6,4 % (Réduire durée vs. Baisser mensualité)',
      amortize_vs_5pct: 'Rembourser vs. Rendement net 5 %',
      early_boost_300: 'Accélération (+300 €/mois)',
    },
    kpiInterestSavedTitle: 'Intérêts Nets Économisés (Durée vs. Mensualité)',
    kpiShorterTermLabel: 'Réduire la durée',
    kpiLowerPaymentLabel: 'Baisser la mensualité',
    kpiNewPaymentTitle: 'Nouvelle Mensualité (Option Mensualité)',
    kpiBasePaymentPrefix: 'Base',
    kpiTimeSavedTitle: 'Temps Gagné (Réduction de Durée)',
    kpiNewDurationPrefix: 'Nouvelle durée',
    kpiAmortizeInvestTitle: 'Rembourser vs. Investir',
    kpiFavorsAmortize: 'Avantage Remboursement',
    kpiFavorsInvest: 'Avantage Investissement',
    kpiNeutral: 'Quasi équivalent',
    inputsHeading: 'Paramètres du Prêt et Versements',
    currencyLabel: 'Devise',
    principalLabel: 'Capital restant dû',
    remainingTermLabel: 'Durée restante',
    yearsUnit: 'Ans',
    monthsUnit: 'Mois',
    annualRateLabel: 'Taux nominal annuel (%)',
    earlyFeeLabel: 'Indemnité remboursement anticipé (%)',
    monthlyExtraLabel: 'Versement extra mensuel',
    lumpSumsHeading: 'Remboursements Exceptionnels',
    addLumpSumBtn: 'Ajouter un versement',
    lumpMonthLabel: 'Mois n°',
    lumpAmountLabel: 'Montant',
    removeLumpAria: 'Supprimer le versement',
    focusModeLabel: 'Option mise en avant',
    shortenTermBtn: 'Réduire la durée',
    lowerPaymentBtn: 'Baisser la mensualité',
    altReturnLabel: 'Rendement net alternatif (%/an)',
    notesLabel: 'Notes du scénario (local)',
    notesPlaceholder: 'Ex. : Vérifier la clause d’exonération IRA dans le contrat...',
    notesPrivacyHint: 'Ne saisissez jamais de noms réels, adresses, IBAN ou identifiants.',
    copyLinkBtn: 'Copier le lien',
    copiedLinkBtn: 'Lien copié',
    shareWhatsAppBtn: 'WhatsApp',
    exportJsonBtn: 'Exporter JSON',
    importJsonBtn: 'Importer JSON',
    importErrorMsg: 'Format JSON invalide.',
    resetBtn: 'Réinitialiser',
    sideBySideHeading: 'Comparaison Côte à Côte',
    metricCol: 'Indicateur',
    baseCol: 'Base (Sans extra)',
    lowerCol: 'Baisser mensualité',
    shorterCol: 'Réduire durée',
    rowInitialPayment: 'Mensualité initiale',
    rowRecalcPayment: 'Mensualité recalculée',
    rowDuration: 'Durée totale',
    rowTimeSaved: 'Temps gagné',
    rowTotalInterest: 'Intérêts totaux payés',
    rowPrepaymentFees: 'Frais de remboursement',
    rowNetInterestSaved: 'Intérêts nets économisés',
    rowTotalOutflow: 'Coût total décaissé',
    chartHeading: 'Évolution du Capital Restant et des Intérêts Cumulés',
    chartBalanceTab: 'Capital restant',
    chartInterestTab: 'Intérêts cumulés',
    chartYearLabel: 'Année',
    investPanelHeading: 'Arbitrage : Rembourser vs. Épargner / Investir',
    investLoanRateLabel: 'Taux garanti du prêt',
    investExpectedNetLabel: 'Rendement net attendu',
    investInterestSavedNetLabel: 'Intérêts nets économisés',
    investPortfolioEarningsLabel: 'Gains nets placement alternatif',
    investDeltaAtMaturityLabel: 'Écart patrimonial à échéance',
    investSummaryAmortize: 'Le remboursement anticipé génère un patrimoine net garanti supérieur.',
    investSummaryInvest: 'Le placement à ce taux net surpasse l’économie d’intérêts du prêt.',
    investSummaryNeutral: 'Les deux stratégies offrent un patrimoine final quasi identique.',
    svgHeading: 'Mécanisme du Remboursement Anticipé',
    svgExtraPayment: 'Versement extra',
    svgLowerBranchTitle: 'Baisser la mensualité',
    svgLowerBranchDesc: 'Réamortit sur la durée restante',
    svgShorterBranchTitle: 'Réduire la durée',
    svgShorterBranchDesc: 'Conserve la mensualité actuelle',
    svgResultCashflow: 'Allègement mensuel immédiat',
    svgResultMaxSavings: 'Économie maximale d’intérêts',
    scheduleHeading: 'Tableau d’Amortissement Année par Année',
    exportCsvBtn: 'Exporter CSV',
    colYear: 'Année',
    colOpening: 'Capital début',
    colScheduledPrincipal: 'Capital amorti',
    colExtraPrepayment: 'Remb. anticipé',
    colFees: 'Frais',
    colInterest: 'Intérêts',
    colClosing: 'Capital fin',
    colCumulativeSaved: 'Économie cumulée',
    guideHeading: 'Guide de Planification du Remboursement Anticipé',
    editorialSections: [
      {
        heading: 'Baisser la mensualité ou réduire la durée après remboursement anticipé',
        subheadings: [
          {
            title: 'Fonctionnement en amortissement constant (système français)',
            body: 'Chaque mensualité couvre les intérêts sur le capital restant dû puis rembourse une part de principal. Un remboursement anticipé réduit directement ce principal, permettant soit de recalculer une mensualité plus faible sur la durée restante, soit de maintenir la mensualité pour solder le prêt plus vite.',
          },
          {
            title: 'Maximiser les intérêts économisés ou privilégier la trésorerie mensuelle',
            body: 'Réduire la durée maximise les économies d’intérêts car votre effort mensuel reste constant sur une dette plus petite. Baisser la mensualité libère du pouvoir d’achat immédiat dans votre budget courant.',
          },
        ],
      },
      {
        heading: 'Mode d’emploi étape par étape et exemple concret',
        subheadings: [
          {
            title: 'Comment paramétrer votre simulation',
            body: 'Saisissez le capital restant dû, la durée restante en années ou mois, le taux nominal annuel et les éventuelles indemnités (IRA). Ajoutez ensuite un versement mensuel ou un ou plusieurs remboursements exceptionnels, puis comparez instantanément les deux scénarios et le rendement net alternatif.',
          },
          {
            title: 'Exemple chiffré : 180 000 € sur 25 ans à 3,1 %',
            body: 'Sur un prêt de base à 862,89 €/mois (78 867 € d’intérêts), un apport initial de 10 000 € complété par 150 €/mois raccourcit la durée de plus de 6 ans et économise environ 30 800 € en mode Réduire la durée, tandis que Baisser la mensualité allège immédiatement l’échéance autour de 814,95 €/mois.',
          },
        ],
      },
      {
        heading: 'Versements périodiques, ponctuels et arbitrage Rembourser vs. Investir',
        subheadings: [
          {
            title: 'Impact des versements réguliers face aux apports ponctuels',
            body: 'Un apport mensuel régulier crée un effet boule de neige continu, tandis qu’un versement exceptionnel précoce supprime immédiatement plusieurs années d’intérêts composés.',
          },
          {
            title: 'Comparer un rendement sans risque au rendement net d’un placement',
            body: 'Rembourser un prêt procure un rendement garanti égal au taux du crédit (net de pénalités éventuelles). AmortizaCue compare à budget mensuel identique ce gain certain au rendement net attendu d’un placement jusqu’à l’échéance initiale.',
          },
        ],
      },
      {
        heading: 'Lire le tableau annuel, exporter en CSV et imprimer',
        subheadings: [
          {
            title: 'Suivre le capital amorti et la date de fin estimée',
            body: 'Le tableau annuel synthétise le solde d’ouverture, le principal ordinaire et anticipé, les intérêts annuels, les frais et l’économie cumulée, avec export CSV direct et impression épurée.',
          },
        ],
      },
    ],
    faqHeading: 'Questions Fréquentes',
    faqs: [
      {
        question: 'Comment les indemnités de remboursement anticipé (IRA) sont-elles calculées ?',
        answer:
          'Si votre contrat prévoit une pénalité en pourcentage du capital remboursé par anticipation, saisissez-la dans le simulateur : elle est automatiquement déduite de l’économie brute.',
      },
      {
        question: 'Faut-il conserver une épargne de précaution avant de rembourser ?',
        answer:
          'Oui, il est généralement recommandé de garder une réserve liquide de sécurité avant d’affecter des fonds au remboursement anticipé d’un emprunt.',
      },
      {
        question: 'Mes données restent-elles confidentielles ?',
        answer:
          'Oui, 100 % des calculs, graphiques, exports CSV/JSON et liens #a= s’exécutent localement dans votre navigateur sans serveur.',
      },
      {
        question: 'Pourquoi constater un léger écart avec le tableau bancaire ?',
        answer:
          'Les banques utilisent parfois des conventions de calcul de jours ou d’arrondis spécifiques. Vérifiez toujours votre offre de prêt officielle.',
      },
    ],
    disclaimerText:
      'Outil éducatif 100 % côté client : remboursement anticipé, comparaison baisse de mensualité vs. réduction de durée, versements réguliers ou ponctuels, arbitrage rembourser vs. investir et export CSV/impression. Les échéanciers réels, frais, fiscalité et rendements varient selon votre contrat ; vérifiez auprès de votre banque ou conseiller. Ne saisissez jamais de noms, adresses, IBAN ou identifiants.',
    footerPrivacy: 'Simulateur 100 % local · Aucun envoi de données',
    printHeaderTitle: 'AmortizaCue — Rapport de Remboursement Anticipé',
    printGeneratedOn: 'Généré localement le',
    monthsShort: 'm',
    yearsShort: 'a',
    whatsappIntro: 'Résumé de simulation AmortizaCue',
  },

  de: {
    seoTitle: 'AmortizaCue — Sondertilgung: Rate senken vs. Laufzeit verkürzen',
    seoDescription:
      'Vergleichen Sie Ratenreduzierung und Laufzeitverkürzung bei Sondertilgungen, prüfen Sie Tilgen vs. Investieren und exportieren Sie den Jahresplan lokal als CSV.',
    navCalculator: 'Simulator',
    navComparison: 'Vergleich',
    navSchedule: 'Jahresplan',
    navGuide: 'Ratgeber',
    navFaq: 'FAQ',
    printReport: 'Drucken',
    heroTitle: 'Sondertilgung: Rate senken vs. Laufzeit verkürzen',
    heroSubtitle:
      'Simulieren Sie monatliche und einmalige Sondertilgungen, vergleichen Sie die Zinsersparnis beider Strategien, prüfen Sie Tilgen vs. Anlegen und exportieren Sie CSV-Pläne lokal.',
    localOnlyBadge: '100 % im Browser · Keine Uploads · Automatisch lokal gespeichert',
    presetsLabel: 'Schnell-Szenarien',
    presetLabels: {
      mortgage_180k: 'Hypothek 180k € · 25J · 3,1 % (+150 €/M & 10k € Einmal)',
      loan_45k: 'Kredit 45k € · 7J · 6,4 % (Laufzeit vs. Rate)',
      amortize_vs_5pct: 'Tilgen vs. 5 % Nettorendite Vergleich',
      early_boost_300: 'Tilgungsturbo (+300 €/Monat)',
    },
    kpiInterestSavedTitle: 'Netto-Zinsersparnis (Laufzeit vs. Rate)',
    kpiShorterTermLabel: 'Laufzeit verkürzen',
    kpiLowerPaymentLabel: 'Rate senken',
    kpiNewPaymentTitle: 'Neue Monatsrate (Modus Rate senken)',
    kpiBasePaymentPrefix: 'Basis',
    kpiTimeSavedTitle: 'Gesparte Zeit (Laufzeit verkürzen)',
    kpiNewDurationPrefix: 'Neue Laufzeit',
    kpiAmortizeInvestTitle: 'Tilgen vs. Investieren Delta',
    kpiFavorsAmortize: 'Vorteil Sondertilgung',
    kpiFavorsInvest: 'Vorteil Geldanlage',
    kpiNeutral: 'Nahezu gleichwertig',
    inputsHeading: 'Kredit- & Sondertilgungsparameter',
    currencyLabel: 'Währung',
    principalLabel: 'Restschuld',
    remainingTermLabel: 'Restlaufzeit',
    yearsUnit: 'Jahre',
    monthsUnit: 'Monate',
    annualRateLabel: 'Sollzinssatz p.a. (%)',
    earlyFeeLabel: 'Vorfälligkeitsgebühr (%)',
    monthlyExtraLabel: 'Monatliche Zusatzrate',
    lumpSumsHeading: 'Einmalige Sondertilgungen',
    addLumpSumBtn: 'Sondertilgung hinzufügen',
    lumpMonthLabel: 'Monat',
    lumpAmountLabel: 'Betrag',
    removeLumpAria: 'Sondertilgung entfernen',
    focusModeLabel: 'Fokus-Strategie',
    shortenTermBtn: 'Laufzeit verkürzen',
    lowerPaymentBtn: 'Rate senken',
    altReturnLabel: 'Alternative Nettorendite (%/Jahr)',
    notesLabel: 'Szenario-Notizen (nur lokal)',
    notesPlaceholder: 'Z. B. jährliches Sondertilgungsrecht im Vertrag prüfen...',
    notesPrivacyHint: 'Geben Sie niemals echte Namen, Adressen, IBAN oder Zugangsdaten ein.',
    copyLinkBtn: 'Link kopieren',
    copiedLinkBtn: 'Link kopiert',
    shareWhatsAppBtn: 'WhatsApp',
    exportJsonBtn: 'JSON exportieren',
    importJsonBtn: 'JSON importieren',
    importErrorMsg: 'Ungültiges JSON-Dateiformat.',
    resetBtn: 'Zurücksetzen',
    sideBySideHeading: 'Strategien im direkten Vergleich',
    metricCol: 'Kennzahl',
    baseCol: 'Basis (Ohne Extra)',
    lowerCol: 'Rate senken',
    shorterCol: 'Laufzeit verkürzen',
    rowInitialPayment: 'Anfängliche Monatsrate',
    rowRecalcPayment: 'Angepasste Monatsrate',
    rowDuration: 'Gesamtlaufzeit',
    rowTimeSaved: 'Zeitersparnis',
    rowTotalInterest: 'Gezahlte Zinsen gesamt',
    rowPrepaymentFees: 'Tilgungsgebühren',
    rowNetInterestSaved: 'Netto-Zinsersparnis',
    rowTotalOutflow: 'Gesamtaufwand',
    chartHeading: 'Restschuld- & Zinsverlauf',
    chartBalanceTab: 'Restschuld',
    chartInterestTab: 'Kumulierte Zinsen',
    chartYearLabel: 'Jahr',
    investPanelHeading: 'Check: Tilgen vs. Sparen / Investieren',
    investLoanRateLabel: 'Garantierter Kreditzins',
    investExpectedNetLabel: 'Erwartete Nettorendite',
    investInterestSavedNetLabel: 'Netto-Zinsersparnis (aktiver Modus)',
    investPortfolioEarningsLabel: 'Nettoertrag Alternativanlage',
    investDeltaAtMaturityLabel: 'Vermögensvorteil am Laufzeitende',
    investSummaryAmortize: 'Die Sondertilgung erzielt ein höheres garantiertes Nettovermögen.',
    investSummaryInvest: 'Die Geldanlage mit dieser Nettorendite übertrifft die Zinsersparnis.',
    investSummaryNeutral: 'Beide Wege führen zu nahezu identischem Endvermögen.',
    svgHeading: 'Wirkungsweise der Sondertilgung',
    svgExtraPayment: 'Sondertilgung',
    svgLowerBranchTitle: 'Rate senken',
    svgLowerBranchDesc: 'Verteilt Restschuld auf Restlaufzeit',
    svgShorterBranchTitle: 'Laufzeit verkürzen',
    svgShorterBranchDesc: 'Behält aktuelle Rate bei',
    svgResultCashflow: 'Sofortige monatliche Entlastung',
    svgResultMaxSavings: 'Maximale Zinsersparnis',
    scheduleHeading: 'Jährlicher Tilgungsplan',
    exportCsvBtn: 'CSV exportieren',
    colYear: 'Jahr',
    colOpening: 'Anfangsschuld',
    colScheduledPrincipal: 'Reguläre Tilgung',
    colExtraPrepayment: 'Sondertilgung',
    colFees: 'Gebühren',
    colInterest: 'Zinsen',
    colClosing: 'Endschuld',
    colCumulativeSaved: 'Kum. Zinsersparnis',
    guideHeading: 'Ratgeber zur Sondertilgungsplanung',
    editorialSections: [
      {
        heading: 'Rate senken vs. Laufzeit verkürzen nach einer Sondertilgung',
        subheadings: [
          {
            title: 'Mechanik beim Annuitätendarlehen',
            body: 'Bei einem Annuitätendarlehen sinkt durch jede Sondertilgung die Restschuld direkt. Entweder wird die Monatsrate für die verbleibende Restlaufzeit nach unten angepasst (Rate senken) oder die Rate bleibt unverändert, wodurch das Darlehen deutlich früher abbezahlt ist (Laufzeit verkürzen).',
          },
          {
            title: 'Wann welche Option finanziell oder für die Liquidität sinnvoll ist',
            body: 'Die Laufzeitverkürzung maximiert die Zinsersparnis durch den kontinuierlichen Zinseszinseffekt. Eine Ratenreduzierung schafft sofortigen monatlichen Spielraum im Haushaltsbudget.',
          },
        ],
      },
      {
        heading: 'Schritt-für-Schritt-Anleitung & Praxisbeispiel',
        subheadings: [
          {
            title: 'So nutzen Sie den Sondertilgungssimulator',
            body: 'Geben Sie Restschuld, Restlaufzeit, Sollzinssatz und eventuelle Vorfälligkeitsgebühren ein. Ergänzen Sie monatliche Zusatzraten sowie einmalige Sondertilgungen und vergleichen Sie die Effekte direkt gegen eine alternative Nettorendite.',
          },
          {
            title: 'Rechenbeispiel: 180.000 € Darlehen über 25 Jahre zu 3,1 %',
            body: 'Bei 862,89 € Basisrate sparen 10.000 € Einmalzahlung im 1. Monat plus 150 € monatlich bei Laufzeitverkürzung über 6 Jahre Laufzeit und rund 30.800 € Zinsen, während Rate senken die monatliche Belastung sofort auf etwa 814,95 € reduziert.',
          },
        ],
      },
      {
        heading: 'Regelmäßige Zahlungen, Einmalbeträge und Tilgen vs. Investieren',
        subheadings: [
          {
            title: 'Monatliche Zusatzraten vs. frühe Einmalzahlungen',
            body: 'Frühe Einmalzahlungen senken die Zinsbasis über viele Jahre hinweg, während monatliche Extrazahlungen stetig und planbar entschulden.',
          },
          {
            title: 'Garantierte Zinsersparnis gegen erwartete Nettorendite',
            body: 'Jeder getilgte Euro spart sicher den Kreditzins (abzüglich etwaiger Gebühren). AmortizaCue vergleicht bei gleichem Monatsbudget bis zum regulären Kreditende beide Pfade transparent.',
          },
        ],
      },
      {
        heading: 'Jahrestilgungsplan lesen, CSV exportieren und drucken',
        subheadings: [
          {
            title: 'Übersicht über Tilgung, Zinsen und Restschuld',
            body: 'Die Jahrestabelle bündelt alle Monatswerte pro Jahr und lässt sich als CSV für Tabellenkalkulationen exportieren oder sauber ausdrucken.',
          },
        ],
      },
    ],
    faqHeading: 'Häufige Fragen',
    faqs: [
      {
        question: 'Wie wirken sich Gebühren oder Vorfälligkeitsentschädigungen aus?',
        answer:
          'Falls Ihr Vertrag eine Gebühr auf Sondertilgungen vorsieht, zieht AmortizaCue diesen Prozentsatz automatisch von der Brutto-Zinsersparnis ab.',
      },
      {
        question: 'Sollte ich meine Notreserve für eine Sondertilgung aufbrauchen?',
        answer:
          'Üblicherweise empfiehlt es sich, eine liquide Notfallreserve zu behalten, bevor Kapital fest in die Kredittilgung fließt.',
      },
      {
        question: 'Werden meine Eingaben an Server oder KI-Dienste gesendet?',
        answer:
          'Nein. Alle Berechnungen, Diagramme, CSV/JSON-Exporte und #a=-Links laufen zu 100 % lokal in Ihrem Browser.',
      },
      {
        question: 'Warum können Bankabrechnungen um wenige Cent abweichen?',
        answer:
          'Unterschiedliche Zinstagezählungen (30/360 vs. Act/365) und Wertstellungsdaten können minimale Abweichungen verursachen.',
      },
    ],
    disclaimerText:
      '100 % clientseitiges Bildungs- und Planungstool für Sondertilgungen, Raten- vs. Laufzeitvergleich, Tilgen vs. Investieren und CSV-/Druckexport. Tatsächliche Bankpläne, Gebühren, Steuern und Anlagerenditen variieren vertraglich. Geben Sie niemals echte Namen, Adressen, IBAN oder Zugangsdaten ein.',
    footerPrivacy: '100 % lokaler Browser-Simulator · Keine Server-Uploads',
    printHeaderTitle: 'AmortizaCue — Sondertilgungsbericht',
    printGeneratedOn: 'Lokal erstellt am',
    monthsShort: 'M',
    yearsShort: 'J',
    whatsappIntro: 'AmortizaCue Simulationszusammenfassung',
  },

  pt: {
    seoTitle: 'AmortizaCue — Amortização Antecipada: Baixar Prestação vs. Reduzir Prazo',
    seoDescription:
      'Compare reduzir prestação ou encurtar prazo, simule reforços mensais ou pontuais, avalie amortizar vs. investir e exporte a tabela ano a ano em CSV.',
    navCalculator: 'Simulador',
    navComparison: 'Comparação',
    navSchedule: 'Tabela anual',
    navGuide: 'Guia',
    navFaq: 'FAQ',
    printReport: 'Imprimir',
    heroTitle: 'Amortização Antecipada: Baixar Prestação vs. Reduzir Prazo',
    heroSubtitle:
      'Simule amortizações periódicas e extraordinárias, compare juros poupados entre as duas opções, contraste amortizar vs. investir e exporte o plano anual em CSV localmente.',
    localOnlyBadge: '100% no navegador · Sem envios · Guardado localmente',
    presetsLabel: 'Cenários rápidos',
    presetLabels: {
      mortgage_180k: 'Crédito Habitação 180k € · 25a · 3,1% (+150 €/mês & 10k €)',
      loan_45k: 'Empréstimo 45k € · 7a · 6,4% (Reduzir Prazo vs. Baixar Prestação)',
      amortize_vs_5pct: 'Amortizar vs. Retorno Líquido de 5%',
      early_boost_300: 'Reforço mensal (+300 €/mês)',
    },
    kpiInterestSavedTitle: 'Juros Líquidos Poupados (Prazo vs. Prestação)',
    kpiShorterTermLabel: 'Reduzir prazo',
    kpiLowerPaymentLabel: 'Baixar prestação',
    kpiNewPaymentTitle: 'Nova Prestação Mensal (Modo Prestação)',
    kpiBasePaymentPrefix: 'Base',
    kpiTimeSavedTitle: 'Tempo Poupado (Reduzir Prazo)',
    kpiNewDurationPrefix: 'Novo prazo',
    kpiAmortizeInvestTitle: 'Amortizar vs. Investir',
    kpiFavorsAmortize: 'Favorece Amortizar',
    kpiFavorsInvest: 'Favorece Investir',
    kpiNeutral: 'Praticamente equivalente',
    inputsHeading: 'Parâmetros do Empréstimo e Amortizações',
    currencyLabel: 'Moeda',
    principalLabel: 'Capital em dívida',
    remainingTermLabel: 'Prazo restante',
    yearsUnit: 'Anos',
    monthsUnit: 'Meses',
    annualRateLabel: 'Taxa nominal anual (%)',
    earlyFeeLabel: 'Comissão de amortização (%)',
    monthlyExtraLabel: 'Amortização extra mensal',
    lumpSumsHeading: 'Amortizações Extraordinárias Pontuais',
    addLumpSumBtn: 'Adicionar reforço',
    lumpMonthLabel: 'Mês nº',
    lumpAmountLabel: 'Montante',
    removeLumpAria: 'Remover reforço',
    focusModeLabel: 'Estratégia em destaque',
    shortenTermBtn: 'Reduzir prazo',
    lowerPaymentBtn: 'Baixar prestação',
    altReturnLabel: 'Rentabilidade líquida alternativa (%/ano)',
    notesLabel: 'Notas do cenário (apenas local)',
    notesPlaceholder: 'Ex.: Confirmar comissão máxima de reembolso antecipado...',
    notesPrivacyHint: 'Nunca introduza nomes reais, moradas, IBAN ou credenciais.',
    copyLinkBtn: 'Copiar ligação',
    copiedLinkBtn: 'Ligação copiada',
    shareWhatsAppBtn: 'WhatsApp',
    exportJsonBtn: 'Exportar JSON',
    importJsonBtn: 'Importar JSON',
    importErrorMsg: 'Formato de ficheiro JSON inválido.',
    resetBtn: 'Repor',
    sideBySideHeading: 'Comparação Lado a Lado',
    metricCol: 'Indicador',
    baseCol: 'Base (Sem extra)',
    lowerCol: 'Baixar prestação',
    shorterCol: 'Reduzir prazo',
    rowInitialPayment: 'Prestação inicial',
    rowRecalcPayment: 'Prestação ajustada',
    rowDuration: 'Duração total',
    rowTimeSaved: 'Tempo poupado',
    rowTotalInterest: 'Juros totais pagos',
    rowPrepaymentFees: 'Comissões pagas',
    rowNetInterestSaved: 'Juros líquidos poupados',
    rowTotalOutflow: 'Total desembolsado',
    chartHeading: 'Evolução do Capital em Dívida e Juros Acumulados',
    chartBalanceTab: 'Capital em dívida',
    chartInterestTab: 'Juros acumulados',
    chartYearLabel: 'Ano',
    investPanelHeading: 'Comparativo: Amortizar vs. Poupar / Investir',
    investLoanRateLabel: 'Taxa garantida do empréstimo',
    investExpectedNetLabel: 'Retorno líquido esperado',
    investInterestSavedNetLabel: 'Juros líquidos poupados',
    investPortfolioEarningsLabel: 'Ganho líquido investimento alt.',
    investDeltaAtMaturityLabel: 'Vantagem patrimonial no vencimento',
    investSummaryAmortize: 'Amortizar antecipadamente gera maior património líquido garantido.',
    investSummaryInvest: 'Investir com esta taxa líquida supera a poupança de juros.',
    investSummaryNeutral: 'Ambos os caminhos geram património final semelhante.',
    svgHeading: 'Como funciona a amortização antecipada',
    svgExtraPayment: 'Amortização extra',
    svgLowerBranchTitle: 'Baixar prestação',
    svgLowerBranchDesc: 'Recalcula mantendo os meses',
    svgShorterBranchTitle: 'Reduzir prazo',
    svgShorterBranchDesc: 'Mantém a prestação atual',
    svgResultCashflow: 'Alívio mensal imediato',
    svgResultMaxSavings: 'Máxima poupança de juros',
    scheduleHeading: 'Tabela de Amortização Ano a Ano',
    exportCsvBtn: 'Exportar CSV',
    colYear: 'Ano',
    colOpening: 'Saldo inicial',
    colScheduledPrincipal: 'Capital ordinário',
    colExtraPrepayment: 'Amort. extra',
    colFees: 'Comissão',
    colInterest: 'Juros',
    colClosing: 'Saldo final',
    colCumulativeSaved: 'Poupança acumulada',
    guideHeading: 'Guia de Planeamento de Amortização Antecipada',
    editorialSections: [
      {
        heading: 'Baixar prestação vs. reduzir prazo após amortização antecipada',
        subheadings: [
          {
            title: 'Como funciona na amortização padrão',
            body: 'Cada prestação mensal paga os juros sobre o saldo em dívida e amortiza parte do capital. Ao fazer uma entrega extraordinária, o capital reduz-se diretamente, permitindo recalcular uma prestação mais baixa ou manter a prestação atual para liquidar o crédito mais cedo.',
          },
          {
            title: 'Quando escolher reduzir prazo ou baixar prestação',
            body: 'Reduzir o prazo maximiza a poupança total de juros. Baixar a prestação melhora imediatamente a folga mensal do orçamento.',
          },
        ],
      },
      {
        heading: 'Guia passo a passo e exemplo prático',
        subheadings: [
          {
            title: 'Como simular passo a passo',
            body: 'Introduza o capital em dívida, o prazo restante, a taxa nominal anual e eventual comissão. Adicione reforços mensais ou pontuais e compare de imediato os dois modos, o gráfico de evolução e o retorno líquido alternativo.',
          },
          {
            title: 'Exemplo real: 180.000 € a 25 anos com taxa de 3,1%',
            body: 'Num crédito com prestação base de 862,89 €/mês, reforçar com 10.000 € no mês 1 e 150 €/mês extra poupa mais de 6 anos de prazo e cerca de 30.800 € de juros no modo Reduzir prazo, ou baixa a prestação inicial para ~814,95 €/mês.',
          },
        ],
      },
      {
        heading: 'Entregas periódicas, pontuais e Amortizar vs. Investir',
        subheadings: [
          {
            title: 'Impacto no capital e comparação com rentabilidade líquida',
            body: 'Amortizar dívida oferece um retorno garantido equivalente à taxa de juro do empréstimo. Compare esse ganho certo com uma rentabilidade líquida esperada até ao final do contrato.',
          },
        ],
      },
      {
        heading: 'Tabela anual, exportação CSV e impressão',
        subheadings: [
          {
            title: 'Auditoria anual transparente',
            body: 'Analise capital amortizado, juros anuais, comissões e saldo final ano a ano, com exportação direta para CSV e impressão limpa.',
          },
        ],
      },
    ],
    faqHeading: 'Perguntas Frequentes',
    faqs: [
      {
        question: 'Como entram as comissões de reembolso antecipado?',
        answer:
          'Se existir comissão percentual contratual, o simulador deduz esse valor diretamente da poupança bruta de juros.',
      },
      {
        question: 'Devo manter fundo de emergência antes de amortizar?',
        answer:
          'Sim, recomenda-se preservar liquidez para imprevistos antes de imobilizar poupanças na redução do crédito.',
      },
      {
        question: 'Os meus dados são enviados para algum servidor?',
        answer:
          'Não. Tudo funciona 100% no seu navegador sem backend nem chamadas a APIs externas.',
      },
      {
        question: 'Porque pode haver pequenas diferenças face ao banco?',
        answer:
          'Convenções de contagem de dias e arredondamentos variam por instituição. Confirme sempre junto do seu banco.',
      },
    ],
    disclaimerText:
      'Ferramenta educativa 100% client-side para amortização antecipada, comparação baixar prestação vs. reduzir prazo, amortizar vs. investir e exportação CSV/impressão. Verifique sempre condições reais com a sua instituição financeira. Nunca introduza nomes reais, moradas, IBAN ou credenciais.',
    footerPrivacy: 'Simulador 100% local · Zero envios',
    printHeaderTitle: 'AmortizaCue — Relatório de Amortização Antecipada',
    printGeneratedOn: 'Gerado localmente em',
    monthsShort: 'm',
    yearsShort: 'a',
    whatsappIntro: 'Resumo da simulação AmortizaCue',
  },

  ar: {
    seoTitle: 'AmortizaCue — محاكي السداد المبكر للقروض: خفض القسط مقابل تقليص المدة',
    seoDescription:
      'قارن بين خفض القسط الشهري وتقليص مدة القرض عند السداد المبكر، واحسب الفوائد الموفرة، وقارن السداد مقابل الاستثمار مع تصدير جدول سنوي بصيغة CSV.',
    navCalculator: 'المحاكي',
    navComparison: 'المقارنة',
    navSchedule: 'الجدول السنوي',
    navGuide: 'الدليل',
    navFaq: 'الأسئلة الشائعة',
    printReport: 'طباعة التقرير',
    heroTitle: 'السداد المبكر للقرض: خفض القسط الشهري مقابل تقليص المدة',
    heroSubtitle:
      'حاكي الدفعات الإضافية الشهرية والطارئة، وقارن إجمالي الفوائد الموفرة بين الخيارين، وقارن السداد المبكر مقابل الاستثمار مع تصدير CSV محلياً.',
    localOnlyBadge: '100% داخل المتصفح · دون رفع بيانات · حفظ تلقائي محلي',
    presetsLabel: 'سيناريوهات سريعة',
    presetLabels: {
      mortgage_180k: 'تمويل 180 ألف € · 25 سنة · 3.1% (+150/شهر و10 آلاف دفعة)',
      loan_45k: 'قرض 45 ألف € · 7 سنوات · 6.4% (تقليص المدة مقابل خفض القسط)',
      amortize_vs_5pct: 'مقارنة السداد مقابل عائد صافي 5%',
      early_boost_300: 'تسريع السداد (+300 € شهرياً)',
    },
    kpiInterestSavedTitle: 'صافي الفوائد الموفرة (تقليص المدة مقابل خفض القسط)',
    kpiShorterTermLabel: 'تقليص المدة',
    kpiLowerPaymentLabel: 'خفض القسط',
    kpiNewPaymentTitle: 'القسط الشهري الجديد (خيار خفض القسط)',
    kpiBasePaymentPrefix: 'الأساسي',
    kpiTimeSavedTitle: 'الوقت الموفر (تقليص المدة)',
    kpiNewDurationPrefix: 'المدة الجديدة',
    kpiAmortizeInvestTitle: 'صافي فرق السداد مقابل الاستثمار',
    kpiFavorsAmortize: 'السداد المبكر أفضل',
    kpiFavorsInvest: 'الاستثمار أفضل',
    kpiNeutral: 'متقاربان جداً',
    inputsHeading: 'بيانات القرض والدفعات الإضافية',
    currencyLabel: 'العملة',
    principalLabel: 'رأس المال المتبقي',
    remainingTermLabel: 'المدة المتبقية',
    yearsUnit: 'سنوات',
    monthsUnit: 'أشهر',
    annualRateLabel: 'معدل الفائدة السنوي الاسمي (%)',
    earlyFeeLabel: 'رسوم السداد المبكر (%)',
    monthlyExtraLabel: 'دفعة إضافية شهرية',
    lumpSumsHeading: 'دفعات استثنائية مقطوعة',
    addLumpSumBtn: 'إضافة دفعة',
    lumpMonthLabel: 'الشهر رقم',
    lumpAmountLabel: 'المبلغ',
    removeLumpAria: 'حذف الدفعة',
    focusModeLabel: 'الاستراتيجية الأساسية',
    shortenTermBtn: 'تقليص المدة',
    lowerPaymentBtn: 'خفض القسط',
    altReturnLabel: 'العائد السنوي الصافي للاستثمار البديل (%)',
    notesLabel: 'ملاحظات السيناريو (محلي فقط)',
    notesPlaceholder: 'مثال: التحقق من حد الإعفاء من رسوم السداد المبكر...',
    notesPrivacyHint: 'لا تدخل أبداً أسماء حقيقية أو عناوين أو رقم حساب بنكي أو كلمات مرور.',
    copyLinkBtn: 'نسخ الرابط',
    copiedLinkBtn: 'تم النسخ',
    shareWhatsAppBtn: 'واتساب',
    exportJsonBtn: 'تصدير JSON',
    importJsonBtn: 'استيراد JSON',
    importErrorMsg: 'تنسيق ملف JSON غير صالح.',
    resetBtn: 'إعادة ضبط',
    sideBySideHeading: 'مقارنة جنباً إلى جنب',
    metricCol: 'المؤشر',
    baseCol: 'الأساسي (دون إضافات)',
    lowerCol: 'خفض القسط',
    shorterCol: 'تقليص المدة',
    rowInitialPayment: 'القسط الشهري الأولي',
    rowRecalcPayment: 'القسط الشهري المعدل',
    rowDuration: 'المدة الإجمالية',
    rowTimeSaved: 'المدة الموفرة',
    rowTotalInterest: 'إجمالي الفوائد المدفوعة',
    rowPrepaymentFees: 'رسوم السداد المبكر',
    rowNetInterestSaved: 'صافي الفوائد الموفرة',
    rowTotalOutflow: 'إجمالي المدفوعات',
    chartHeading: 'تطور الرصيد المتبقي والفوائد التراكمية',
    chartBalanceTab: 'الرصيد المتبقي',
    chartInterestTab: 'الفوائد التراكمية',
    chartYearLabel: 'السنة',
    investPanelHeading: 'تحليل: السداد المبكر مقابل الادخار / الاستثمار',
    investLoanRateLabel: 'فائدة القرض المضمونة',
    investExpectedNetLabel: 'العائد الصافي المتوقع',
    investInterestSavedNetLabel: 'صافي الفوائد الموفرة',
    investPortfolioEarningsLabel: 'صافي أرباح الاستثمار البديل',
    investDeltaAtMaturityLabel: 'فرق صافي الثروة عند الاستحقاق',
    investSummaryAmortize: 'السداد المبكر يحقق ثروة صافية مضمونة أعلى.',
    investSummaryInvest: 'الاستثمار بهذا العائد الصافي يتفوق على توفير فوائد القرض.',
    investSummaryNeutral: 'كلا المسارين يحققان نتيجة متقاربة عند نهاية المدة.',
    svgHeading: 'آلية عمل السداد المبكر',
    svgExtraPayment: 'دفعة إضافية',
    svgLowerBranchTitle: 'خفض القسط',
    svgLowerBranchDesc: 'إعادة جدولة على الأشهر المتبقية',
    svgShorterBranchTitle: 'تقليص المدة',
    svgShorterBranchDesc: 'الحفاظ على القسط الحالي',
    svgResultCashflow: 'تخفيف فوري للقسط الشهري',
    svgResultMaxSavings: 'أقصى توفير للفوائد',
    scheduleHeading: 'جدول السداد السنوي',
    exportCsvBtn: 'تصدير CSV',
    colYear: 'السنة',
    colOpening: 'الرصيد الافتتاحي',
    colScheduledPrincipal: 'الأصل المجدول',
    colExtraPrepayment: 'السداد المبكر',
    colFees: 'الرسوم',
    colInterest: 'الفوائد',
    colClosing: 'الرصيد الختامي',
    colCumulativeSaved: 'التوفير التراكمي للفوائد',
    guideHeading: 'دليل تخطيط السداد المبكر للقروض',
    editorialSections: [
      {
        heading: 'خفض القسط الشهري مقابل تقليص المدة بعد السداد المبكر',
        subheadings: [
          {
            title: 'كيف يعمل الخياران في نظام الاستهلاك الثابت',
            body: 'تؤدي الدفعة الإضافية إلى خفض أصل الدين المتبقي مباشرة. عند اختيار خفض القسط تُعاد جدولة الرصيد الأقل على المدة الأصلية لتقليل الالتزام الشهري، بينما يحافظ تقليص المدة على نفس القسط لإنهاء القرض مبكراً.',
          },
          {
            title: 'لماذا يعظم تقليص المدة التوفير ومتى يفيد خفض القسط',
            body: 'يحقق تقليص المدة أعلى توفير إجمالي للفوائد، بينما يمنح خفض القسط سيولة شهرية فورية للميزانية.',
          },
        ],
      },
      {
        heading: 'خطوات استخدام المحاكي ومثال عملي بالأرقام',
        subheadings: [
          {
            title: 'كيف تبدأ المحاكاة خطوة بخطوة',
            body: 'أولاً حدد العملة وأدخل رأس المال المتبقي والمدة المتبقية ومعدل الفائدة السنوي. ثانياً أضف رسوم السداد المبكر إن وجدت، ثم أدخل الدفعة الشهرية الإضافية والدفعات المقطوعة، وقارن النتيجة بعائد الاستثمار البديل.',
          },
          {
            title: 'مثال عملي: تمويل 180,000 € لمدة 25 سنة بفائدة 3.1%',
            body: 'بفرض قسط أساسي 862.89 €/شهر، فإن سداد 10,000 € في الشهر الأول مع 150 €/شهر إضافية يختصر المدة بأكثر من 6 سنوات ويوفر نحو 30,800 € من الفوائد في خيار تقليص المدة، أو يخفض القسط الأولي إلى نحو 814.95 € شهرياً.',
          },
        ],
      },
      {
        heading: 'الدفعات الدورية والطارئة ومقارنة السداد بالاستثمار',
        subheadings: [
          {
            title: 'مقارنة العائد المضمون الخالي من المخاطر بعائد الاستثمار الصافي',
            body: 'يعادل السداد المبكر عائداً مضموناً يساوي معدل فائدة القرض بعد خصم الرسوم. يتيح لك AmortizaCue مقارنة هذا العائد المضمون بعائد استثماري صافي متوقع حتى نهاية مدة القرض.',
          },
        ],
      },
      {
        heading: 'قراءة الجدول السنوي وتصدير CSV والطباعة',
        subheadings: [
          {
            title: 'مراجعة الأرصدة السنوية وتوفير الفوائد',
            body: 'يلخص الجدول السنوي الرصيد الافتتاحي والأصل المسدد والفوائد والتوفير التراكمي مع تصدير CSV وطباعة نظيفة.',
          },
        ],
      },
    ],
    faqHeading: 'الأسئلة الشائعة',
    faqs: [
      {
        question: 'كيف تؤثر رسوم السداد المبكر على التوفير؟',
        answer:
          'تُخصم نسبة رسوم السداد المبكر المدخلة تلقائياً من إجمالي الفوائد الموفرة لإظهار صافي التوفير الحقيقي.',
      },
      {
        question: 'هل يجب الحفاظ على صندوق طوارئ قبل السداد المبكر؟',
        answer:
          'نعم، يُنصح عادةً بالاحتفاظ باحتياطي سيولة للطوارئ قبل تجميد المدخرات في سداد القرض.',
      },
      {
        question: 'هل تُرسل بياناتي إلى أي خادم؟',
        answer:
          'لا، جميع الحسابات والرسوم البيانية وملفات CSV وروابط المشاركة تعمل محلياً 100% في متصفحك.',
      },
      {
        question: 'لماذا قد تختلف أرقام البنك ببضعة سنتات؟',
        answer:
          'تختلف اتفاقيات حساب الأيام والتقريب بين البنوك؛ راجع دائماً عقد التمويل الرسمي.',
      },
    ],
    disclaimerText:
      'أداة تعليمية محلية 100% في المتصفح لمحاكاة السداد المبكر للقروض ومقارنة خفض القسط بتقليص المدة والسداد مقابل الاستثمار وتصدير CSV. تحقق دائماً من الشروط الفعلية مع جهة التمويل. لا تدخل أسماء أو عناوين أو أرقام حسابات بنكية.',
    footerPrivacy: 'محاكي محلي 100% · دون أي رفع للبيانات',
    printHeaderTitle: 'AmortizaCue — تقرير السداد المبكر للقرض',
    printGeneratedOn: 'تم الإنشاء محلياً في',
    monthsShort: 'ش',
    yearsShort: 'س',
    whatsappIntro: 'ملخص محاكاة AmortizaCue',
  },

  hi: {
    seoTitle: 'AmortizaCue — प्रीपेमेंट सिम्युलेटर: EMI घटाएं बनाम अवधि कम करें',
    seoDescription:
      'लोन प्रीपेमेंट पर EMI घटाने और अवधि कम करने की तुलना करें, मासिक या एकमुश्त भुगतान जोड़ें, प्रीपेमेंट बनाम निवेश जांचें और CSV में वार्षिक शेड्यूल निर्यात करें।',
    navCalculator: 'सिम्युलेटर',
    navComparison: 'तुलना',
    navSchedule: 'वार्षिक तालिका',
    navGuide: 'गाइड',
    navFaq: 'FAQ',
    printReport: 'प्रिंट रिपोर्ट',
    heroTitle: 'लोन प्रीपेमेंट: EMI घटाएं बनाम अवधि कम करें',
    heroSubtitle:
      'मासिक और एकमुश्त अतिरिक्त भुगतान का अनुकरण करें, दोनों विकल्पों में ब्याज बचत की तुलना करें, निवेश के साथ अंतर जांचें और ब्राउज़र में ही CSV निर्यात करें।',
    localOnlyBadge: '100% ब्राउज़र में · कोई अपलोड नहीं · स्वतः स्थानीय सेव',
    presetsLabel: 'त्वरित परिदृश्य',
    presetLabels: {
      mortgage_180k: 'होम लोन €180k · 25 वर्ष · 3.1% (+€150/माह & €10k)',
      loan_45k: 'ऋण €45k · 7 वर्ष · 6.4% (अवधि बनाम EMI)',
      amortize_vs_5pct: 'प्रीपेमेंट बनाम 5% शुद्ध रिटर्न',
      early_boost_300: 'तेज़ भुगतान (+€300/माह अतिरिक्त)',
    },
    kpiInterestSavedTitle: 'शुद्ध ब्याज बचत (अवधि बनाम EMI)',
    kpiShorterTermLabel: 'अवधि कम करें',
    kpiLowerPaymentLabel: 'EMI घटाएं',
    kpiNewPaymentTitle: 'नई मासिक EMI (कम EMI मोड)',
    kpiBasePaymentPrefix: 'मूल',
    kpiTimeSavedTitle: 'बचा हुआ समय (अवधि कम)',
    kpiNewDurationPrefix: 'नई अवधि',
    kpiAmortizeInvestTitle: 'प्रीपेमेंट बनाम निवेश अंतर',
    kpiFavorsAmortize: 'प्रीपेमेंट बेहतर',
    kpiFavorsInvest: 'निवेश बेहतर',
    kpiNeutral: 'लगभग समान',
    inputsHeading: 'लोन और प्रीपेमेंट विवरण',
    currencyLabel: 'मुद्रा',
    principalLabel: 'शेष मूलधन',
    remainingTermLabel: 'शेष अवधि',
    yearsUnit: 'वर्ष',
    monthsUnit: 'महीने',
    annualRateLabel: 'वार्षिक ब्याज दर (%)',
    earlyFeeLabel: 'प्रीपेमेंट शुल्क (%)',
    monthlyExtraLabel: 'मासिक अतिरिक्त भुगतान',
    lumpSumsHeading: 'एकमुश्त अतिरिक्त भुगतान',
    addLumpSumBtn: 'राशि जोड़ें',
    lumpMonthLabel: 'महीना #',
    lumpAmountLabel: 'राशि',
    removeLumpAria: 'हटाएं',
    focusModeLabel: 'मुख्य रणनीति',
    shortenTermBtn: 'अवधि कम करें',
    lowerPaymentBtn: 'EMI घटाएं',
    altReturnLabel: 'वैकल्पिक निवेश शुद्ध रिटर्न (%/वर्ष)',
    notesLabel: 'नोट्स (केवल स्थानीय)',
    notesPlaceholder: 'उदा.: बैंक की वार्षिक शुल्क-मुक्त सीमा जांचें...',
    notesPrivacyHint: 'कभी भी असली नाम, पता, बैंक खाता या पासवर्ड दर्ज न करें।',
    copyLinkBtn: 'लिंक कॉपी करें',
    copiedLinkBtn: 'लिंक कॉपी हुआ',
    shareWhatsAppBtn: 'WhatsApp',
    exportJsonBtn: 'JSON निर्यात',
    importJsonBtn: 'JSON आयात',
    importErrorMsg: 'अमान्य JSON फ़ाइल।',
    resetBtn: 'रीसेट',
    sideBySideHeading: 'सीधी तुलना',
    metricCol: 'मापदंड',
    baseCol: 'मूल (बिना अतिरिक्त)',
    lowerCol: 'EMI घटाएं',
    shorterCol: 'अवधि कम करें',
    rowInitialPayment: 'प्रारंभिक मासिक किस्त',
    rowRecalcPayment: 'संशोधित मासिक किस्त',
    rowDuration: 'कुल अवधि',
    rowTimeSaved: 'समय की बचत',
    rowTotalInterest: 'कुल ब्याज भुगतान',
    rowPrepaymentFees: 'प्रीपेमेंट शुल्क',
    rowNetInterestSaved: 'शुद्ध ब्याज बचत',
    rowTotalOutflow: 'कुल नकद भुगतान',
    chartHeading: 'शेष मूलधन और संचयी ब्याज ग्राफ',
    chartBalanceTab: 'शेष मूलधन',
    chartInterestTab: 'संचयी ब्याज',
    chartYearLabel: 'वर्ष',
    investPanelHeading: 'तुलना: प्रीपेमेंट बनाम बचत / निवेश',
    investLoanRateLabel: 'सुनिश्चित ऋण ब्याज दर',
    investExpectedNetLabel: 'अपेक्षित शुद्ध रिटर्न',
    investInterestSavedNetLabel: 'शुद्ध ब्याज बचत',
    investPortfolioEarningsLabel: 'वैकल्पिक निवेश शुद्ध लाभ',
    investDeltaAtMaturityLabel: 'अवधि अंत में संपत्ति अंतर',
    investSummaryAmortize: 'जल्दी प्रीपेमेंट से अधिक सुनिश्चित शुद्ध लाभ मिलता है।',
    investSummaryInvest: 'इस शुद्ध रिटर्न पर निवेश करना ब्याज बचत से बेहतर है।',
    investSummaryNeutral: 'दोनों विकल्प लगभग समान परिणाम देते हैं।',
    svgHeading: 'प्रीपेमेंट कैसे काम करता है',
    svgExtraPayment: 'अतिरिक्त भुगतान',
    svgLowerBranchTitle: 'EMI घटाएं',
    svgLowerBranchDesc: 'शेष महीनों पर पुनः गणना',
    svgShorterBranchTitle: 'अवधि कम करें',
    svgShorterBranchDesc: 'मौजूदा EMI जारी रखें',
    svgResultCashflow: 'तत्काल मासिक राहत',
    svgResultMaxSavings: 'अधिकतम ब्याज बचत',
    scheduleHeading: 'वार्षिक भुगतान तालिका',
    exportCsvBtn: 'CSV निर्यात करें',
    colYear: 'वर्ष',
    colOpening: 'प्रारंभिक शेष',
    colScheduledPrincipal: 'नियमित मूलधन',
    colExtraPrepayment: 'अतिरिक्त प्रीपेमेंट',
    colFees: 'शुल्क',
    colInterest: 'ब्याज',
    colClosing: 'अंतिम शेष',
    colCumulativeSaved: 'संचयी ब्याज बचत',
    guideHeading: 'प्रीपेमेंट योजना गाइड',
    editorialSections: [
      {
        heading: 'प्रीपेमेंट के बाद EMI घटाएं बनाम अवधि कम करें',
        subheadings: [
          {
            title: 'दोनों विकल्प कैसे काम करते हैं',
            body: 'अतिरिक्त भुगतान सीधे शेष मूलधन को कम करता है। आप या तो समान अवधि में मासिक EMI घटा सकते हैं या पुरानी EMI बनाए रखकर लोन को जल्दी समाप्त कर सकते हैं।',
          },
          {
            title: 'अवधि कम करने से अधिकतम ब्याज बचत क्यों होती है',
            body: 'पुरानी EMI बनाए रखने से हर महीने अधिक मूलधन घटता है और कुल ब्याज में अधिकतम बचत होती है, जबकि EMI घटाना मासिक नकदी प्रवाह में राहत देता है।',
          },
        ],
      },
      {
        heading: 'चरण-दर-चरण उपयोग और व्यावहारिक उदाहरण',
        subheadings: [
          {
            title: 'सिमुलेशन कैसे चलाएं',
            body: 'अपनी मुद्रा, शेष मूलधन, शेष अवधि और वार्षिक ब्याज दर दर्ज करें। इसके बाद मासिक अतिरिक्त भुगतान या एकमुश्त प्रीपेमेंट जोड़ें और संभावित निवेश रिटर्न से तुलना करें।',
          },
          {
            title: 'उदाहरण: 25 वर्षों के लिए 3.1% पर €180,000 का लोन',
            body: '€862.89 की मूल EMI पर पहले महीने में €10,000 और हर महीने €150 अतिरिक्त चुकाने से अवधि कम करें मोड में लगभग €30,800 ब्याज बचता है और 6 वर्ष से अधिक समय घटता है, जबकि EMI घटाएं मोड में शुरुआती EMI ~€814.95 हो जाती है।',
          },
        ],
      },
      {
        heading: 'नियमित भुगतान और प्रीपेमेंट बनाम निवेश',
        subheadings: [
          {
            title: 'जोखिम-मुक्त ब्याज बचत और अपेक्षित निवेश रिटर्न',
            body: 'ऋण चुकाने से ऋण की ब्याज दर के बराबर जोखिम-मुक्त लाभ मिलता है। इसे कर-पश्चात निवेश रिटर्न से तुलना करके सही निर्णय लें।',
          },
        ],
      },
      {
        heading: 'वार्षिक तालिका, CSV निर्यात और प्रिंट',
        subheadings: [
          {
            title: 'संपूर्ण वार्षिक विवरण',
            body: 'प्रारंभिक शेष, मूलधन, ब्याज और बचत को वर्ष-दर-वर्ष देखें और CSV या प्रिंट के रूप में सहेजें।',
          },
        ],
      },
    ],
    faqHeading: 'अक्सर पूछे जाने वाले प्रश्न',
    faqs: [
      {
        question: 'प्रीपेमेंट शुल्क बचत को कैसे प्रभावित करता है?',
        answer:
          'यदि ऋण अनुबंध में प्रीपेमेंट शुल्क है, तो टूल उसे कुल ब्याज बचत से घटाकर शुद्ध लाभ दिखाता है।',
      },
      {
        question: 'क्या आपातकालीन फंड बचाकर रखना चाहिए?',
        answer:
          'हाँ, अतिरिक्त प्रीपेमेंट से पहले पर्याप्त नकदी आपातकालीन निधि बनाए रखना उचित होता है।',
      },
      {
        question: 'क्या डेटा किसी सर्वर पर जाता है?',
        answer: 'नहीं। सभी गणनाएं 100% आपके ब्राउज़र में स्थानीय रूप से चलती हैं।',
      },
      {
        question: 'बैंक स्टेटमेंट से मामूली अंतर क्यों हो सकता है?',
        answer:
          'दिन-गणना नियमों और राउंडिंग के कारण बैंक की गणना थोड़ी भिन्न हो सकती है। अपने ऋणदाता से शर्तें जांचें।',
      },
    ],
    disclaimerText:
      'केवल शैक्षिक वित्तीय योजना के लिए 100% ब्राउज़र-आधारित टूल। वास्तविक बैंक शेड्यूल, शुल्क और निवेश रिटर्न भिन्न हो सकते हैं। कभी भी व्यक्तिगत नाम, पता या बैंक खाता विवरण दर्ज न करें।',
    footerPrivacy: '100% स्थानीय सिम्युलेटर · कोई डेटा अपलोड नहीं',
    printHeaderTitle: 'AmortizaCue — लोन प्रीपेमेंट रिपोर्ट',
    printGeneratedOn: 'स्थानीय रूप से निर्मित',
    monthsShort: 'म',
    yearsShort: 'व',
    whatsappIntro: 'AmortizaCue सिमुलेशन सारांश',
  },

  ru: {
    seoTitle: 'AmortizaCue — Досрочное погашение кредита: снижение платежа или срока',
    seoDescription:
      'Сравните уменьшение ежемесячного платежа и сокращение срока при досрочном погашении, учтите регулярные и разовые взносы, сравните с вкладом и экспортируйте таблицу в CSV.',
    navCalculator: 'Симулятор',
    navComparison: 'Сравнение',
    navSchedule: 'График по годам',
    navGuide: 'Гид',
    navFaq: 'FAQ',
    printReport: 'Печать',
    heroTitle: 'Досрочное погашение: снижение платежа vs. сокращение срока',
    heroSubtitle:
      'Моделируйте регулярные и разовые досрочные взносы, сравнивайте экономию на процентах, оценивайте погашение против инвестиций и выгружайте годовой график в CSV.',
    localOnlyBadge: '100% в браузере · Без загрузки на сервер · Автосохранение',
    presetsLabel: 'Быстрые сценарии',
    presetLabels: {
      mortgage_180k: 'Ипотека €180k · 25л · 3,1% (+€150/мес и €10k)',
      loan_45k: 'Кредит €45k · 7л · 6,4% (Срок vs. Платёж)',
      amortize_vs_5pct: 'Погашение vs. 5% чистой доходности',
      early_boost_300: 'Ускоренное погашение (+€300/мес)',
    },
    kpiInterestSavedTitle: 'Чистая экономия процентов (Срок vs. Платёж)',
    kpiShorterTermLabel: 'Сокращение срока',
    kpiLowerPaymentLabel: 'Снижение платежа',
    kpiNewPaymentTitle: 'Новый платёж (Режим снижения платежа)',
    kpiBasePaymentPrefix: 'База',
    kpiTimeSavedTitle: 'Экономия времени (Сокращение срока)',
    kpiNewDurationPrefix: 'Новый срок',
    kpiAmortizeInvestTitle: 'Погашение vs. Инвестиции',
    kpiFavorsAmortize: 'Выгоднее погашать',
    kpiFavorsInvest: 'Выгоднее инвестировать',
    kpiNeutral: 'Практически равнозначно',
    inputsHeading: 'Параметры кредита и досрочных взносов',
    currencyLabel: 'Валюта',
    principalLabel: 'Остаток долга',
    remainingTermLabel: 'Оставшийся срок',
    yearsUnit: 'Лет',
    monthsUnit: 'Мес.',
    annualRateLabel: 'Годовая ставка (%)',
    earlyFeeLabel: 'Комиссия за досрочное погашение (%)',
    monthlyExtraLabel: 'Ежемесячный доп. взнос',
    lumpSumsHeading: 'Разовые досрочные взносы',
    addLumpSumBtn: 'Добавить взнос',
    lumpMonthLabel: 'Месяц №',
    lumpAmountLabel: 'Сумма',
    removeLumpAria: 'Удалить взнос',
    focusModeLabel: 'Основная стратегия',
    shortenTermBtn: 'Сократить срок',
    lowerPaymentBtn: 'Снизить платёж',
    altReturnLabel: 'Чистая доходность альтернативы (%/год)',
    notesLabel: 'Заметки (локально)',
    notesPlaceholder: 'Например: проверить лимит без комиссии по договору...',
    notesPrivacyHint: 'Не вводите реальные имена, адреса, IBAN или пароли.',
    copyLinkBtn: 'Копировать ссылку',
    copiedLinkBtn: 'Ссылка скопирована',
    shareWhatsAppBtn: 'WhatsApp',
    exportJsonBtn: 'Экспорт JSON',
    importJsonBtn: 'Импорт JSON',
    importErrorMsg: 'Некорректный формат файла JSON.',
    resetBtn: 'Сброс',
    sideBySideHeading: 'Сравнение стратегий',
    metricCol: 'Показатель',
    baseCol: 'База (Без доплат)',
    lowerCol: 'Снижение платежа',
    shorterCol: 'Сокращение срока',
    rowInitialPayment: 'Начальный платёж',
    rowRecalcPayment: 'Новый платёж',
    rowDuration: 'Общий срок',
    rowTimeSaved: 'Экономия срока',
    rowTotalInterest: 'Всего процентов',
    rowPrepaymentFees: 'Комиссии',
    rowNetInterestSaved: 'Чистая экономия %',
    rowTotalOutflow: 'Итого выплачено',
    chartHeading: 'Динамика остатка долга и накопленных процентов',
    chartBalanceTab: 'Остаток долга',
    chartInterestTab: 'Накопленные проценты',
    chartYearLabel: 'Год',
    investPanelHeading: 'Погашать досрочно или копить / инвестировать',
    investLoanRateLabel: 'Гарантированная ставка кредита',
    investExpectedNetLabel: 'Ожидаемая чистая доходность',
    investInterestSavedNetLabel: 'Чистая экономия процентов',
    investPortfolioEarningsLabel: 'Чистый доход от инвестиций',
    investDeltaAtMaturityLabel: 'Преимущество к концу срока',
    investSummaryAmortize: 'Досрочное погашение обеспечивает больший гарантированный капитал.',
    investSummaryInvest: 'Инвестирование под указанную ставку приносит больше чистой выгоды.',
    investSummaryNeutral: 'Оба варианта дают практически одинаковый итоговый результат.',
    svgHeading: 'Как работает досрочное погашение',
    svgExtraPayment: 'Досрочный взнос',
    svgLowerBranchTitle: 'Снизить платёж',
    svgLowerBranchDesc: 'Пересчёт на оставшийся срок',
    svgShorterBranchTitle: 'Сократить срок',
    svgShorterBranchDesc: 'Сохраняет текущий платёж',
    svgResultCashflow: 'Быстрая разгрузка бюджета',
    svgResultMaxSavings: 'Максимум экономии %',
    scheduleHeading: 'График погашения по годам',
    exportCsvBtn: 'Экспорт CSV',
    colYear: 'Год',
    colOpening: 'Остаток на начало',
    colScheduledPrincipal: 'Плановый долг',
    colExtraPrepayment: 'Досрочный взнос',
    colFees: 'Комиссия',
    colInterest: 'Проценты',
    colClosing: 'Остаток на конец',
    colCumulativeSaved: 'Накопл. экономия %',
    guideHeading: 'Руководство по досрочному погашению',
    editorialSections: [
      {
        heading: 'Снижение платежа или сокращение срока при досрочном погашении',
        subheadings: [
          {
            title: 'Механика аннуитетного графика',
            body: 'Досрочный взнос напрямую уменьшает тело долга. Снижение платежа облегчает ежемесячную нагрузку, а сокращение срока при прежнем платеже максимизирует экономию на процентах.',
          },
        ],
      },
      {
        heading: 'Пошаговая инструкция и практический пример',
        subheadings: [
          {
            title: 'Как настроить расчёт',
            body: 'Выберите валюту, введите остаток долга, оставшийся срок и ставку. Укажите ежемесячный дополнительный взнос или разовые суммы и сравните оба варианта с ожидаемой доходностью инвестиций.',
          },
          {
            title: 'Пример: кредит €180 000 на 25 лет под 3,1%',
            body: 'При базовом платеже €862,89/мес взнос €10 000 в первый месяц плюс €150/мес экономит около €30 800 процентов и сокращает срок более чем на 6 лет в режиме сокращения срока, либо снижает платёж до ~€814,95/мес.',
          },
        ],
      },
      {
        heading: 'Регулярные взносы и сравнение с доходностью вкладов',
        subheadings: [
          {
            title: 'Безрисковая экономия против чистой доходности',
            body: 'Погашение долга даёт гарантированную доходность на уровне ставки кредита. Сравните её с чистой доходностью инвестиций при одинаковом бюджете.',
          },
        ],
      },
      {
        heading: 'Годовой график и экспорт в CSV',
        subheadings: [
          {
            title: 'Прозрачный контроль остатка и процентов',
            body: 'Выгружайте таблицу по годам в CSV или печатайте отчёт прямо из браузера.',
          },
        ],
      },
    ],
    faqHeading: 'Частые вопросы',
    faqs: [
      {
        question: 'Как учитывается комиссия за досрочное погашение?',
        answer:
          'Если договором предусмотрена комиссия, укажите её процент — симулятор вычтет её из валовой экономии.',
      },
      {
        question: 'Нужна ли финансовая подушка до досрочных платежей?',
        answer:
          'Да, рекомендуется сохранять резерв на непредвиденные расходы до направления средств в погашение кредита.',
      },
      {
        question: 'Передаются ли данные на сервер?',
        answer: 'Нет. Все расчёты и ссылки #a= работают исключительно локально в вашем браузере.',
      },
      {
        question: 'Почему возможны расхождения на копейки с графиком банка?',
        answer:
          'Банки используют разные базы подсчёта дней и правила округления. Проверяйте точный график в своём банке.',
      },
    ],
    disclaimerText:
      'Образовательный инструмент, работающий на 100% в браузере. Фактические графики, комиссии и налоговые правила зависят от договора. Не вводите реальные имена, адреса или банковские реквизиты.',
    footerPrivacy: '100% локальный симулятор · Без отправки данных',
    printHeaderTitle: 'AmortizaCue — Отчёт о досрочном погашении',
    printGeneratedOn: 'Создано локально',
    monthsShort: 'м',
    yearsShort: 'г',
    whatsappIntro: 'Сводка расчёта AmortizaCue',
  },

  zh: {
    seoTitle: 'AmortizaCue — 提前还贷模拟器：减少月供 vs. 缩短期限',
    seoDescription:
      '对比提前还贷时降低月供与缩短期限的利息节省，模拟定期或一次性大额还款，对比提前还贷与理财收益，并本地导出逐年还款 CSV 表格。',
    navCalculator: '模拟器',
    navComparison: '方案对比',
    navSchedule: '逐年明细',
    navGuide: '规划指南',
    navFaq: '常见问题',
    printReport: '打印报告',
    heroTitle: '提前还贷对比：降低月供 vs. 缩短期限',
    heroSubtitle:
      '模拟每月额外还款与一次性大额冲抵，直观对比两种方式节省的利息、评估提前还贷与投资理财的净收益，并直接在浏览器导出逐年 CSV 表格。',
    localOnlyBadge: '100% 本地运行 · 零数据上传 · 浏览器自动保存',
    presetsLabel: '快速预设',
    presetLabels: {
      mortgage_180k: '房贷 €180k · 25年 · 3.1%（每月+€150 & 一次性 €10k）',
      loan_45k: '贷款 €45k · 7年 · 6.4%（缩短期限 vs. 减少月供）',
      amortize_vs_5pct: '提前还贷 vs. 5% 净收益率对比',
      early_boost_300: '加速还清（每月额外 +€300）',
    },
    kpiInterestSavedTitle: '净节省利息（缩期 vs. 减额）',
    kpiShorterTermLabel: '缩短期限',
    kpiLowerPaymentLabel: '降低月供',
    kpiNewPaymentTitle: '调整后月供（减额模式）',
    kpiBasePaymentPrefix: '原月供',
    kpiTimeSavedTitle: '节省时间（缩短期限）',
    kpiNewDurationPrefix: '新期限',
    kpiAmortizeInvestTitle: '还贷 vs. 投资净差额',
    kpiFavorsAmortize: '提前还贷更优',
    kpiFavorsInvest: '投资理财更优',
    kpiNeutral: '两者接近',
    inputsHeading: '贷款参数与额外还款设置',
    currencyLabel: '币种',
    principalLabel: '剩余本金',
    remainingTermLabel: '剩余期限',
    yearsUnit: '年',
    monthsUnit: '月',
    annualRateLabel: '名义年利率 (%)',
    earlyFeeLabel: '提前还款违约金 (%)',
    monthlyExtraLabel: '每月额外还款',
    lumpSumsHeading: '一次性大额提前还款',
    addLumpSumBtn: '添加大额还款',
    lumpMonthLabel: '第几月',
    lumpAmountLabel: '金额',
    removeLumpAria: '删除该笔还款',
    focusModeLabel: '当前重点模式',
    shortenTermBtn: '缩短期限',
    lowerPaymentBtn: '降低月供',
    altReturnLabel: '替代投资预期年化净收益 (%)',
    notesLabel: '方案备注（仅本地保存）',
    notesPlaceholder: '例如：核对贷款合同中的免违约金年度额度...',
    notesPrivacyHint: '请勿输入真实姓名、详细地址、银行卡号或密码。',
    copyLinkBtn: '复制分享链接',
    copiedLinkBtn: '已复制链接',
    shareWhatsAppBtn: 'WhatsApp',
    exportJsonBtn: '导出 JSON',
    importJsonBtn: '导入 JSON',
    importErrorMsg: 'JSON 文件格式无效。',
    resetBtn: '重置',
    sideBySideHeading: '并排方案对比',
    metricCol: '对比指标',
    baseCol: '基准（无额外）',
    lowerCol: '降低月供',
    shorterCol: '缩短期限',
    rowInitialPayment: '初始月供',
    rowRecalcPayment: '调整后月供',
    rowDuration: '总还款期数',
    rowTimeSaved: '缩短时间',
    rowTotalInterest: '总支付利息',
    rowPrepaymentFees: '提前还款手续费',
    rowNetInterestSaved: '净节省利息',
    rowTotalOutflow: '总现金支出',
    chartHeading: '剩余本金与累计利息趋势图',
    chartBalanceTab: '剩余本金',
    chartInterestTab: '累计利息',
    chartYearLabel: '第几年',
    investPanelHeading: '对比评估：提前还贷 vs. 储蓄 / 投资',
    investLoanRateLabel: '贷款无风险利率',
    investExpectedNetLabel: '预期投资净收益率',
    investInterestSavedNetLabel: '净节省利息（当前模式）',
    investPortfolioEarningsLabel: '替代投资预期净收益',
    investDeltaAtMaturityLabel: '到期净资产优势',
    investSummaryAmortize: '提前还贷可带来更高的无风险净资产收益。',
    investSummaryInvest: '按当前预期净收益率进行投资，收益高于提前还贷。',
    investSummaryNeutral: '到期时两种选择的净资产结果基本持平。',
    svgHeading: '提前还贷分流示意图',
    svgExtraPayment: '额外还款',
    svgLowerBranchTitle: '降低月供',
    svgLowerBranchDesc: '保持原剩余期数重算月供',
    svgShorterBranchTitle: '缩短期限',
    svgShorterBranchDesc: '保持原月供加快还清',
    svgResultCashflow: '立即缓解月度现金流',
    svgResultMaxSavings: '最大化节省总利息',
    scheduleHeading: '逐年还款明细表',
    exportCsvBtn: '导出 CSV',
    colYear: '年份',
    colOpening: '年初本金',
    colScheduledPrincipal: '常规还本',
    colExtraPrepayment: '提前还款',
    colFees: '手续费',
    colInterest: '当年利息',
    colClosing: '年末本金',
    colCumulativeSaved: '累计省息',
    guideHeading: '提前还贷规划指南',
    editorialSections: [
      {
        heading: '提前还贷后：降低月供 vs. 缩短期限',
        subheadings: [
          {
            title: '等额本息下的两种重算逻辑',
            body: '额外还款直接冲减剩余贷款本金。选择降低月供会在原剩余期限内重新摊薄月供；选择缩短期限则保持原月供不变，使本金更快归零。',
          },
          {
            title: '为何缩短期限省息最多，何时适合降低月供',
            body: '缩短期限能最大化减少利息复利基数；降低月供则能立即释放每月现金流压力，适合希望提高预算弹性的人群。',
          },
        ],
      },
      {
        heading: '分步操作指南与实际案例',
        subheadings: [
          {
            title: '如何分步完成测算',
            body: '首先选择币种并输入剩余本金、剩余期限与年利率；接着设置违约金比例、每月额外还款与一次性大额还款；最后输入预期投资净收益率，即可查看方案对比表与逐年明细。',
          },
          {
            title: '案例参考：€180,000 贷款 · 25年 · 3.1% 年利率',
            body: '基准月供为 €862.89。若第1个月大额冲抵 €10,000 并每月额外多还 €150，选择缩短期限可节省约 €30,800 利息并提前 6 年以上结清；选择降低月供则会使次月起月供降至约 €814.95。',
          },
        ],
      },
      {
        heading: '定期加还、大额冲抵与还贷 vs. 投资',
        subheadings: [
          {
            title: '无风险省息与预期投资净收益对比',
            body: '提前还贷相当于获得与贷款利率相等的确定性回报（扣除违约金后）。在同等月度预算下将其与税后净投资收益率对比，有助于做出理性决策。',
          },
        ],
      },
      {
        heading: '逐年明细表、CSV 导出与打印',
        subheadings: [
          {
            title: '清晰掌握每年本息与结清节点',
            body: '逐年表格汇总每年期初余额、常规与提前还本、利息及累计省息，支持一键导出 CSV 或无广告纯净打印。',
          },
        ],
      },
    ],
    faqHeading: '常见问题',
    faqs: [
      {
        question: '提前还款违约金如何影响净节省？',
        answer: '若银行收取一定比例的提前还款手续费，本工具会将其直接从总省息中扣除，展示真实净收益。',
      },
      {
        question: '提前还贷前应保留应急资金吗？',
        answer: '通常建议先保留数月生活费作为流动应急储备，再将富余资金用于提前还贷。',
      },
      {
        question: '我的财务数据会上传到服务器吗？',
        answer: '不会。所有计算、图表、CSV/JSON 导出与 #a= 分享链接均 100% 在本地浏览器运行。',
      },
      {
        question: '为何与银行账单存在几分钱差异？',
        answer: '不同机构在计息天数惯例和四舍五入规则上略有差异，实际金额请以贷款机构为准。',
      },
    ],
    disclaimerText:
      '本工具 100% 在浏览器端运行，仅供财务规划教育参考，不构成投资或法律建议。实际还款计划、费用和投资回报以合同和市场为准。请勿输入真实姓名、地址或银行账号。',
    footerPrivacy: '100% 本地浏览器计算 · 零服务器上传',
    printHeaderTitle: 'AmortizaCue — 提前还贷模拟报告',
    printGeneratedOn: '本地生成日期',
    monthsShort: '月',
    yearsShort: '年',
    whatsappIntro: 'AmortizaCue 提前还贷模拟摘要',
  },

  ja: {
    seoTitle: 'AmortizaCue — 繰り上げ返済シミュレーター：返済額軽減型 vs. 期間短縮型',
    seoDescription:
      '繰り上げ返済の返済額軽減型と期間短縮型を並べて比較。毎月・一括の追加返済、返済 vs. 投資運用比較、年次スケジュールとCSV出力をブラウザ内で完結。',
    navCalculator: 'シミュレーター',
    navComparison: '比較表',
    navSchedule: '年次表',
    navGuide: 'ガイド',
    navFaq: 'FAQ',
    printReport: '印刷する',
    heroTitle: '繰り上げ返済：返済額軽減型 vs. 期間短縮型',
    heroSubtitle:
      '毎月の増額返済とスポット返済をシミュレーションし、節約利息を比較、資産運用との損得を確認して、年次スケジュールをローカルでCSV出力できます。',
    localOnlyBadge: '100% ブラウザ完結 · 送信なし · 自動ローカル保存',
    presetsLabel: 'クイック試算',
    presetLabels: {
      mortgage_180k: '住宅ローン €180k · 25年 · 3.1% (+€150/月 & €10k一括)',
      loan_45k: 'ローン €45k · 7年 · 6.4% (期間短縮 vs. 返済額軽減)',
      amortize_vs_5pct: '繰り上げ返済 vs. ネット利回り5%比較',
      early_boost_300: '早期完済ブースト (+€300/月)',
    },
    kpiInterestSavedTitle: '実質節約利息（期間短縮 vs. 返済額軽減）',
    kpiShorterTermLabel: '期間短縮型',
    kpiLowerPaymentLabel: '返済額軽減型',
    kpiNewPaymentTitle: '新しい月額返済（返済額軽減型）',
    kpiBasePaymentPrefix: '当初',
    kpiTimeSavedTitle: '短縮される期間（期間短縮型）',
    kpiNewDurationPrefix: '新完済期間',
    kpiAmortizeInvestTitle: '返済 vs. 投資の資産差',
    kpiFavorsAmortize: '繰り上げ返済が有利',
    kpiFavorsInvest: '投資運用が有利',
    kpiNeutral: 'ほぼ同等',
    inputsHeading: 'ローン条件と繰り上げ返済設定',
    currencyLabel: '通貨',
    principalLabel: '残高（元本）',
    remainingTermLabel: '残存期間',
    yearsUnit: '年',
    monthsUnit: 'ヶ月',
    annualRateLabel: '年利（%）',
    earlyFeeLabel: '繰り上げ返済手数料（%）',
    monthlyExtraLabel: '毎月の追加返済額',
    lumpSumsHeading: 'スポット一括返済',
    addLumpSumBtn: '一括返済を追加',
    lumpMonthLabel: '経過月',
    lumpAmountLabel: '金額',
    removeLumpAria: '削除',
    focusModeLabel: '優先表示モード',
    shortenTermBtn: '期間短縮型',
    lowerPaymentBtn: '返済額軽減型',
    altReturnLabel: '代替投資の想定税引後利回り (%/年)',
    notesLabel: 'メモ（ローカルのみ）',
    notesPlaceholder: '例：手数料無料枠の上限を確認する...',
    notesPrivacyHint: '氏名、住所、口座番号、パスワード等は入力しないでください。',
    copyLinkBtn: '共有リンクをコピー',
    copiedLinkBtn: 'コピーしました',
    shareWhatsAppBtn: 'WhatsApp',
    exportJsonBtn: 'JSON出力',
    importJsonBtn: 'JSON読込',
    importErrorMsg: '無効なJSON形式です。',
    resetBtn: 'リセット',
    sideBySideHeading: '戦略別・並列比較',
    metricCol: '項目',
    baseCol: '基準（追加なし）',
    lowerCol: '返済額軽減型',
    shorterCol: '期間短縮型',
    rowInitialPayment: '当初月額返済',
    rowRecalcPayment: '見直し後月額返済',
    rowDuration: '総返済期間',
    rowTimeSaved: '短縮期間',
    rowTotalInterest: '総支払利息',
    rowPrepaymentFees: '手数料合計',
    rowNetInterestSaved: '実質節約利息',
    rowTotalOutflow: '総支払額',
    chartHeading: '残高および累計利息の推移',
    chartBalanceTab: '残高推移',
    chartInterestTab: '累計利息',
    chartYearLabel: '年目',
    investPanelHeading: '比較：繰り上げ返済 vs. 貯蓄・投資',
    investLoanRateLabel: '確定リターン（借入金利）',
    investExpectedNetLabel: '想定純投資利回り',
    investInterestSavedNetLabel: '実質節約利息',
    investPortfolioEarningsLabel: '代替投資の純利益',
    investDeltaAtMaturityLabel: '満期時の純資産差',
    investSummaryAmortize: '繰り上げ返済の方が確実な純資産増加につながります。',
    investSummaryInvest: 'この純利回りでの投資運用の方が利息節約を上回ります。',
    investSummaryNeutral: '満期時点の純資産はほぼ同じ水準です。',
    svgHeading: '繰り上げ返済の仕組み',
    svgExtraPayment: '追加返済',
    svgLowerBranchTitle: '返済額軽減型',
    svgLowerBranchDesc: '残存期間のまま月額を再計算',
    svgShorterBranchTitle: '期間短縮型',
    svgShorterBranchDesc: '現在の月額返済を維持',
    svgResultCashflow: '毎月の家計負担を軽減',
    svgResultMaxSavings: '利息節約効果を最大化',
    scheduleHeading: '年次返済スケジュール',
    exportCsvBtn: 'CSV出力',
    colYear: '年',
    colOpening: '期首残高',
    colScheduledPrincipal: '通常元本',
    colExtraPrepayment: '繰り上げ返済',
    colFees: '手数料',
    colInterest: '利息',
    colClosing: '期末残高',
    colCumulativeSaved: '累計節約利息',
    guideHeading: '繰り上げ返済プランニングガイド',
    editorialSections: [
      {
        heading: '返済額軽減型と期間短縮型の違い',
        subheadings: [
          {
            title: '元利均等返済における2つの効果',
            body: '繰り上げ返済は残高を直接減らします。期間短縮型は毎月の返済額を変えずに完済時期を早めるため利息節約効果が最大になり、返済額軽減型は残存期間を変えずに毎月の返済額を下げて家計の余裕を生みます。',
          },
        ],
      },
      {
        heading: 'ステップ別ガイドと具体的な試算例',
        subheadings: [
          {
            title: 'シミュレーターの使い方',
            body: '通貨、残高、残存期間、年利を入力し、手数料や毎月・一括の追加返済額を設定します。想定投資利回りを入力すると、並列比較表・推移グラフ・年次スケジュールが即座に更新されます。',
          },
          {
            title: '試算例：残高 €180,000・期間25年・年利3.1%',
            body: '当初月額 €862.89 に対し、1ヶ月目に €10,000 と毎月 €150 を追加すると、期間短縮型では約 €30,800 の利息節約と6年以上の期間短縮となり、返済額軽減型では翌月から月額が約 €814.95 に下がります。',
          },
        ],
      },
      {
        heading: '定期・スポット返済と「返済 vs. 投資」の考え方',
        subheadings: [
          {
            title: '無リスクの利息節約と期待運用利回りの比較',
            body: '借入返済は金利相当の確実なリターンを生みます。税引後の期待運用利回りと同予算で比較することで、合理的な判断が可能になります。',
          },
        ],
      },
      {
        heading: '年次表の確認、CSV出力、印刷',
        subheadings: [
          {
            title: '透明性の高い年次監査',
            body: '年次スケジュールから残高・元本・利息・節約額を確認し、CSV出力や印刷用レポートとして保存できます。',
          },
        ],
      },
    ],
    faqHeading: 'よくある質問',
    faqs: [
      {
        question: '繰り上げ返済手数料はどう反映されますか？',
        answer: '設定された手数料率は総節約利息から自動的に差し引かれ、実質節約額が表示されます。',
      },
      {
        question: '生活防衛資金を残してから返済すべきですか？',
        answer: 'はい。不測の事態に備えた流動性資金を確保した上で余剰資金を充てることが推奨されます。',
      },
      {
        question: '入力データが外部サーバーに送信されますか？',
        answer: 'いいえ。すべての計算・グラフ・CSV/JSON・共有リンクはブラウザ内で100%ローカル処理されます。',
      },
      {
        question: '銀行の明細と数円ずれることはありますか？',
        answer: '日割り計算方式や端数処理の違いによりわずかな差が出る場合があります。実際の条件は金融機関にご確認ください。',
      },
    ],
    disclaimerText:
      '本ツールは教育・試算目的の100%クライアントサイドシミュレーターです。実際の返済予定、手数料、税制、運用利回りは契約や市場環境により異なります。氏名・住所・口座番号等の個人情報は入力しないでください。',
    footerPrivacy: '100% ローカル処理 · サーバー送信なし',
    printHeaderTitle: 'AmortizaCue — 繰り上げ返済シミュレーションレポート',
    printGeneratedOn: 'ローカル生成日',
    monthsShort: 'ヶ月',
    yearsShort: '年',
    whatsappIntro: 'AmortizaCue 試算サマリー',
  },
};

export function detectInitialLanguage(): SupportedLang {
  if (typeof window === 'undefined') return 'en';
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang');
  if (queryLang && queryLang in TRANSLATIONS) {
    return queryLang as SupportedLang;
  }
  try {
    const saved = window.localStorage.getItem('amortizacue_lang');
    if (saved && saved in TRANSLATIONS) {
      return saved as SupportedLang;
    }
  } catch {
    // Ignore storage errors
  }
  const navLang = (window.navigator.language || 'en').slice(0, 2).toLowerCase();
  if (navLang in TRANSLATIONS) {
    return navLang as SupportedLang;
  }
  return 'en';
}
