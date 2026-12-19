import { ArrowUpRight } from 'lucide-react';
import { MAIN_SITE_URL, type SupportedLang } from '../constants/seo';

interface RelatedCopy {
  backToCatalog: string;
  backToCatalogShort: string;
  sectionTitle: string;
  sectionSubtitle: string;
  items: {
    name: string;
    description: string;
    href: string;
    external?: boolean;
  }[];
}

const COPY_BY_LANG: Record<SupportedLang, RelatedCopy> = {
  en: {
    backToCatalog: 'All tools · bastelar.com',
    backToCatalogShort: 'bastelar.com',
    sectionTitle: 'Related tools & catalog',
    sectionSubtitle: 'Explore the Bastelar directory or jump directly to companion planning views.',
    items: [
      {
        name: 'Bastelar Catalog',
        description:
          'Browse free, local-first web guides, comparators, and everyday decision simulators on bastelar.com.',
        href: MAIN_SITE_URL,
        external: true,
      },
      {
        name: 'Payment vs. Term Comparator',
        description:
          'Compare lower monthly installments against shorter loan durations side by side with net interest savings.',
        href: '#comparison',
      },
      {
        name: 'Year-by-Year Schedule & CSV',
        description:
          'Audit annual principal payoff, fees, and cumulative interest saved, ready to export to CSV or print.',
        href: '#schedule',
      },
    ],
  },
  es: {
    backToCatalog: 'Catálogo · bastelar.com',
    backToCatalogShort: 'bastelar.com',
    sectionTitle: 'Herramientas relacionadas y catálogo',
    sectionSubtitle: 'Explora el catálogo principal de Bastelar o accede directamente a los módulos de análisis.',
    items: [
      {
        name: 'Catálogo bastelar.com',
        description:
          'Descubre guías prácticas, comparadores y simuladores gratuitos que funcionan localmente en tu navegador.',
        href: MAIN_SITE_URL,
        external: true,
      },
      {
        name: 'Comparativa Cuota vs. Plazo',
        description:
          'Contrasta lado a lado bajar la cuota mensual frente a reducir el plazo total y el ahorro neto de intereses.',
        href: '#comparison',
      },
      {
        name: 'Tabla año a año y CSV',
        description:
          'Revisa capital amortizado, comisiones e intereses anuales con exportación limpia a CSV e impresión.',
        href: '#schedule',
      },
    ],
  },
  fr: {
    backToCatalog: 'Catalogue · bastelar.com',
    backToCatalogShort: 'bastelar.com',
    sectionTitle: 'Outils associés et catalogue',
    sectionSubtitle: 'Accédez au catalogue Bastelar ou aux vues complémentaires de planification.',
    items: [
      {
        name: 'Catalogue bastelar.com',
        description:
          'Parcourez des guides, comparateurs et simulateurs gratuits exécutés localement dans votre navigateur.',
        href: MAIN_SITE_URL,
        external: true,
      },
      {
        name: 'Comparateur Mensualité vs. Durée',
        description:
          'Comparez côte à côte baisse de mensualité et réduction de durée avec les intérêts nets économisés.',
        href: '#comparison',
      },
      {
        name: 'Tableau annuel et export CSV',
        description:
          'Consultez l’amortissement annuel, les frais et les économies cumulées, prêts à imprimer ou exporter.',
        href: '#schedule',
      },
    ],
  },
  de: {
    backToCatalog: 'Übersicht · bastelar.com',
    backToCatalogShort: 'bastelar.com',
    sectionTitle: 'Ähnliche Tools & Übersicht',
    sectionSubtitle: 'Entdecken Sie den Bastelar-Katalog oder wechseln Sie direkt zu den Vergleichsansichten.',
    items: [
      {
        name: 'bastelar.com Katalog',
        description:
          'Kostenlose, lokale Leitfäden, Vergleicher und Planungssimulatoren direkt im Browser.',
        href: MAIN_SITE_URL,
        external: true,
      },
      {
        name: 'Raten- vs. Laufzeitvergleich',
        description:
          'Vergleichen Sie Ratenreduzierung und Laufzeitverkürzung Seite an Seite inklusive Netto-Zinsersparnis.',
        href: '#comparison',
      },
      {
        name: 'Jahresplan & CSV-Export',
        description:
          'Prüfen Sie Tilgung, Gebühren und kumulierte Ersparnis pro Jahr zum Exportieren oder Drucken.',
        href: '#schedule',
      },
    ],
  },
  pt: {
    backToCatalog: 'Catálogo · bastelar.com',
    backToCatalogShort: 'bastelar.com',
    sectionTitle: 'Ferramentas relacionadas e catálogo',
    sectionSubtitle: 'Explore o diretório Bastelar ou aceda diretamente às secções comparativas.',
    items: [
      {
        name: 'Catálogo bastelar.com',
        description:
          'Guias, comparadores e simuladores gratuitos executados localmente no seu navegador.',
        href: MAIN_SITE_URL,
        external: true,
      },
      {
        name: 'Comparador Prestação vs. Prazo',
        description:
          'Compare lado a lado baixar a prestação ou reduzir o prazo com a poupança líquida de juros.',
        href: '#comparison',
      },
      {
        name: 'Tabela anual e CSV',
        description:
          'Acompanhe amortização, comissões e juros anuais com exportação limpa para CSV.',
        href: '#schedule',
      },
    ],
  },
  ar: {
    backToCatalog: 'الدليل · bastelar.com',
    backToCatalogShort: 'bastelar.com',
    sectionTitle: 'أدوات ذات صلة والدليل الرئيسي',
    sectionSubtitle: 'تصفح دليل bastelar.com أو انتقل مباشرة إلى أقسام المقارنة والتحليل.',
    items: [
      {
        name: 'دليل bastelar.com',
        description:
          'أدلة عملية ومقارنات ومحاكيات مجانية تعمل محلياً داخل متصفحك دون رفع بيانات.',
        href: MAIN_SITE_URL,
        external: true,
      },
      {
        name: 'مقارنة القسط مقابل المدة',
        description:
          'قارن خفض القسط الشهري مقابل تقليص المدة الإجمالية وصافي الفوائد الموفرة.',
        href: '#comparison',
      },
      {
        name: 'الجدول السنوي وتصدير CSV',
        description:
          'راجع السداد السنوي والرسوم والتوفير التراكمي مع إمكانية الطباعة والتصدير.',
        href: '#schedule',
      },
    ],
  },
  hi: {
    backToCatalog: 'कैटलॉग · bastelar.com',
    backToCatalogShort: 'bastelar.com',
    sectionTitle: 'संबंधित उपकरण और कैटलॉग',
    sectionSubtitle: 'bastelar.com निर्देशिका देखें या सीधे तुलनात्मक अनुभागों पर जाएं।',
    items: [
      {
        name: 'bastelar.com कैटलॉग',
        description:
          'ब्राउज़र में स्थानीय रूप से चलने वाली निःशुल्क मार्गदर्शिकाएं, तुलनित्र और सिम्युलेटर।',
        href: MAIN_SITE_URL,
        external: true,
      },
      {
        name: 'EMI बनाम अवधि तुलना',
        description:
          'ब्याज बचत के साथ मासिक किस्त घटाने बनाम अवधि कम करने की सीधी तुलना करें।',
        href: '#comparison',
      },
      {
        name: 'वार्षिक तालिका और CSV',
        description:
          'सालाना मूलधन भुगतान, शुल्क और संचयी बचत देखें व CSV में निर्यात करें।',
        href: '#schedule',
      },
    ],
  },
  ru: {
    backToCatalog: 'Каталог · bastelar.com',
    backToCatalogShort: 'bastelar.com',
    sectionTitle: 'Связанные инструменты и каталог',
    sectionSubtitle: 'Перейдите в каталог bastelar.com или к дополнительным разделам анализа.',
    items: [
      {
        name: 'Каталог bastelar.com',
        description:
          'Бесплатные локальные руководства, сравнительные обзоры и симуляторы прямо в браузере.',
        href: MAIN_SITE_URL,
        external: true,
      },
      {
        name: 'Сравнение платежа и срока',
        description:
          'Сравните снижение ежемесячного платежа и сокращение срока с учётом чистой экономии.',
        href: '#comparison',
      },
      {
        name: 'Годовой график и CSV',
        description:
          'Просматривайте выплаты по годам, комиссии и накопленную экономию с экспортом в CSV.',
        href: '#schedule',
      },
    ],
  },
  zh: {
    backToCatalog: '目录 · bastelar.com',
    backToCatalogShort: 'bastelar.com',
    sectionTitle: '相关工具与目录',
    sectionSubtitle: '浏览 bastelar.com 主目录，或直接跳转至核心对比视图。',
    items: [
      {
        name: 'bastelar.com 目录',
        description: '浏览免费、本地浏览器运行的实用指南、对比工具与决策模拟器。',
        href: MAIN_SITE_URL,
        external: true,
      },
      {
        name: '降低月供 vs. 缩短期限对比',
        description: '并排比较两种提前还贷策略的总利息节省与现金流影响。',
        href: '#comparison',
      },
      {
        name: '逐年还款明细与 CSV 导出',
        description: '查看每年本金冲抵、手续费与累计节省利息，支持导出 CSV 或打印。',
        href: '#schedule',
      },
    ],
  },
  ja: {
    backToCatalog: '一覧 · bastelar.com',
    backToCatalogShort: 'bastelar.com',
    sectionTitle: '関連ツールとカタログ',
    sectionSubtitle: 'bastelar.com のメインカタログ、または分析ビューへ直接移動できます。',
    items: [
      {
        name: 'bastelar.com カタログ',
        description: 'ブラウザ内でローカル完結する無料のガイド、比較ツール、シミュレーター一覧。',
        href: MAIN_SITE_URL,
        external: true,
      },
      {
        name: '返済額軽減 vs. 期間短縮の比較',
        description: '利息節約額と月次負担の違いを並べて確認できます。',
        href: '#comparison',
      },
      {
        name: '年次スケジュール・CSV出力',
        description: '年次の元金返済・手数料・累計節約額を確認し、CSV出力や印刷が可能です。',
        href: '#schedule',
      },
    ],
  },
};

