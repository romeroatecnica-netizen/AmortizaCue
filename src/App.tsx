import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  FileSpreadsheet,
  Globe,
  MessageCircle,
  Plus,
  Printer,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import { AmortizaChart } from './components/AmortizaChart';
import { AmortizaCueSvg } from './components/AmortizaCueSvg';
import {
  CookieConsentBanner,
  HAS_NON_TECHNICAL_TRACKING,
  hasExternalCmp,
  type ConsentChoice,
} from './components/CookieConsentBanner';
import { EditorialGuide } from './components/EditorialGuide';
import { LegalPageView } from './components/LegalPageView';
import { RelatedTools, getCatalogLinkLabels } from './components/RelatedTools';
import { SeoHeadSync } from './components/SeoHeadSync';
import {
  CANONICAL_URL,
  CURRENCY_OPTIONS,
  MAIN_SITE_URL,
  PRIVACY_URL,
  SUPPORTED_LANGUAGES,
  type SupportedLang,
} from './constants/seo';
import {
  LEGAL_TRANSLATIONS,
  isLegalPageId,
  type LegalPageId,
} from './i18n/legalTranslations';
import { TRANSLATIONS, detectInitialLanguage } from './i18n/translations';
import {
  DEFAULT_INPUT,
  PRESET_CONFIGS,
  buildCsvReport,
  decodeShareState,
  encodeShareState,
  sanitizeInput,
  simulateAmortization,
  type AmortizationMode,
  type SimulationInput,
} from './utils/amortizaEngine';

const STORAGE_KEY = 'amortizacue_state_v1';
const CONSENT_KEY = 'amortizacue_consent_v1';

function detectInitialPage(): LegalPageId | null {
  if (typeof window === 'undefined') return null;
  const hashId = window.location.hash.replace(/^#/, '');
  if (isLegalPageId(hashId)) return hashId;
  const param = new URLSearchParams(window.location.search).get('page');
  return isLegalPageId(param) ? param : null;
}

function loadInitialConsent(): ConsentChoice | null {
  if (typeof window === 'undefined') return null;
  try {
    const saved = window.localStorage.getItem(CONSENT_KEY);
    if (saved === 'accepted_all' || saved === 'essential_only') return saved;
  } catch {
    // Ignore storage errors
  }
  return null;
}

function loadInitialInput(): SimulationInput {
  if (typeof window === 'undefined') return DEFAULT_INPUT;
  if (window.location.hash.includes('#a=')) {
    const decoded = decodeShareState(window.location.hash);
    if (decoded) return sanitizeInput(decoded);
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SimulationInput>;
      return sanitizeInput(parsed);
    }
  } catch {
    // Ignore storage read errors
  }
  return DEFAULT_INPUT;
}

