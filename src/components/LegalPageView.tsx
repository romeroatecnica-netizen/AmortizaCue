import { useState, type ReactNode } from 'react';
import { ArrowLeft, Check, Copy, Mail, Send, ShieldCheck } from 'lucide-react';
import { PRIVACY_URL, type SupportedLang } from '../constants/seo';
import { LEGAL_TRANSLATIONS, type LegalPageId } from '../i18n/legalTranslations';

interface LegalPageViewProps {
  lang: SupportedLang;
  pageId: LegalPageId;
  onNavigatePage: (page: LegalPageId | null) => void;
  onClearLocalData?: () => void;
}

const CONTACT_EMAIL = 'contacto@bastelar.com';

function renderParagraphWithLinks(text: string): ReactNode {
  const tokenRegex =
    /(https:\/\/(?:bastelar\.com\/g\/amortizacue\/?|bastelar\.com\/privacy\/?|bastelar\.com\/?)|contacto@bastelar\.com)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, index) => {
    if (part === CONTACT_EMAIL) {
      return (
        <a
          key={index}
          href={`mailto:${CONTACT_EMAIL}`}
          className="text-[#1E40AF] font-medium underline underline-offset-2 hover:text-blue-900"
        >
          {part}
        </a>
      );
    }
    if (part.startsWith('https://')) {
      return (
        <a
          key={index}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#1E40AF] font-medium underline underline-offset-2 hover:text-blue-900 break-all"
        >
          {part}
        </a>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

export function LegalPageView({
  lang,
  pageId,
  onNavigatePage,
  onClearLocalData,
}: LegalPageViewProps) {
  const lt = LEGAL_TRANSLATIONS[lang];
  const page = lt.pages[pageId];

  const [name, setName] = useState('');
  const [replyEmail, setReplyEmail] = useState('');
  const [topic, setTopic] = useState<'support' | 'suggestion' | 'privacy' | 'legal'>('support');
  const [message, setMessage] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'sent' | 'error'>('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [clearedData, setClearedData] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      // Clipboard fallback ignored
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleClearData = () => {
    if (onClearLocalData) {
      onClearLocalData();
      setClearedData(true);
      setTimeout(() => setClearedData(false), 2500);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = replyEmail.trim();
    const trimmedMsg = message.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@') || trimmedMsg.length < 4) {
      setFormStatus('error');
      return;
    }

    const topicLabel = lt.contactTopics[topic];
    const subject = `[AmortizaCue] ${topicLabel}`;
    const bodyLines = [
      `${lt.contactNameLabel}: ${name.trim() || '-'}`,
      `${lt.contactEmailLabel}: ${trimmedEmail}`,
      `${lt.contactTopicLabel}: ${topicLabel}`,
      '',
      trimmedMsg,
    ].join('\n');

    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(bodyLines)}`;

    setFormStatus('sent');
    window.location.href = mailtoUrl;
  };

  const pageLinks: { id: LegalPageId; label: string; externalHref?: string }[] = [
    { id: 'about', label: lt.navAbout },
    { id: 'privacy', label: lt.navPrivacy, externalHref: PRIVACY_URL },
    { id: 'cookies', label: lt.navCookies },
    { id: 'legal', label: lt.navLegal },
    { id: 'contact', label: lt.navContact },
  ];

  return (
    <div className="max-w-4xl mx-auto py-4 sm:py-6 space-y-6">
      {/* Top Breadcrumb / Back & Subpage Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigatePage(null)}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#1E40AF] bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{lt.backToSimulator}</span>
        </button>

        <nav aria-label="Legal sections" className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {pageLinks.map((item) =>
            item.externalHref ? (
              <a
                key={item.id}
                href={item.externalHref}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  pageId === item.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </a>
            ) : (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePage(item.id);
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  pageId === item.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </a>
            ),
          )}
        </nav>
      </div>

      {/* Main Trust / Legal Article */}
      <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <header className="border-b border-slate-200 pb-5">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight text-balance">
            {page.title}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600">{page.subtitle}</p>
        </header>

        <div className="space-y-6">
          {page.sections.map((section, idx) => (
            <section key={idx} className="space-y-2.5">
              <h2 className="text-lg font-bold text-slate-900">{section.heading}</h2>
              {section.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {renderParagraphWithLinks(p)}
                </p>
              ))}
            </section>
          ))}
        </div>

        {/* Clean Local Storage Notice & Optional Reset on Privacy & Cookies Pages */}
        {(pageId === 'cookies' || pageId === 'privacy') && (
          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0" />
              <span>{lt.localPrivacyBadge}</span>
            </div>
            {onClearLocalData && (
              <button
                type="button"
                onClick={handleClearData}
                className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                {clearedData ? lt.localDataClearedMsg : lt.clearLocalDataBtn}
              </button>
            )}
          </div>
        )}

        {/* Interactive Contact Form & Mailto Block */}
        {pageId === 'contact' && (
          <div className="pt-6 border-t border-slate-200 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#1E40AF]" />
                <div className="text-sm">
                  <span className="text-slate-500 me-2">{lt.contactDirectLabel}:</span>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="font-semibold text-[#1E40AF] hover:underline"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white border border-slate-200 hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-[#059669]" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-slate-600" />
                )}
                <span>{copiedEmail ? lt.contactEmailCopied : lt.contactCopyEmailBtn}</span>
              </button>
            </div>

            <form onSubmit={handleContactSubmit} className="space-y-4">
              <h2 className="text-base font-bold text-slate-900">{lt.contactFormHeading}</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    {lt.contactNameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    maxLength={80}
                    value={name}
                    placeholder={lt.contactNamePlaceholder}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    {lt.contactEmailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={120}
                    value={replyEmail}
                    placeholder={lt.contactEmailPlaceholder}
                    onChange={(e) => setReplyEmail(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  {lt.contactTopicLabel}
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) =>
                    setTopic(e.target.value as 'support' | 'suggestion' | 'privacy' | 'legal')
                  }
                  className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                >
                  <option value="support">{lt.contactTopics.support}</option>
                  <option value="suggestion">{lt.contactTopics.suggestion}</option>
                  <option value="privacy">{lt.contactTopics.privacy}</option>
                  <option value="legal">{lt.contactTopics.legal}</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  {lt.contactMessageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  maxLength={1500}
                  value={message}
                  placeholder={lt.contactMessagePlaceholder}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#1E40AF] hover:bg-blue-900 rounded-lg transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{lt.contactSendBtn}</span>
                </button>
              </div>

              {formStatus === 'sent' && (
                <p className="text-xs font-medium text-[#059669] bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                  {lt.contactSuccessMsg}
                </p>
              )}
              {formStatus === 'error' && (
                <p className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-3">
                  {lt.contactErrorMsg}
                </p>
              )}
            </form>
          </div>
        )}
      </article>
    </div>
  );
}