export function getCatalogLinkLabels(lang: SupportedLang) {
  const c = COPY_BY_LANG[lang] ?? COPY_BY_LANG.en;
  return {
    full: c.backToCatalog,
    short: c.backToCatalogShort,
  };
}

interface RelatedToolsProps {
  lang: SupportedLang;
  onJumpAnchor?: (anchor: string) => void;
}

export function RelatedTools({ lang, onJumpAnchor }: RelatedToolsProps) {
  const copy = COPY_BY_LANG[lang] ?? COPY_BY_LANG.en;

  return (
    <section
      id="related-tools"
      aria-labelledby="related-tools-heading"
      className="mt-10 pt-8 border-t border-slate-200 no-print"
    >
      <div className="mb-4">
        <h2
          id="related-tools-heading"
          className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight"
        >
          {copy.sectionTitle}
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-600">{copy.sectionSubtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {copy.items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={(e) => {
              if (!item.external && item.href.startsWith('#') && onJumpAnchor) {
                e.preventDefault();
                onJumpAnchor(item.href.slice(1));
              }
            }}
            className="group flex flex-col justify-between bg-white border border-slate-200 hover:border-[#1E40AF] rounded-xl p-4 sm:p-5 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#1E40AF] transition-colors">
                  {item.name}
                </h3>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#1E40AF] shrink-0 transition-colors" />
              </div>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
