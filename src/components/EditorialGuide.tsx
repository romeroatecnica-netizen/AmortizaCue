import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { EditorialSection, FaqItem } from '../i18n/translations';

interface EditorialGuideProps {
  guideHeading: string;
  editorialSections: EditorialSection[];
  faqHeading: string;
  faqs: FaqItem[];
  disclaimerText: string;
}

export function EditorialGuide({
  guideHeading,
  editorialSections,
  faqHeading,
  faqs,
  disclaimerText,
}: EditorialGuideProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="space-y-8 mt-10">
      {/* Editorial SEO Guide */}
      <section
        id="guide"
        className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 print-flat"
      >
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-6">
          {guideHeading}
        </h2>
        <div className="space-y-8">
          {editorialSections.map((section, idx) => (
            <article
              key={idx}
              className={idx > 0 ? 'pt-6 border-t border-slate-200' : undefined}
            >
              <h3 className="text-lg font-bold text-slate-900 mb-3">{section.heading}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {section.subheadings.map((sub, subIdx) => (
                  <div key={subIdx} className="space-y-1.5">
                    <h4 className="text-sm font-semibold text-[#1E40AF]">{sub.title}</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">{sub.body}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Collapsible FAQ */}
      <section
        id="faq"
        className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 print-flat no-print"
      >
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-5">
          {faqHeading}
        </h2>
        <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
          {faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="py-3.5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-start py-1 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] rounded"
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-900 group-hover:text-[#1E40AF] transition-colors">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#1E40AF]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed pe-6">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Transparent Educational Disclaimer */}
      <aside className="bg-slate-100/80 border border-slate-200 rounded-xl p-5 text-xs sm:text-sm text-slate-600 leading-relaxed print-flat">
        {disclaimerText}
      </aside>
    </div>
  );
}
