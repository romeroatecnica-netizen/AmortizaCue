import type { SupportedLang } from '../constants/seo';
import { LEGAL_TRANSLATIONS, type LegalPageId } from '../i18n/legalTranslations';

export type ConsentChoice = 'accepted_all' | 'essential_only';

// Currently no active ads, analytics, or third-party tracking scripts are loaded.
export const HAS_NON_TECHNICAL_TRACKING = false;

declare global {
  interface Window {
    googlefc?: unknown;
    __tcfapi?: unknown;
  }
}

export function hasExternalCmp(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean(window.googlefc || window.__tcfapi);
}

interface CookieConsentBannerProps {
  lang: SupportedLang;
  visible: boolean;
  onSelectConsent: (choice: ConsentChoice) => void;
  onOpenLegalPage: (page: LegalPageId) => void;
}

export function CookieConsentBanner({
  lang,
  visible,
  onSelectConsent,
  onOpenLegalPage,
}: CookieConsentBannerProps) {
  if (!visible || !HAS_NON_TECHNICAL_TRACKING || hasExternalCmp()) return null;

  const lt = LEGAL_TRANSLATIONS[lang];

  return (
    <aside
      role="dialog"
      aria-label={lt.cookieBannerTitle}
      className="fixed bottom-3 inset-x-3 sm:inset-x-auto sm:end-4 sm:max-w-lg z-40 bg-white border border-slate-300 rounded-xl p-4 shadow-lg no-print"
    >
      <div className="space-y-2.5">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-xs sm:text-sm font-bold text-slate-900">{lt.cookieBannerTitle}</h2>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">{lt.cookieBannerText}</p>
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <a
            href="#cookies"
            onClick={(e) => {
              e.preventDefault();
              onOpenLegalPage('cookies');
            }}
            className="text-xs font-semibold text-[#1E40AF] underline underline-offset-2 hover:text-blue-900"
          >
            {lt.cookieManageLink}
          </a>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectConsent('essential_only')}
              className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {lt.cookieEssentialOnly}
            </button>
            <button
              type="button"
              onClick={() => onSelectConsent('accepted_all')}
              className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#1E40AF] hover:bg-blue-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {lt.cookieAcceptAll}
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
