export const CANONICAL_ORIGIN = 'https://bastelar.com/g/amortizacue';
export const CANONICAL_URL = `${CANONICAL_ORIGIN}/`;
export const MAIN_SITE_URL = 'https://bastelar.com/';
export const PRIVACY_URL = 'https://bastelar.com/privacy/';

export type SupportedLang =
  | 'en'
  | 'es'
  | 'fr'
  | 'de'
  | 'pt'
  | 'ar'
  | 'hi'
  | 'ru'
  | 'zh'
  | 'ja';

export interface LanguageOption {
  code: SupportedLang;
  label: string;
  intlLocale: string;
  dir: 'ltr' | 'rtl';
}

export const SUPPORTED_LANGUAGES: readonly LanguageOption[] = [
  { code: 'en', label: 'English', intlLocale: 'en-US', dir: 'ltr' },
  { code: 'es', label: 'Español', intlLocale: 'es-ES', dir: 'ltr' },
  { code: 'fr', label: 'Français', intlLocale: 'fr-FR', dir: 'ltr' },
  { code: 'de', label: 'Deutsch', intlLocale: 'de-DE', dir: 'ltr' },
  { code: 'pt', label: 'Português', intlLocale: 'pt-PT', dir: 'ltr' },
  { code: 'ar', label: 'العربية', intlLocale: 'ar-SA', dir: 'rtl' },
  { code: 'hi', label: 'हिन्दी', intlLocale: 'hi-IN', dir: 'ltr' },
  { code: 'ru', label: 'Русский', intlLocale: 'ru-RU', dir: 'ltr' },
  { code: 'zh', label: '中文', intlLocale: 'zh-CN', dir: 'ltr' },
  { code: 'ja', label: '日本語', intlLocale: 'ja-JP', dir: 'ltr' },
] as const;

export const SUPPORTED_LANG_CODES: readonly SupportedLang[] = SUPPORTED_LANGUAGES.map(
  (l) => l.code,
);

export function getCanonicalUrlForLang(_lang?: SupportedLang): string {
  return CANONICAL_URL;
}

export function isSupportedLang(value: string | null | undefined): value is SupportedLang {
  if (!value) return false;
  return (SUPPORTED_LANG_CODES as readonly string[]).includes(value);
}

export interface CurrencyOption {
  code: string;
  symbol: string;
  label: string;
}

export const CURRENCY_OPTIONS: readonly CurrencyOption[] = [
  { code: 'EUR', symbol: '€', label: 'EUR (€)' },
  { code: 'USD', symbol: '$', label: 'USD ($)' },
  { code: 'GBP', symbol: '£', label: 'GBP (£)' },
  { code: 'CHF', symbol: 'CHF', label: 'CHF' },
  { code: 'MXN', symbol: 'MX$', label: 'MXN ($)' },
  { code: 'BRL', symbol: 'R$', label: 'BRL (R$)' },
  { code: 'JPY', symbol: '¥', label: 'JPY (¥)' },
  { code: 'INR', symbol: '₹', label: 'INR (₹)' },
  { code: 'SAR', symbol: 'SAR', label: 'SAR' },
] as const;
