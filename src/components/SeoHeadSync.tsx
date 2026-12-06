import { useEffect } from 'react';
import {
  CANONICAL_ORIGIN,
  SUPPORTED_LANGUAGES,
  getCanonicalUrlForLang,
  type SupportedLang,
} from '../constants/seo';
import { TRANSLATIONS } from '../i18n/translations';

interface SeoHeadSyncProps {
  lang: SupportedLang;
}

export function SeoHeadSync({ lang }: SeoHeadSyncProps) {
  useEffect(() => {
    const t = TRANSLATIONS[lang];
    const langMeta = SUPPORTED_LANGUAGES.find((l) => l.code === lang) ?? SUPPORTED_LANGUAGES[0];
    const canonicalUrl = getCanonicalUrlForLang(lang);

    document.documentElement.lang = lang;
    document.documentElement.dir = langMeta.dir;
    document.title = t.seoTitle;

    const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', 'name', 'description', t.seoDescription);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMeta('meta[property="og:title"]', 'property', 'og:title', t.seoTitle);
    setMeta('meta[property="og:description"]', 'property', 'og:description', t.seoDescription);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', t.seoTitle);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', t.seoDescription);

    let canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.rel = 'canonical';
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.href = canonicalUrl;

    // Ensure alternate hreflangs always point strictly to CANONICAL_ORIGIN
    const ensureAlternate = (hreflang: string, href: string) => {
      let link = document.querySelector<HTMLLinkElement>(
        `link[rel="alternate"][hreflang="${hreflang}"]`,
      );
      if (!link) {
        link = document.createElement('link');
        link.rel = 'alternate';
        link.hreflang = hreflang;
        document.head.appendChild(link);
      }
      link.href = href;
    };

    ensureAlternate('x-default', `${CANONICAL_ORIGIN}/`);
    for (const item of SUPPORTED_LANGUAGES) {
      ensureAlternate(item.code, getCanonicalUrlForLang(item.code));
    }

    // Dynamic JSON-LD (WebApplication + HowTo + FAQPage)
    const ldGraph = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebApplication',
          name: 'AmortizaCue',
          url: canonicalUrl,
          inLanguage: lang,
          applicationCategory: 'FinanceApplication',
          operatingSystem: 'All',
          browserRequirements: 'Requires JavaScript',
          description: t.seoDescription,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'EUR',
          },
        },
        {
          '@type': 'HowTo',
          name: t.heroTitle,
          description: t.heroSubtitle,
          inLanguage: lang,
          step: [
            {
              '@type': 'HowToStep',
              position: 1,
              name: t.inputsHeading,
              text: t.principalLabel + ', ' + t.remainingTermLabel + ', ' + t.annualRateLabel,
            },
            {
              '@type': 'HowToStep',
              position: 2,
              name: t.lumpSumsHeading,
              text: t.monthlyExtraLabel + ' / ' + t.lumpSumsHeading,
            },
            {
              '@type': 'HowToStep',
              position: 3,
              name: t.sideBySideHeading,
              text: t.investPanelHeading + ' & ' + t.scheduleHeading,
            },
          ],
        },
        {
          '@type': 'FAQPage',
          inLanguage: lang,
          mainEntity: t.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    };

    let ldScript = document.getElementById('amortizacue-jsonld') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'amortizacue-jsonld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(ldGraph);
  }, [lang]);

  return null;
}