export default function App() {
  const [lang, setLang] = useState<SupportedLang>(() => detectInitialLanguage());
  const [activePage, setActivePage] = useState<LegalPageId | null>(() => detectInitialPage());
  const [consentChoice, setConsentChoice] = useState<ConsentChoice | null>(() =>
    loadInitialConsent(),
  );
  const [showConsentBanner, setShowConsentBanner] = useState<boolean>(false);
  const [input, setInput] = useState<SimulationInput>(() => loadInitialInput());
  const [termUnit, setTermUnit] = useState<'years' | 'months'>('years');
  const [scheduleTab, setScheduleTab] = useState<'base' | AmortizationMode>('shorten_term');
  const [copiedLink, setCopiedLink] = useState(false);
  const [importError, setImportError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const t = TRANSLATIONS[lang];
  const lt = LEGAL_TRANSLATIONS[lang];
  const catalogLabels = getCatalogLinkLabels(lang);
  const langMeta = SUPPORTED_LANGUAGES.find((l) => l.code === lang) ?? SUPPORTED_LANGUAGES[0];

  const output = useMemo(() => simulateAmortization(input), [input]);

  // Conditional privacy banner check: yield to external CMP or stay hidden when no tracking is active
  useEffect(() => {
    if (!HAS_NON_TECHNICAL_TRACKING || consentChoice !== null) {
      setShowConsentBanner(false);
      return;
    }
    const timer = window.setTimeout(() => {
      if (hasExternalCmp()) {
        setShowConsentBanner(false);
        return;
      }
      setShowConsentBanner(true);
    }, 1350);
    return () => window.clearTimeout(timer);
  }, [consentChoice]);

  useEffect(() => {
    const syncPageFromUrl = () => {
      const hashId = window.location.hash.replace(/^#/, '');
      if (isLegalPageId(hashId)) {
        setActivePage(hashId);
        return;
      }
      const param = new URLSearchParams(window.location.search).get('page');
      setActivePage(isLegalPageId(param) ? param : null);
    };
    window.addEventListener('popstate', syncPageFromUrl);
    window.addEventListener('hashchange', syncPageFromUrl);
    return () => {
      window.removeEventListener('popstate', syncPageFromUrl);
      window.removeEventListener('hashchange', syncPageFromUrl);
    };
  }, []);

  const handleNavigatePage = useCallback((nextPage: LegalPageId | null, anchor?: string) => {
    setActivePage(nextPage);
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('page');
      if (nextPage) {
        url.hash = nextPage;
      } else if (anchor && anchor !== 'top') {
        url.hash = anchor;
      } else {
        url.hash = '';
      }
      window.history.pushState(null, '', url.toString());
    } catch {
      // Ignore history errors
    }
    if (anchor) {
      setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleSelectConsent = useCallback((choice: ConsentChoice) => {
    setConsentChoice(choice);
    setShowConsentBanner(false);
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleClearLocalData = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.removeItem('amortizacue_lang');
      window.localStorage.removeItem(CONSENT_KEY);
    } catch {
      // Ignore storage errors
    }
    setInput(DEFAULT_INPUT);
    setConsentChoice(null);
  }, []);

  // Persist simulation state locally
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(input));
    } catch {
      // Ignore storage quota errors
    }
  }, [input]);

  // Persist language preference locally while keeping URL clean without ?lang=
  const handleLanguageChange = useCallback((nextLang: SupportedLang) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem('amortizacue_lang', nextLang);
    } catch {
      // Ignore
    }
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.delete('lang');
        window.history.replaceState(null, '', url.toString());
      }
    } catch {
      // Ignore history errors
    }
  }, []);

  const formatMoney = useCallback(
    (value: number, compact = false): string => {
      const absVal = Math.abs(value);
      const isZeroDecimal = input.currency === 'JPY';
      try {
        return new Intl.NumberFormat(langMeta.intlLocale, {
          style: 'currency',
          currency: input.currency,
          notation: compact && absVal >= 1000 ? 'compact' : 'standard',
          maximumFractionDigits: compact ? 1 : isZeroDecimal ? 0 : 0,
          minimumFractionDigits: 0,
        }).format(value);
      } catch {
        const curr = CURRENCY_OPTIONS.find((c) => c.code === input.currency);
        return `${curr?.symbol ?? '€'}${Math.round(value).toLocaleString()}`;
      }
    },
    [input.currency, langMeta.intlLocale],
  );

  const formatMoneyExact = useCallback(
    (value: number): string => {
      const isZeroDecimal = input.currency === 'JPY';
      try {
        return new Intl.NumberFormat(langMeta.intlLocale, {
          style: 'currency',
          currency: input.currency,
          maximumFractionDigits: isZeroDecimal ? 0 : 2,
          minimumFractionDigits: isZeroDecimal ? 0 : 2,
        }).format(value);
      } catch {
        const curr = CURRENCY_OPTIONS.find((c) => c.code === input.currency);
        return `${curr?.symbol ?? '€'}${value.toFixed(2)}`;
      }
    },
    [input.currency, langMeta.intlLocale],
  );

  const formatDuration = useCallback(
    (months: number): string => {
      const yrs = Math.floor(months / 12);
      const mos = months % 12;
      if (yrs === 0) return `${mos}${t.monthsShort}`;
      if (mos === 0) return `${yrs}${t.yearsShort}`;
      return `${yrs}${t.yearsShort} ${mos}${t.monthsShort}`;
    },
    [t.monthsShort, t.yearsShort],
  );

  const buildShareUrl = useCallback((): string => {
    const encoded = encodeShareState(input);
    if (typeof window !== 'undefined' && window.location.origin.startsWith('http')) {
      return `${window.location.origin}${window.location.pathname}#a=${encoded}`;
    }
    return `${CANONICAL_URL}#a=${encoded}`;
  }, [input]);

  const handleCopyShareLink = async () => {
    const url = buildShareUrl();
    try {
      await navigator.clipboard.writeText(url);
      window.history.replaceState(null, '', url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      window.history.replaceState(null, '', url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    }
  };

  const whatsappHref = useMemo(() => {
    const shareUrl = `${CANONICAL_URL}#a=${encodeShareState(input)}`;
    const text = [
      t.whatsappIntro,
      `${t.principalLabel}: ${formatMoney(input.principal)} (${input.annualRatePct}%, ${formatDuration(input.remainingMonths)})`,
      `${t.kpiShorterTermLabel}: ${formatMoney(output.shorterTerm.netInterestSaved)} (${formatDuration(output.shorterTerm.monthsSaved)} saved)`,
      `${t.kpiLowerPaymentLabel}: ${formatMoneyExact(output.lowerPayment.recalculatedMonthlyPayment)}/mo`,
      shareUrl,
    ].join('\n');
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  }, [
    formatDuration,
    formatMoney,
    formatMoneyExact,
    input,
    output.lowerPayment.recalculatedMonthlyPayment,
    output.shorterTerm.monthsSaved,
    output.shorterTerm.netInterestSaved,
    t.kpiLowerPaymentLabel,
    t.kpiShorterTermLabel,
    t.principalLabel,
    t.whatsappIntro,
  ]);

  const handleExportJson = () => {
    const payload = JSON.stringify(input, null, 2);
    const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `amortizacue-scenario-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Partial<SimulationInput>;
        if (!parsed || typeof parsed !== 'object' || typeof parsed.principal !== 'number') {
          setImportError(true);
          return;
        }
        setInput(sanitizeInput(parsed));
        setImportError(false);
      } catch {
        setImportError(true);
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const handleExportCsv = () => {
    const csv = buildCsvReport(output, scheduleTab, {
      summaryTitle: t.sideBySideHeading,
      metric: t.metricCol,
      baseLabel: t.baseCol,
      lowerLabel: t.lowerCol,
      shorterLabel: t.shorterCol,
      initialPayment: t.rowInitialPayment,
      recalcPayment: t.rowRecalcPayment,
      durationMonths: t.rowDuration,
      totalInterest: t.rowTotalInterest,
      fees: t.rowPrepaymentFees,
      netInterestSaved: t.rowNetInterestSaved,
      year: t.colYear,
      openingBalance: t.colOpening,
      scheduledPrincipal: t.colScheduledPrincipal,
      extraPrepayment: t.colExtraPrepayment,
      interest: t.colInterest,
      closingBalance: t.colClosing,
      cumulativeSaved: t.colCumulativeSaved,
    });
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `amortizacue-${scheduleTab}-schedule.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const applyPreset = (presetId: string) => {
    const found = PRESET_CONFIGS.find((p) => p.id === presetId);
    if (!found) return;
    setInput((prev) =>
      sanitizeInput({
        ...found.input,
        currency: prev.currency,
        notes: prev.notes,
      }),
    );
    setScheduleTab(found.input.mode);
  };

  const handleModeSelect = (mode: AmortizationMode) => {
    setInput((prev) => ({ ...prev, mode }));
    setScheduleTab(mode);
  };

  const addLumpSum = () => {
    setInput((prev) => {
      if (prev.lumpSums.length >= 12) return prev;
      const nextMonth = Math.min(prev.remainingMonths, (prev.lumpSums.length + 1) * 12);
      return {
        ...prev,
        lumpSums: [
          ...prev.lumpSums,
          { id: `ls-${Date.now()}`, month: nextMonth, amount: 5000 },
        ],
      };
    });
  };

  const updateLumpSum = (id: string, field: 'month' | 'amount', value: number) => {
    setInput((prev) => ({
      ...prev,
      lumpSums: prev.lumpSums.map((item) =>
        item.id === id
          ? {
              ...item,
              [field]:
                field === 'month'
                  ? Math.max(1, Math.min(prev.remainingMonths, Math.round(value || 1)))
                  : Math.max(0, value || 0),
            }
          : item,
      ),
    }));
  };

  const removeLumpSum = (id: string) => {
    setInput((prev) => ({
      ...prev,
      lumpSums: prev.lumpSums.filter((item) => item.id !== id),
    }));
  };

  const activeSchedule =
    scheduleTab === 'base'
      ? output.base
      : scheduleTab === 'lower_payment'
        ? output.lowerPayment
        : output.shorterTerm;

  const { investComparison } = output;
  const termDisplayValue =
    termUnit === 'years'
      ? Number((input.remainingMonths / 12).toFixed(1))
      : input.remainingMonths;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900" data-consent={consentChoice ?? 'unset'}>
      <SeoHeadSync lang={lang} activePage={activePage} />

      {/* 3-Zone Top Bar Contract with Direct Matrix Link */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3 sm:gap-6">
          {/* Zone 1: Back-to-Catalog Link + Brand Wordmark */}
          <div className="flex items-center gap-2.5 sm:gap-4 min-w-0 shrink-0">
            <a
              href={MAIN_SITE_URL}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-blue-50 hover:text-[#1E40AF] border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">{catalogLabels.full}</span>
              <span className="sm:hidden">{catalogLabels.short}</span>
            </a>

            <a
              href="./"
              onClick={(e) => {
                e.preventDefault();
                handleNavigatePage(null, 'top');
              }}
              className="flex items-center gap-2 text-base sm:text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect width="24" height="24" rx="6" fill="#1E40AF" />
                <path
                  d="M6 16.5L10.5 11.5L13.5 14L18 8"
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M15 8H18V11"
                  stroke="#34D399"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>AmortizaCue</span>
            </a>
          </div>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#simulator"
              onClick={(e) => {
                if (activePage) {
                  e.preventDefault();
                  handleNavigatePage(null, 'simulator');
                }
              }}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navCalculator}
            </a>
            <a
              href="#comparison"
              onClick={(e) => {
                if (activePage) {
                  e.preventDefault();
                  handleNavigatePage(null, 'comparison');
                }
              }}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navComparison}
            </a>
            <a
              href="#schedule"
              onClick={(e) => {
                if (activePage) {
                  e.preventDefault();
                  handleNavigatePage(null, 'schedule');
                }
              }}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navSchedule}
            </a>
            <a
              href="#guide"
              onClick={(e) => {
                if (activePage) {
                  e.preventDefault();
                  handleNavigatePage(null, 'guide');
                }
              }}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navGuide}
            </a>
            <a
              href="#faq"
              onClick={(e) => {
                if (activePage) {
                  e.preventDefault();
                  handleNavigatePage(null, 'faq');
                }
              }}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navFaq}
            </a>
          </nav>

          {/* Zone 3: Language Switcher + Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="relative flex items-center">
              <Globe className="w-4 h-4 text-slate-500 pointer-events-none absolute start-2.5" />
              <select
                aria-label="Language"
                value={lang}
                onChange={(e) => handleLanguageChange(e.target.value as SupportedLang)}
                className="ps-8 pe-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-lg text-slate-800 hover:border-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] cursor-pointer"
              >
                {SUPPORTED_LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#1E40AF] hover:bg-blue-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E40AF]"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.printReport}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Print-Only Header */}
      <div className="hidden print-only border-b border-slate-300 pb-4 mb-6 max-w-7xl mx-auto px-4 w-full">
        <div className="flex items-baseline justify-between">
          <h1 className="text-xl font-bold text-slate-900">{t.printHeaderTitle}</h1>
          <span className="text-xs text-slate-500">
            {t.printGeneratedOn} {new Date().toLocaleDateString(langMeta.intlLocale)}
          </span>
        </div>
        <p className="text-xs text-slate-600 mt-1 font-mono-num">
          {t.principalLabel}: {formatMoney(input.principal)} · {t.remainingTermLabel}:{' '}
          {formatDuration(input.remainingMonths)} ({input.remainingMonths} {t.monthsShort}) ·{' '}
          {t.annualRateLabel}: {input.annualRatePct}% · {t.monthlyExtraLabel}:{' '}
          {formatMoney(input.monthlyExtraPayment)} · {t.earlyFeeLabel}: {input.earlyPayoffFeePct}%
        </p>
      </div>

      <main id="top" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activePage ? (
          <LegalPageView
            lang={lang}
            pageId={activePage}
            onNavigatePage={(p) => handleNavigatePage(p)}
            onClearLocalData={handleClearLocalData}
          />
        ) : (
          <>
        {/* Hero Header & Quick Presets */}
        <section className="mb-6 no-print">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-slate-500 mb-2">{t.localOnlyBadge}</p>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight text-balance leading-tight">
              {t.heroTitle}
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              {t.heroSubtitle}
            </p>
          </div>

          {/* 1-Click Quick Presets */}
          <div className="mt-5">
            <span className="block text-xs font-semibold text-slate-500 mb-2">
              {t.presetsLabel}
            </span>
            <div className="flex flex-wrap gap-2">
              {PRESET_CONFIGS.map((preset) => {
                const isActive =
                  input.principal === preset.input.principal &&
                  input.remainingMonths === preset.input.remainingMonths &&
                  input.annualRatePct === preset.input.annualRatePct &&
                  input.monthlyExtraPayment === preset.input.monthlyExtraPayment;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyPreset(preset.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors text-start cursor-pointer ${
                      isActive
                        ? 'bg-blue-50 border-[#1E40AF] text-[#1E40AF]'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {t.presetLabels[preset.id as keyof typeof t.presetLabels]}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4-Column Full-Width KPI Strip */}
        <section
          aria-label="Key Metrics"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 print-break-avoid"
        >
          {/* KPI 1: Interest Saved */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 print-flat">
            <div className="text-xs font-semibold text-slate-500 mb-2">
              {t.kpiInterestSavedTitle}
            </div>
            <div className="font-mono-num text-2xl font-bold text-[#059669]">
              {formatMoney(output.shorterTerm.netInterestSaved)}
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-slate-600 border-t border-slate-100 pt-2">
              <span>{t.kpiShorterTermLabel}</span>
              <span className="font-mono-num font-semibold text-[#1E40AF]">
                {t.kpiLowerPaymentLabel}: {formatMoney(output.lowerPayment.netInterestSaved)}
              </span>
            </div>
          </div>

          {/* KPI 2: New Monthly Payment (Lower Payment Mode) */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 print-flat">
            <div className="text-xs font-semibold text-slate-500 mb-2">
              {t.kpiNewPaymentTitle}
            </div>
            <div className="font-mono-num text-2xl font-bold text-[#1E40AF]">
              {formatMoneyExact(output.lowerPayment.recalculatedMonthlyPayment)}
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-slate-600 border-t border-slate-100 pt-2">
              <span>
                {t.kpiBasePaymentPrefix}:{' '}
                <strong className="font-mono-num text-slate-800">
                  {formatMoneyExact(output.base.initialMonthlyPayment)}
                </strong>
              </span>
              <span className="font-mono-num font-semibold text-[#059669]">
                -
                {formatMoneyExact(
                  Math.max(
                    0,
                    output.base.initialMonthlyPayment -
                      output.lowerPayment.recalculatedMonthlyPayment,
                  ),
                )}
              </span>
            </div>
          </div>

          {/* KPI 3: Time Saved (Shorter Term) */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 print-flat">
            <div className="text-xs font-semibold text-slate-500 mb-2">
              {t.kpiTimeSavedTitle}
            </div>
            <div className="font-mono-num text-2xl font-bold text-[#059669]">
              {formatDuration(output.shorterTerm.monthsSaved)}
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-slate-600 border-t border-slate-100 pt-2">
              <span>
                {t.kpiNewDurationPrefix}:{' '}
                <strong className="font-mono-num text-slate-800">
                  {formatDuration(output.shorterTerm.monthsToPayoff)}
                </strong>
              </span>
              <span className="font-mono-num text-slate-500">
                {output.shorterTerm.monthsToPayoff} {t.monthsShort}
              </span>
            </div>
          </div>

          {/* KPI 4: Amortize vs. Invest Delta */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 print-flat">
            <div className="text-xs font-semibold text-slate-500 mb-2">
              {t.kpiAmortizeInvestTitle}
            </div>
            <div
              className={`font-mono-num text-2xl font-bold ${
                investComparison.favoredPath === 'amortize'
                  ? 'text-[#059669]'
                  : investComparison.favoredPath === 'invest'
                    ? 'text-[#D97706]'
                    : 'text-slate-800'
              }`}
            >
              {investComparison.activeNetWealthDelta >= 0 ? '+' : ''}
              {formatMoney(investComparison.activeNetWealthDelta)}
            </div>
            <div className="mt-2 flex items-center justify-between text-xs border-t border-slate-100 pt-2">
              <span
                className={`font-semibold ${
                  investComparison.favoredPath === 'amortize'
                    ? 'text-[#059669]'
                    : investComparison.favoredPath === 'invest'
                      ? 'text-[#D97706]'
                      : 'text-slate-600'
                }`}
              >
                {investComparison.favoredPath === 'amortize'
                  ? t.kpiFavorsAmortize
                  : investComparison.favoredPath === 'invest'
                    ? t.kpiFavorsInvest
                    : t.kpiNeutral}
              </span>
              <span className="font-mono-num text-slate-500">
                {input.annualRatePct}% vs {input.alternativeReturnPct}%
              </span>
            </div>
          </div>
        </section>

        {/* Main Split Workspace: Controls (Left) + Comparison & Charts (Right) */}
        <div id="simulator" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Panel: Simulator Controls */}
          <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5 no-print">
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <h2 className="text-base font-bold text-slate-900 tracking-tight">
                {t.inputsHeading}
              </h2>
              <div className="flex items-center gap-2">
                <label htmlFor="currency-select" className="text-xs font-medium text-slate-500">
                  {t.currencyLabel}
                </label>
                <select
                  id="currency-select"
                  value={input.currency}
                  onChange={(e) => setInput((prev) => ({ ...prev, currency: e.target.value }))}
                  className="px-2.5 py-1.5 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-lg text-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
                >
                  {CURRENCY_OPTIONS.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Focus Mode Toggle */}
            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-2">
                {t.focusModeLabel}
              </span>
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => handleModeSelect('shorten_term')}
                  className={`py-2 px-3 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    input.mode === 'shorten_term'
                      ? 'bg-[#059669] text-white shadow-xs'
                      : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  {t.shortenTermBtn}
                </button>
                <button
                  type="button"
                  onClick={() => handleModeSelect('lower_payment')}
                  className={`py-2 px-3 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    input.mode === 'lower_payment'
                      ? 'bg-[#1E40AF] text-white shadow-xs'
                      : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  {t.lowerPaymentBtn}
                </button>
              </div>
            </div>

            {/* Principal */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="principal-input" className="text-xs font-semibold text-slate-700">
                  {t.principalLabel}
                </label>
                <span className="font-mono-num text-xs font-semibold text-slate-900">
                  {formatMoney(input.principal)}
                </span>
              </div>
              <input
                id="principal-input"
                type="number"
                min={100}
                max={100000000}
                step={1000}
                value={input.principal}
                onChange={(e) =>
                  setInput((prev) => ({
                    ...prev,
                    principal: Math.max(100, Number(e.target.value) || 0),
                  }))
                }
                className="w-full px-3 py-2 text-sm font-mono-num bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
              />
              <input
                type="range"
                aria-label={t.principalLabel}
                min={5000}
                max={600000}
                step={5000}
                value={Math.min(600000, input.principal)}
                onChange={(e) =>
                  setInput((prev) => ({ ...prev, principal: Number(e.target.value) }))
                }
                className="w-full mt-2 amortiza-range cursor-pointer"
              />
            </div>

            {/* Remaining Term */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="term-input" className="text-xs font-semibold text-slate-700">
                  {t.remainingTermLabel}
                </label>
                <div className="inline-flex items-center p-0.5 bg-slate-100 rounded-md text-xs">
                  <button
                    type="button"
                    onClick={() => setTermUnit('years')}
                    className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                      termUnit === 'years' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    {t.yearsUnit}
                  </button>
                  <button
                    type="button"
                    onClick={() => setTermUnit('months')}
                    className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                      termUnit === 'months' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    {t.monthsUnit}
                  </button>
                </div>
              </div>
              <input
                id="term-input"
                type="number"
                min={1}
                max={termUnit === 'years' ? 50 : 600}
                step={termUnit === 'years' ? 1 : 1}
                value={termDisplayValue}
                onChange={(e) => {
                  const val = Number(e.target.value) || 1;
                  const months =
                    termUnit === 'years' ? Math.round(val * 12) : Math.round(val);
                  setInput((prev) => ({
                    ...prev,
                    remainingMonths: Math.max(1, Math.min(600, months)),
                  }));
                }}
                className="w-full px-3 py-2 text-sm font-mono-num bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
              />
              <input
                type="range"
                aria-label={t.remainingTermLabel}
                min={12}
                max={420}
                step={12}
                value={Math.min(420, input.remainingMonths)}
                onChange={(e) =>
                  setInput((prev) => ({ ...prev, remainingMonths: Number(e.target.value) }))
                }
                className="w-full mt-2 amortiza-range cursor-pointer"
              />
            </div>

            {/* Interest Rate & Fee */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="rate-input"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  {t.annualRateLabel}
                </label>
                <input
                  id="rate-input"
                  type="number"
                  min={0}
                  max={50}
                  step={0.05}
                  value={input.annualRatePct}
                  onChange={(e) =>
                    setInput((prev) => ({
                      ...prev,
                      annualRatePct: Math.max(0, Math.min(50, Number(e.target.value) || 0)),
                    }))
                  }
                  className="w-full px-3 py-2 text-sm font-mono-num bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                />
              </div>

              <div>
                <label
                  htmlFor="fee-input"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  {t.earlyFeeLabel}
                </label>
                <input
                  id="fee-input"
                  type="number"
                  min={0}
                  max={10}
                  step={0.05}
                  value={input.earlyPayoffFeePct}
                  onChange={(e) =>
                    setInput((prev) => ({
                      ...prev,
                      earlyPayoffFeePct: Math.max(0, Math.min(10, Number(e.target.value) || 0)),
                    }))
                  }
                  className="w-full px-3 py-2 text-sm font-mono-num bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                />
              </div>
            </div>

            {/* Monthly Extra Payment & Alternative Return */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="monthly-extra-input"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  {t.monthlyExtraLabel}
                </label>
                <input
                  id="monthly-extra-input"
                  type="number"
                  min={0}
                  step={25}
                  value={input.monthlyExtraPayment}
                  onChange={(e) =>
                    setInput((prev) => ({
                      ...prev,
                      monthlyExtraPayment: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="w-full px-3 py-2 text-sm font-mono-num bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                />
              </div>

              <div>
                <label
                  htmlFor="alt-return-input"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  {t.altReturnLabel}
                </label>
                <input
                  id="alt-return-input"
                  type="number"
                  min={0}
                  max={50}
                  step={0.1}
                  value={input.alternativeReturnPct}
                  onChange={(e) =>
                    setInput((prev) => ({
                      ...prev,
                      alternativeReturnPct: Math.max(0, Math.min(50, Number(e.target.value) || 0)),
                    }))
                  }
                  className="w-full px-3 py-2 text-sm font-mono-num bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                />
              </div>
            </div>

            {/* Extraordinary Lump Sums */}
            <div className="pt-2 border-t border-slate-200">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-semibold text-slate-700">{t.lumpSumsHeading}</span>
                <button
                  type="button"
                  onClick={addLumpSum}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-[#1E40AF] bg-blue-50 hover:bg-blue-100 rounded-md transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t.addLumpSumBtn}</span>
                </button>
              </div>

              {input.lumpSums.length > 0 && (
                <div className="space-y-2">
                  {input.lumpSums.map((ls) => (
                    <div key={ls.id} className="grid grid-cols-12 gap-2 items-center">
                      <div className="col-span-4">
                        <label className="block text-[11px] text-slate-500 mb-0.5">
                          {t.lumpMonthLabel}
                        </label>
                        <input
                          type="number"
                          min={1}
                          max={input.remainingMonths}
                          value={ls.month}
                          onChange={(e) => updateLumpSum(ls.id, 'month', Number(e.target.value))}
                          className="w-full px-2.5 py-1.5 text-xs font-mono-num bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                        />
                      </div>
                      <div className="col-span-6">
                        <label className="block text-[11px] text-slate-500 mb-0.5">
                          {t.lumpAmountLabel}
                        </label>
                        <input
                          type="number"
                          min={0}
                          step={500}
                          value={ls.amount}
                          onChange={(e) => updateLumpSum(ls.id, 'amount', Number(e.target.value))}
                          className="w-full px-2.5 py-1.5 text-xs font-mono-num bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                        />
                      </div>
                      <div className="col-span-2 flex justify-end pt-4">
                        <button
                          type="button"
                          aria-label={t.removeLumpAria}
                          onClick={() => removeLumpSum(ls.id)}
                          className="p-2 text-slate-400 hover:text-rose-600 rounded-md transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Scenario Notes */}
            <div className="pt-2 border-t border-slate-200">
              <label htmlFor="notes-input" className="block text-xs font-semibold text-slate-700 mb-1">
                {t.notesLabel}
              </label>
              <textarea
                id="notes-input"
                rows={2}
                value={input.notes}
                maxLength={500}
                placeholder={t.notesPlaceholder}
                onChange={(e) => setInput((prev) => ({ ...prev, notes: e.target.value }))}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
              />
              <p className="text-[11px] text-slate-500 mt-1">{t.notesPrivacyHint}</p>
            </div>

            {/* Action Bar: Share, JSON Export/Import, Reset */}
            <div className="pt-3 border-t border-slate-200 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCopyShareLink}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  copiedLink
                    ? 'bg-emerald-50 border-[#059669] text-[#059669]'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedLink ? t.copiedLinkBtn : t.copyLinkBtn}</span>
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>{t.shareWhatsAppBtn}</span>
              </a>

              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{t.exportJsonBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{t.importJsonBtn}</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportJson}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => setInput(DEFAULT_INPUT)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.resetBtn}</span>
              </button>

              {importError && (
                <p className="w-full text-xs font-medium text-rose-600 mt-1">{t.importErrorMsg}</p>
              )}
            </div>
          </section>

          {/* Right Panel: Side-by-Side Comparison, SVG Chart, Invest Check & Schematic */}
          <div className="lg:col-span-7 space-y-6">
            {/* Side-by-Side Strategy Comparison Matrix */}
            <section
              id="comparison"
              className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 print-flat print-break-avoid"
            >
              <h2 className="text-base font-bold text-slate-900 tracking-tight mb-4">
                {t.sideBySideHeading}
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-2.5 pe-3 text-start font-semibold">{t.metricCol}</th>
                      <th className="py-2.5 px-3 text-end font-semibold">{t.baseCol}</th>
                      <th className="py-2.5 px-3 text-end font-semibold text-[#1E40AF]">
                        {t.lowerCol}
                      </th>
                      <th className="py-2.5 ps-3 text-end font-semibold text-[#059669]">
                        {t.shorterCol}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr className="hover:bg-slate-50/70">
                      <td className="py-2.5 pe-3 text-slate-700 font-medium">
                        {t.rowInitialPayment}
                      </td>
                      <td className="py-2.5 px-3 text-end font-mono-num text-slate-700">
                        {formatMoneyExact(output.base.initialMonthlyPayment)}
                      </td>
                      <td className="py-2.5 px-3 text-end font-mono-num text-slate-700">
                        {formatMoneyExact(output.lowerPayment.initialMonthlyPayment)}
                      </td>
                      <td className="py-2.5 ps-3 text-end font-mono-num text-slate-700">
                        {formatMoneyExact(output.shorterTerm.initialMonthlyPayment)}
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50/70">
                      <td className="py-2.5 pe-3 text-slate-700 font-medium">
                        {t.rowRecalcPayment}
                      </td>
                      <td className="py-2.5 px-3 text-end font-mono-num text-slate-700">
                        {formatMoneyExact(output.base.endingMonthlyPayment)}
                      </td>
                      <td className="py-2.5 px-3 text-end font-mono-num font-semibold text-[#1E40AF]">
                        {formatMoneyExact(output.lowerPayment.recalculatedMonthlyPayment)}
                      </td>
                      <td className="py-2.5 ps-3 text-end font-mono-num text-slate-700">
                        {formatMoneyExact(output.shorterTerm.endingMonthlyPayment)}
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50/70">
                      <td className="py-2.5 pe-3 text-slate-700 font-medium">{t.rowDuration}</td>
                      <td className="py-2.5 px-3 text-end font-mono-num text-slate-700">
                        {formatDuration(output.base.monthsToPayoff)} ({output.base.monthsToPayoff}
                        {t.monthsShort})
                      </td>
                      <td className="py-2.5 px-3 text-end font-mono-num text-slate-700">
                        {formatDuration(output.lowerPayment.monthsToPayoff)} (
                        {output.lowerPayment.monthsToPayoff}
                        {t.monthsShort})
                      </td>
                      <td className="py-2.5 ps-3 text-end font-mono-num font-semibold text-[#059669]">
                        {formatDuration(output.shorterTerm.monthsToPayoff)} (
                        {output.shorterTerm.monthsToPayoff}
                        {t.monthsShort})
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50/70">
                      <td className="py-2.5 pe-3 text-slate-700 font-medium">{t.rowTimeSaved}</td>
                      <td className="py-2.5 px-3 text-end font-mono-num text-slate-400">—</td>
                      <td className="py-2.5 px-3 text-end font-mono-num text-slate-700">
                        {formatDuration(output.lowerPayment.monthsSaved)}
                      </td>
                      <td className="py-2.5 ps-3 text-end font-mono-num font-semibold text-[#059669]">
                        {formatDuration(output.shorterTerm.monthsSaved)}
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50/70">
                      <td className="py-2.5 pe-3 text-slate-700 font-medium">
                        {t.rowTotalInterest}
                      </td>
                      <td className="py-2.5 px-3 text-end font-mono-num text-slate-700">
                        {formatMoney(output.base.totalInterest)}
                      </td>
                      <td className="py-2.5 px-3 text-end font-mono-num text-[#1E40AF]">
                        {formatMoney(output.lowerPayment.totalInterest)}
                      </td>
                      <td className="py-2.5 ps-3 text-end font-mono-num font-semibold text-[#059669]">
                        {formatMoney(output.shorterTerm.totalInterest)}
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50/70">
                      <td className="py-2.5 pe-3 text-slate-700 font-medium">
                        {t.rowPrepaymentFees}
                      </td>
                      <td className="py-2.5 px-3 text-end font-mono-num text-slate-400">
                        {formatMoney(0)}
                      </td>
                      <td className="py-2.5 px-3 text-end font-mono-num text-amber-700">
                        {formatMoney(output.lowerPayment.totalFees)}
                      </td>
                      <td className="py-2.5 ps-3 text-end font-mono-num text-amber-700">
                        {formatMoney(output.shorterTerm.totalFees)}
                      </td>
                    </tr>
                    <tr className="bg-slate-50/80 font-semibold">
                      <td className="py-3 pe-3 text-slate-900">{t.rowNetInterestSaved}</td>
                      <td className="py-3 px-3 text-end font-mono-num text-slate-400">
                        {formatMoney(0)}
                      </td>
                      <td className="py-3 px-3 text-end font-mono-num text-[#1E40AF]">
                        {formatMoney(output.lowerPayment.netInterestSaved)}
                      </td>
                      <td className="py-3 ps-3 text-end font-mono-num text-[#059669]">
                        {formatMoney(output.shorterTerm.netInterestSaved)}
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50/70">
                      <td className="py-2.5 pe-3 text-slate-700 font-medium">{t.rowTotalOutflow}</td>
                      <td className="py-2.5 px-3 text-end font-mono-num text-slate-700">
                        {formatMoney(output.base.totalPaid)}
                      </td>
                      <td className="py-2.5 px-3 text-end font-mono-num text-slate-700">
                        {formatMoney(output.lowerPayment.totalPaid)}
                      </td>
                      <td className="py-2.5 ps-3 text-end font-mono-num text-slate-700">
                        {formatMoney(output.shorterTerm.totalPaid)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Interactive SVG Trajectory Chart */}
            <AmortizaChart
              points={output.chartPoints}
              heading={t.chartHeading}
              balanceTabLabel={t.chartBalanceTab}
              interestTabLabel={t.chartInterestTab}
              baseLabel={t.baseCol}
              lowerLabel={t.lowerCol}
              shorterLabel={t.shorterCol}
              yearLabel={t.chartYearLabel}
              formatMoney={formatMoney}
            />

            {/* Amortize vs. Save / Invest Check */}
            <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 print-flat print-break-avoid">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                <h2 className="text-base font-bold text-slate-900 tracking-tight">
                  {t.investPanelHeading}
                </h2>
                <span
                  className={`text-xs font-semibold ${
                    investComparison.favoredPath === 'amortize'
                      ? 'text-[#059669]'
                      : investComparison.favoredPath === 'invest'
                        ? 'text-[#D97706]'
                        : 'text-slate-600'
                  }`}
                >
                  {investComparison.favoredPath === 'amortize'
                    ? t.kpiFavorsAmortize
                    : investComparison.favoredPath === 'invest'
                      ? t.kpiFavorsInvest
                      : t.kpiNeutral}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
                  <div className="text-xs text-slate-500 font-medium">
                    {t.investLoanRateLabel} vs. {t.investExpectedNetLabel}
                  </div>
                  <div className="mt-1 font-mono-num text-base font-bold text-slate-900">
                    {input.annualRatePct.toFixed(2)}% vs. {input.alternativeReturnPct.toFixed(2)}%
                  </div>
                </div>

                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
                  <div className="text-xs text-slate-500 font-medium">
                    {t.investInterestSavedNetLabel}
                  </div>
                  <div className="mt-1 font-mono-num text-base font-bold text-[#059669]">
                    {formatMoney(investComparison.activeInterestSavedNet)}
                  </div>
                </div>

                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
                  <div className="text-xs text-slate-500 font-medium">
                    {t.investPortfolioEarningsLabel}
                  </div>
                  <div className="mt-1 font-mono-num text-base font-bold text-[#D97706]">
                    {formatMoney(investComparison.investNetEarnings)}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-3 border-t border-slate-200 text-xs sm:text-sm">
                <span className="text-slate-600">
                  {investComparison.favoredPath === 'amortize'
                    ? t.investSummaryAmortize
                    : investComparison.favoredPath === 'invest'
                      ? t.investSummaryInvest
                      : t.investSummaryNeutral}
                </span>
                <span className="font-mono-num font-bold text-slate-900 whitespace-nowrap">
                  {t.investDeltaAtMaturityLabel}:{' '}
                  {investComparison.activeNetWealthDelta >= 0 ? '+' : ''}
                  {formatMoney(investComparison.activeNetWealthDelta)}
                </span>
              </div>
            </section>

            {/* Static Mechanism Schematic SVG */}
            <AmortizaCueSvg
              heading={t.svgHeading}
              extraPaymentLabel={t.svgExtraPayment}
              lowerBranchTitle={t.svgLowerBranchTitle}
              lowerBranchDesc={t.svgLowerBranchDesc}
              shorterBranchTitle={t.svgShorterBranchTitle}
              shorterBranchDesc={t.svgShorterBranchDesc}
              resultCashflow={t.svgResultCashflow}
              resultMaxSavings={t.svgResultMaxSavings}
            />
          </div>
        </div>

        {/* Year-by-Year Amortization Schedule */}
        <section
          id="schedule"
          className="mt-8 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 print-flat"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              {t.scheduleHeading}
            </h2>

            <div className="flex flex-wrap items-center gap-3 no-print">
              <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setScheduleTab('shorten_term')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    scheduleTab === 'shorten_term'
                      ? 'bg-white text-[#059669] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.shorterCol}
                </button>
                <button
                  type="button"
                  onClick={() => setScheduleTab('lower_payment')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    scheduleTab === 'lower_payment'
                      ? 'bg-white text-[#1E40AF] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.lowerCol}
                </button>
                <button
                  type="button"
                  onClick={() => setScheduleTab('base')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    scheduleTab === 'base'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.baseCol}
                </button>
              </div>

              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#059669] hover:bg-emerald-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>{t.exportCsvBtn}</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 bg-slate-50/70">
                  <th className="py-2.5 px-3 text-start font-semibold">{t.colYear}</th>
                  <th className="py-2.5 px-3 text-end font-semibold">{t.colOpening}</th>
                  <th className="py-2.5 px-3 text-end font-semibold">{t.colScheduledPrincipal}</th>
                  <th className="py-2.5 px-3 text-end font-semibold">{t.colExtraPrepayment}</th>
                  <th className="py-2.5 px-3 text-end font-semibold">{t.colFees}</th>
                  <th className="py-2.5 px-3 text-end font-semibold">{t.colInterest}</th>
                  <th className="py-2.5 px-3 text-end font-semibold">{t.colClosing}</th>
                  <th className="py-2.5 px-3 text-end font-semibold">{t.colCumulativeSaved}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {activeSchedule.yearlyRows.map((row) => (
                  <tr key={row.year} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-2.5 px-3 font-mono-num font-semibold text-slate-900">
                      {row.year}
                    </td>
                    <td className="py-2.5 px-3 text-end font-mono-num text-slate-700">
                      {formatMoney(row.openingBalance)}
                    </td>
                    <td className="py-2.5 px-3 text-end font-mono-num text-slate-700">
                      {formatMoney(row.scheduledPrincipal)}
                    </td>
                    <td className="py-2.5 px-3 text-end font-mono-num font-medium text-[#1E40AF]">
                      {formatMoney(row.extraPrincipal)}
                    </td>
                    <td className="py-2.5 px-3 text-end font-mono-num text-amber-700">
                      {formatMoney(row.fees)}
                    </td>
                    <td className="py-2.5 px-3 text-end font-mono-num text-slate-700">
                      {formatMoney(row.interest)}
                    </td>
                    <td className="py-2.5 px-3 text-end font-mono-num font-semibold text-slate-900">
                      {formatMoney(row.closingBalance)}
                    </td>
                    <td className="py-2.5 px-3 text-end font-mono-num font-semibold text-[#059669]">
                      {formatMoney(row.cumulativeInterestSavedVsBase)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Editorial SEO Guide, Collapsible FAQ & Disclaimer */}
        <EditorialGuide
          guideHeading={t.guideHeading}
          editorialSections={t.editorialSections}
          faqHeading={t.faqHeading}
          faqs={t.faqs}
          disclaimerText={t.disclaimerText}
        />

        {/* Related Tools & Catalog Strip (Visible in initial DOM) */}
        <RelatedTools
          lang={lang}
          onJumpAnchor={(anchor) => handleNavigatePage(null, anchor)}
        />
          </>
        )}
      </main>

      {/* Clean Footer with 1-Click Legal & Trust Navigation */}
      <footer className="border-t border-slate-200 bg-white mt-12 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-4 text-xs text-slate-500">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-slate-800">AmortizaCue</span>
              <span aria-hidden="true">·</span>
              <span>{t.footerPrivacy}</span>
              <span aria-hidden="true">·</span>
              <a
                href={MAIN_SITE_URL}
                className="hover:text-[#1E40AF] underline underline-offset-2"
              >
                bastelar.com
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={CANONICAL_URL}
                className="hover:text-[#1E40AF] underline underline-offset-2"
              >
                bastelar.com/g/amortizacue/
              </a>
            </div>

            <nav aria-label="Simulator sections" className="flex flex-wrap items-center gap-4">
              <a
                href="#simulator"
                onClick={(e) => {
                  if (activePage) {
                    e.preventDefault();
                    handleNavigatePage(null, 'simulator');
                  }
                }}
                className="hover:text-slate-900 transition-colors"
              >
                {t.navCalculator}
              </a>
              <a
                href="#comparison"
                onClick={(e) => {
                  if (activePage) {
                    e.preventDefault();
                    handleNavigatePage(null, 'comparison');
                  }
                }}
                className="hover:text-slate-900 transition-colors"
              >
                {t.navComparison}
              </a>
              <a
                href="#schedule"
                onClick={(e) => {
                  if (activePage) {
                    e.preventDefault();
                    handleNavigatePage(null, 'schedule');
                  }
                }}
                className="hover:text-slate-900 transition-colors"
              >
                {t.navSchedule}
              </a>
              <a
                href="#guide"
                onClick={(e) => {
                  if (activePage) {
                    e.preventDefault();
                    handleNavigatePage(null, 'guide');
                  }
                }}
                className="hover:text-slate-900 transition-colors"
              >
                {t.navGuide}
              </a>
            </nav>
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Legal and trust pages" className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href={MAIN_SITE_URL}
                className="hover:text-[#1E40AF] underline underline-offset-2 transition-colors font-medium text-slate-700"
              >
                bastelar.com
              </a>
              <a
                href={PRIVACY_URL}
                className="hover:text-[#1E40AF] underline underline-offset-2 transition-colors"
              >
                {lt.navPrivacy}
              </a>
              {(
                [
                  ['about', lt.navAbout],
                  ['cookies', lt.navCookies],
                  ['legal', lt.navLegal],
                  ['contact', lt.navContact],
                ] as const
              ).map(([id, label]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigatePage(id);
                  }}
                  className={`hover:text-[#1E40AF] underline underline-offset-2 transition-colors ${
                    activePage === id ? 'font-semibold text-[#1E40AF]' : ''
                  }`}
                >
                  {label}
                </a>
              ))}
            </nav>

            <a
              href="mailto:contacto@bastelar.com"
              className="hover:text-[#1E40AF] underline underline-offset-2"
            >
              contacto@bastelar.com
            </a>
          </div>
        </div>
      </footer>

      <CookieConsentBanner
        lang={lang}
        visible={showConsentBanner}
        onSelectConsent={handleSelectConsent}
        onOpenLegalPage={(p) => handleNavigatePage(p)}
      />
    </div>
  );
}
