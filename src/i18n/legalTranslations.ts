import type { SupportedLang } from '../constants/seo';

export type LegalPageId = 'about' | 'privacy' | 'cookies' | 'legal' | 'contact';

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export interface LegalPageContent {
  title: string;
  subtitle: string;
  metaDescription: string;
  sections: LegalSection[];
}

export interface LegalTranslationBundle {
  backToSimulator: string;
  navAbout: string;
  navPrivacy: string;
  navCookies: string;
  navLegal: string;
  navContact: string;
  localPrivacyBadge: string;
  clearLocalDataBtn: string;
  localDataClearedMsg: string;
  cookieBannerTitle: string;
  cookieBannerText: string;
  cookieAcceptAll: string;
  cookieEssentialOnly: string;
  cookieManageLink: string;
  contactFormHeading: string;
  contactNameLabel: string;
  contactNamePlaceholder: string;
  contactEmailLabel: string;
  contactEmailPlaceholder: string;
  contactTopicLabel: string;
  contactTopics: {
    support: string;
    suggestion: string;
    privacy: string;
    legal: string;
  };
  contactMessageLabel: string;
  contactMessagePlaceholder: string;
  contactSendBtn: string;
  contactCopyEmailBtn: string;
  contactEmailCopied: string;
  contactDirectLabel: string;
  contactSuccessMsg: string;
  contactErrorMsg: string;
  pages: Record<LegalPageId, LegalPageContent>;
}

const ENGLISH_LEGAL: LegalTranslationBundle = {
  backToSimulator: 'Back to Simulator',
  navAbout: 'About Us',
  navPrivacy: 'Privacy Policy',
  navCookies: 'Local Storage Policy',
  navLegal: 'Legal Notice',
  navContact: 'Contact',
  localPrivacyBadge: '100% Local Processing · No Active Advertising Cookies',
  clearLocalDataBtn: 'Clear Saved Local Scenario',
  localDataClearedMsg: 'Local storage cleared',
  cookieBannerTitle: 'Privacy & Local Storage Notice',
  cookieBannerText:
    'AmortizaCue runs all simulations locally in your browser without uploading financial inputs. Technical browser storage is used solely to remember your scenario and language preference.',
  cookieAcceptAll: 'Understood',
  cookieEssentialOnly: 'Essential Only',
  cookieManageLink: 'Local Storage Policy',
  contactFormHeading: 'Send a Message',
  contactNameLabel: 'Name or Alias',
  contactNamePlaceholder: 'Your name or alias',
  contactEmailLabel: 'Reply Email',
  contactEmailPlaceholder: 'you@example.com',
  contactTopicLabel: 'Topic',
  contactTopics: {
    support: 'Technical Support & Simulation Questions',
    suggestion: 'Feature Suggestion or Translation Feedback',
    privacy: 'GDPR Privacy & Data Rights Request',
    legal: 'Legal Notice or Attribution Inquiry',
  },
  contactMessageLabel: 'Message',
  contactMessagePlaceholder:
    'Describe your question, suggestion, or privacy request (do not include sensitive bank account or IBAN numbers)...',
  contactSendBtn: 'Open Email Draft',
  contactCopyEmailBtn: 'Copy Email',
  contactEmailCopied: 'Copied',
  contactDirectLabel: 'Direct Contact Email',
  contactSuccessMsg:
    'Your email draft has been prepared for contacto@bastelar.com. If your mail app did not open automatically, please write directly to contacto@bastelar.com.',
  contactErrorMsg: 'Please enter a valid email address and a brief message.',
  pages: {
    about: {
      title: 'About AmortizaCue & Bastelar',
      subtitle: 'Transparent, zero-upload financial planning guides and simulators built for everyday clarity.',
      metaDescription:
        'Learn about AmortizaCue and bastelar.com: our educational mission, deterministic client-side engineering, and how our amortization models are verified.',
      sections: [
        {
          heading: 'What Is Bastelar & AmortizaCue?',
          paragraphs: [
            'AmortizaCue (https://bastelar.com/g/amortizacue/) is part of Bastelar (https://bastelar.com/), an independent catalog of free, practical web guides and simulators designed to make everyday financial planning clear and accessible. Instead of hiding simple models behind sign-up walls or opaque spreadsheets, our goal is to help borrowers compare the real long-term cost of loans and mortgages.',
            'Every tool on bastelar.com follows a strict local-first architecture: deterministic computations execute 100% inside your browser using standard mathematical formulas. You never need to create an account, upload bank statements, or transmit personal financial records.',
          ],
        },
        {
          heading: 'Methodological Verification & Educational Scope',
          paragraphs: [
            'Our amortization schedules and side-by-side comparators (Lower Monthly Payment vs. Shorter Term, periodic extra payments, lump-sum reductions, and Amortize vs. Invest checks) follow standard French constant-payment amortization formulas. Results are cross-checked across edge cases such as 0% interest loans, partial payoff years, prepayment penalty fees, and horizon-matched alternative return modeling.',
            'All guides, worked examples, and FAQs are written to explain lending mechanics plainly and accurately. Because contractual day-count conventions (30/360 vs. Actual/365), rounding rules, and tax treatments vary by lender and jurisdiction, this simulator is strictly orientative and educational—it never constitutes binding financial, legal, or tax advice.',
          ],
        },
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      subtitle: '100% client-side execution with no active ads or third-party tracking cookies.',
      metaDescription:
        'Clean Privacy Policy for AmortizaCue (https://bastelar.com/g/amortizacue/): zero server uploads, no advertising cookies, and GDPR contact rights.',
      sections: [
        {
          heading: '1. Local-Only Processing & Zero Uploads',
          paragraphs: [
            'AmortizaCue processes all loan principals, interest rates, extra payment schedules, notes, and exported CSV/JSON files exclusively inside your browser. None of the financial figures you enter are transmitted to external servers or stored in remote databases.',
            'The official domain-wide privacy policy for Bastelar is published at https://bastelar.com/privacy/.',
          ],
        },
        {
          heading: '2. No Active Advertising or Tracking Scripts',
          paragraphs: [
            'In its current phase, AmortizaCue does not load active advertising networks, behavioral tracking scripts, or third-party marketing cookies. Only strictly technical browser storage (localStorage) is used to keep your selected language and simulation parameters on your own device.',
          ],
        },
        {
          heading: '3. Contact & GDPR Rights',
          paragraphs: [
            'If you contact us via contacto@bastelar.com, your email address and message are used solely to respond to your inquiry and are never sold or shared for marketing purposes. You may request access, rectification, or deletion of any correspondence by writing to contacto@bastelar.com.',
          ],
        },
      ],
    },
    cookies: {
      title: 'Cookies & Local Storage Policy',
      subtitle: 'Strictly technical browser storage used to remember your simulation locally.',
      metaDescription:
        'Local storage and cookies policy for AmortizaCue (bastelar.com): technical localStorage keys only, with no active advertising or analytics cookies.',
      sections: [
        {
          heading: '1. Strictly Technical Browser Storage',
          paragraphs: [
            'AmortizaCue does not set third-party advertising cookies or behavioral analytics cookies. It uses only strictly necessary client-side localStorage keys on your own device: "amortizacue_state_v1" (your loan parameters and scenario notes) and "amortizacue_lang" (your selected interface language).',
            'None of these entries contain personal identifiers, and none leave your browser. You can clear them at any time using the button below or through your browser settings.',
          ],
        },
        {
          heading: '2. Optional Third-Party Policy Reference',
          paragraphs: [
            'Should any future analytics or consent-managed service be introduced on the platform, it would only activate after checking browser consent signals and updating the policy at https://bastelar.com/privacy/.',
          ],
        },
      ],
    },
    legal: {
      title: 'Legal Notice & Publisher Identity',
      subtitle: 'Publisher details and terms of use for https://bastelar.com/g/amortizacue/.',
      metaDescription:
        'Legal Notice for AmortizaCue and bastelar.com: publisher identity, domain contact (contacto@bastelar.com), intellectual property, and educational disclaimer.',
      sections: [
        {
          heading: '1. Publisher & Responsible Party Identification',
          paragraphs: [
            'Website / Canonical URL: https://bastelar.com/g/amortizacue/ (part of https://bastelar.com/).',
            'Responsible Publisher: Bastelar — Independent Web Utilities Project (Spain, European Union). Contact email: contacto@bastelar.com.',
            'Service Nature: Free, local-first educational web simulator and decision guide. Bastelar is not a bank, credit institution, broker, or regulated financial advisor and does not intermediate loans or process payments.',
          ],
        },
        {
          heading: '2. Terms of Use & Limitation of Liability',
          paragraphs: [
            'All simulations, charts, schedules, and guides on AmortizaCue are offered "as is" for informational and educational planning purposes. Actual bank schedules may differ due to contractual day-count conventions, rounding, variable rate resets, taxes, or lender-specific fees. Always confirm figures with your lender before making financial commitments.',
          ],
        },
        {
          heading: '3. Intellectual Property',
          paragraphs: [
            'The AmortizaCue interface, software architecture, original guides, and brand assets belong to Bastelar (bastelar.com). Users are free to export their own simulated CSV schedules, JSON scenarios, and printed reports for personal or advisory review.',
          ],
        },
      ],
    },
    contact: {
      title: 'Contact & Support',
      subtitle: 'Reach out for technical support, suggestions, privacy rights, or legal inquiries.',
      metaDescription:
        'Contact AmortizaCue and bastelar.com at contacto@bastelar.com for technical support, feature suggestions, GDPR privacy requests, or legal inquiries.',
      sections: [
        {
          heading: 'How We Can Help',
          paragraphs: [
            'You can write to us directly at contacto@bastelar.com or use the message composer below for: reporting simulation edge cases or UI issues, suggesting new presets or language improvements, requesting access or deletion under GDPR privacy rules, or addressing copyright and legal inquiries.',
            'For your own security, never include real bank account numbers (IBAN), national ID numbers, passwords, or confidential mortgage contracts in support messages.',
          ],
        },
      ],
    },
  },
};

const SPANISH_LEGAL: LegalTranslationBundle = {
  backToSimulator: 'Volver al Simulador',
  navAbout: 'Sobre nosotros',
  navPrivacy: 'Política de Privacidad',
  navCookies: 'Almacenamiento local',
  navLegal: 'Aviso Legal',
  navContact: 'Contacto',
  localPrivacyBadge: 'Procesamiento 100 % local · Sin cookies publicitarias activas',
  clearLocalDataBtn: 'Borrar escenario guardado en local',
  localDataClearedMsg: 'Almacenamiento local borrado',
  cookieBannerTitle: 'Aviso de Privacidad y Almacenamiento Local',
  cookieBannerText:
    'AmortizaCue realiza todos los cálculos en tu navegador sin enviar datos financieros. Solo se utiliza almacenamiento técnico local para recordar tu escenario y el idioma elegido.',
  cookieAcceptAll: 'Entendido',
  cookieEssentialOnly: 'Solo esenciales',
  cookieManageLink: 'Política de almacenamiento',
  contactFormHeading: 'Enviar un Mensaje',
  contactNameLabel: 'Nombre o alias',
  contactNamePlaceholder: 'Tu nombre o alias',
  contactEmailLabel: 'Correo de respuesta',
  contactEmailPlaceholder: 'tu@ejemplo.com',
  contactTopicLabel: 'Motivo de la consulta',
  contactTopics: {
    support: 'Soporte técnico y dudas sobre simulaciones',
    suggestion: 'Sugerencias de mejora o traducciones',
    privacy: 'Ejercicio de derechos de privacidad (RGPD)',
    legal: 'Consultas de Aviso Legal o atribución',
  },
  contactMessageLabel: 'Mensaje',
  contactMessagePlaceholder:
    'Describe tu consulta, sugerencia o solicitud de privacidad (no incluyas datos bancarios ni IBAN)...',
  contactSendBtn: 'Abrir borrador de correo',
  contactCopyEmailBtn: 'Copiar correo',
  contactEmailCopied: 'Copiado',
  contactDirectLabel: 'Correo electrónico de contacto',
  contactSuccessMsg:
    'Se ha preparado tu borrador para contacto@bastelar.com. Si tu cliente de correo no se abrió automáticamente, escríbenos directamente a contacto@bastelar.com.',
  contactErrorMsg: 'Por favor, introduce un correo electrónico válido y un mensaje breve.',
  pages: {
    about: {
      title: 'Sobre nosotros — Bastelar y AmortizaCue',
      subtitle:
        'Guías prácticas y simuladores educativos gratuitos, transparentes y 100 % en el navegador.',
      metaDescription:
        'Conoce qué es bastelar.com y AmortizaCue: propósito educativo, arquitectura 100 % local sin subida de datos y verificación metodológica de nuestros simuladores.',
      sections: [
        {
          heading: 'Qué es bastelar.com y por qué creamos AmortizaCue',
          paragraphs: [
            'AmortizaCue (https://bastelar.com/g/amortizacue/) forma parte de Bastelar (https://bastelar.com/), un catálogo independiente de utilidades web prácticas y educativas diseñado para acercar simulaciones y comparativas claras a cualquier persona sin registros, suscripciones ni hojas de cálculo opacas.',
            'Nuestra arquitectura prioriza la privacidad por diseño: todas las simulaciones de amortización anticipada, comparativas de bajar cuota frente a reducir plazo y cuadros año a año se ejecutan íntegramente en el navegador del usuario, sin almacenar información financiera sensible en servidores externos.',
          ],
        },
        {
          heading: 'Verificación metodológica y alcance orientativo',
          paragraphs: [
            'Los motores matemáticos de AmortizaCue implementan el sistema de amortización francés estándar (cuota constante) y se comprueban sistemáticamente frente a casos límite como tipos del 0 %, comisiones de cancelación, múltiples entregas extraordinarias y contraste patrimonial frente a rentabilidades alternativas.',
            'Nuestros textos editoriales y preguntas frecuentes se redactan para explicar de forma clara conceptos clave como el interés compuesto de la deuda o la liquidez familiar. Dado que cada contrato bancario puede aplicar convenciones de días (30/360 o Actual/365) o fiscalidad propia, esta herramienta tiene carácter estrictamente orientativo y educativo, sin sustituir asesoramiento oficial vinculante.',
          ],
        },
      ],
    },
    privacy: {
      title: 'Política de Privacidad',
      subtitle:
        'Funcionamiento 100 % local en el navegador sin anuncios activos ni cookies publicitarias de terceros.',
      metaDescription:
        'Política de Privacidad limpia de AmortizaCue (https://bastelar.com/g/amortizacue/): procesamiento local sin envíos, sin cookies publicitarias y derechos RGPD.',
      sections: [
        {
          heading: '1. Procesamiento 100 % local en tu navegador',
          paragraphs: [
            'AmortizaCue no solicita nombres reales, DNI/NIF, direcciones ni números de cuenta bancaria o IBAN. Los importes, tipos de interés, notas y exportaciones CSV/JSON que introduces se procesan exclusivamente en tu dispositivo y se guardan de forma opcional en el localStorage de tu navegador para conservar tu escenario entre sesiones.',
            'La política de privacidad general del dominio está publicada en https://bastelar.com/privacy/.',
          ],
        },
        {
          heading: '2. Sin anuncios activos ni rastreo de terceros',
          paragraphs: [
            'En la fase actual, AmortizaCue no integra redes de publicidad activas, scripts de seguimiento comercial ni cookies publicitarias de terceros. Únicamente emplea almacenamiento técnico local necesario para preservar tus parámetros de simulación y tu preferencia de idioma.',
          ],
        },
        {
          heading: '3. Cumplimiento RGPD y contacto',
          paragraphs: [
            'Si nos escribes a contacto@bastelar.com, utilizaremos tu dirección de correo únicamente para atender tu consulta y podrás solicitar acceso, rectificación o supresión escribiendo al mismo correo.',
          ],
        },
      ],
    },
    cookies: {
      title: 'Política de Cookies y Almacenamiento Local',
      subtitle:
        'Detalle del almacenamiento técnico local utilizado exclusivamente para el funcionamiento del simulador.',
      metaDescription:
        'Política de almacenamiento local de AmortizaCue (bastelar.com): claves técnicas de localStorage sin cookies publicitarias ni analítica invasiva.',
      sections: [
        {
          heading: '1. Almacenamiento local estrictamente técnico',
          paragraphs: [
            'AmortizaCue no instala cookies publicitarias ni scripts de analítica de terceros. Únicamente utiliza claves técnicas en el localStorage de tu navegador: "amortizacue_state_v1" (tus parámetros de préstamo y notas locales) y "amortizacue_lang" (tu idioma preferido).',
            'Ninguna de estas claves contiene datos identificativos ni se transmite a servidores externos. Puedes borrarlas en cualquier momento desde el botón inferior o en los ajustes de tu navegador.',
          ],
        },
        {
          heading: '2. Referencia de privacidad general',
          paragraphs: [
            'Cualquier actualización futura sobre servicios externos o métricas se reflejará previamente en https://bastelar.com/privacy/ y solo se activará respetando las señales de consentimiento aplicables.',
          ],
        },
      ],
    },
    legal: {
      title: 'Aviso Legal e Identidad del Responsable',
      subtitle:
        'Información general del titular del dominio, ámbito de responsabilidad y condiciones de uso.',
      metaDescription:
        'Aviso Legal de AmortizaCue (bastelar.com): titular del proyecto en España/UE, contacto contacto@bastelar.com, propiedad intelectual y nota metodológica.',
      sections: [
        {
          heading: '1. Identidad del titular y contacto del proyecto',
          paragraphs: [
            'Dominio y URL canónica: https://bastelar.com/g/amortizacue/ (integrada en https://bastelar.com/).',
            'Titular responsable: Bastelar — Proyecto independiente de guías, comparadores y simuladores web educativos, operado desde España (Unión Europea). Correo electrónico de contacto directo: contacto@bastelar.com.',
            'Naturaleza del servicio: Utilidad web gratuita informativa y educativa. Bastelar no es una entidad financiera, banco, intermediario de crédito ni asesor financiero regulado, ni realiza venta directa ni captación de datos bancarios.',
          ],
        },
        {
          heading: '2. Condiciones de uso y limitación de responsabilidad',
          paragraphs: [
            'Las simulaciones, cuadros año a año y comparativas se ofrecen con fines exclusivamente orientativos y educativos. Las condiciones reales de amortización anticipada, comisiones, redondeos, cómputo de días (30/360 o Actual/365) y fiscalidad dependen de cada contrato bancario; verifica siempre los importes definitivos con tu entidad o asesor.',
          ],
        },
        {
          heading: '3. Propiedad intelectual',
          paragraphs: [
            'El código, diseño visual, textos explicativos y marca AmortizaCue / Bastelar pertenecen a su titular. Los usuarios pueden exportar y utilizar libremente sus propios informes CSV, JSON o impresiones para planificación personal.',
          ],
        },
      ],
    },
    contact: {
      title: 'Contacto y Soporte',
      subtitle:
        'Escríbenos para soporte técnico, sugerencias, derechos de privacidad RGPD o consultas legales.',
      metaDescription:
        'Contacta con el equipo de bastelar.com y AmortizaCue en contacto@bastelar.com para soporte, mejoras, privacidad RGPD o cuestiones legales.',
      sections: [
        {
          heading: 'Para qué puedes escribirnos',
          paragraphs: [
            'Atendemos consultas a través de contacto@bastelar.com o mediante el formulario de envío rápido inferior para: soporte técnico o incidencias en las simulaciones, sugerencias de nuevas funciones o idiomas, ejercicio de derechos de privacidad (RGPD) y avisos legales o de atribución.',
            'Por tu seguridad, no incluyas datos personales sensibles, números de cuenta bancaria (IBAN) ni credenciales en tus mensajes.',
          ],
        },
      ],
    },
  },
};

const OTHER_LEGAL: Record<Exclude<SupportedLang, 'en' | 'es'>, LegalTranslationBundle> = {
  fr: {
    ...ENGLISH_LEGAL,
    backToSimulator: 'Retour au simulateur',
    navAbout: 'À propos',
    navPrivacy: 'Confidentialité',
    navCookies: 'Stockage local',
    navLegal: 'Mentions légales',
    navContact: 'Contact',
    localPrivacyBadge: 'Traitement 100 % local · Sans cookies publicitaires',
    clearLocalDataBtn: 'Effacer le scénario local',
    localDataClearedMsg: 'Stockage local effacé',
    cookieBannerTitle: 'Confidentialité et stockage local',
    cookieBannerText:
      'AmortizaCue exécute toutes les simulations localement dans votre navigateur sans envoi de données financières. Seul le stockage technique local conserve vos préférences.',
    cookieAcceptAll: 'Compris',
    cookieEssentialOnly: 'Essentiels uniquement',
    cookieManageLink: 'Politique de stockage local',
    contactFormHeading: 'Envoyer un message',
    contactNameLabel: 'Nom ou pseudo',
    contactNamePlaceholder: 'Votre nom ou pseudo',
    contactEmailLabel: 'E-mail de réponse',
    contactTopicLabel: 'Objet',
    contactTopics: {
      support: 'Support technique et simulations',
      suggestion: 'Suggestion de fonctionnalité ou traduction',
      privacy: 'Demande de droits RGPD / vie privée',
      legal: 'Mentions légales',
    },
    contactMessageLabel: 'Message',
    contactMessagePlaceholder: 'Décrivez votre demande (sans IBAN ni données bancaires)...',
    contactSendBtn: 'Ouvrir le brouillon e-mail',
    contactCopyEmailBtn: 'Copier l’e-mail',
    contactEmailCopied: 'Copié',
    contactDirectLabel: 'E-mail de contact direct',
    contactSuccessMsg: 'Votre brouillon pour contacto@bastelar.com est prêt.',
    contactErrorMsg: 'Veuillez saisir un e-mail valide et un message.',
    pages: {
      about: {
        title: 'À propos d’AmortizaCue & Bastelar',
        subtitle: 'Guides et simulateurs éducatifs de planification financière, 100 % locaux.',
        metaDescription:
          'Découvrez bastelar.com et AmortizaCue : mission éducative, exécution 100 % navigateur sans envoi de données et vérification méthodologique.',
        sections: [
          {
            heading: 'Qu’est-ce que bastelar.com et AmortizaCue ?',
            paragraphs: [
              'AmortizaCue (https://bastelar.com/g/amortizacue/) fait partie de Bastelar (https://bastelar.com/), un catalogue indépendant d’utilitaires web pratiques et gratuits. Toutes les simulations s’exécutent localement dans votre navigateur sans inscription ni téléversement.',
              'Notre approche compare clairement baisse de mensualité et réduction de durée selon les formules standard d’amortissement à annuités constantes. Les résultats sont strictement indicatifs et ne remplacent pas un avis financier officiel.',
            ],
          },
        ],
      },
      privacy: {
        title: 'Politique de Confidentialité',
        subtitle: 'Traitement local des données sans publicité active ni cookies de suivi.',
        metaDescription:
          'Politique de confidentialité AmortizaCue : exécution locale sans envoi serveur et aucun cookie publicitaire tiers.',
        sections: [
          {
            heading: '1. Traitement 100 % local',
            paragraphs: [
              'Aucune donnée financière saisie dans le simulateur n’est envoyée à nos serveurs. Vos scénarios sont conservés uniquement dans votre navigateur (localStorage). La politique générale est disponible sur https://bastelar.com/privacy/.',
            ],
          },
          {
            heading: '2. Absence de cookies publicitaires et droits RGPD',
            paragraphs: [
              'Ce site ne charge actuellement aucune régie publicitaire ni traceur marketing tiers. Pour exercer vos droits RGPD concernant toute correspondance, écrivez à contacto@bastelar.com.',
            ],
          },
        ],
      },
      cookies: {
        title: 'Politique de Stockage Local',
        subtitle: 'Stockage technique essentiel dans votre navigateur.',
        metaDescription:
          'Politique de stockage local de bastelar.com et AmortizaCue : localStorage technique uniquement.',
        sections: [
          {
            heading: 'Stockage local technique',
            paragraphs: [
              'Le stockage local essentiel mémorise uniquement vos paramètres de prêt ("amortizacue_state_v1") et votre langue ("amortizacue_lang"). Aucun traceur publicitaire n’est actif.',
            ],
          },
        ],
      },
      legal: {
        title: 'Mentions Légales',
        subtitle: 'Identité de l’éditeur et conditions d’utilisation de https://bastelar.com/g/amortizacue/.',
        metaDescription:
          'Mentions légales d’AmortizaCue (bastelar.com) : éditeur indépendant en Espagne/UE, contact contacto@bastelar.com.',
        sections: [
          {
            heading: 'Éditeur responsable',
            paragraphs: [
              'Éditeur : Bastelar — Projet indépendant d’utilitaires web éducatifs (Espagne, Union européenne). Contact : contacto@bastelar.com. URL : https://bastelar.com/g/amortizacue/.',
              'Cet outil fournit des simulations éducatives sans conseil financier ni intermédiation bancaire.',
            ],
          },
        ],
      },
      contact: {
        title: 'Contact et Support',
        subtitle: 'Écrivez-nous à contacto@bastelar.com pour toute question ou demande RGPD.',
        metaDescription:
          'Contactez AmortizaCue et bastelar.com via contacto@bastelar.com pour le support, les suggestions ou les demandes RGPD.',
        sections: [
          {
            heading: 'Comment nous contacter',
            paragraphs: [
              'Écrivez-nous à contacto@bastelar.com pour le support technique, vos suggestions d’amélioration ou l’exercice de vos droits RGPD. N’incluez jamais de coordonnées bancaires (IBAN).',
            ],
          },
        ],
      },
    },
  },
  de: {
    ...ENGLISH_LEGAL,
    backToSimulator: 'Zurück zum Simulator',
    navAbout: 'Über uns',
    navPrivacy: 'Datenschutz',
    navCookies: 'Lokaler Speicher',
    navLegal: 'Impressum',
    navContact: 'Kontakt',
    localPrivacyBadge: '100 % lokale Verarbeitung · Keine Werbe-Cookies aktiv',
    clearLocalDataBtn: 'Lokales Szenario löschen',
    localDataClearedMsg: 'Lokaler Speicher gelöscht',
    cookieBannerTitle: 'Datenschutz & Lokaler Speicher',
    cookieBannerText:
      'AmortizaCue führt alle Simulationen lokal in Ihrem Browser ohne Daten-Upload durch. Es wird ausschließlich technischer Browser-Speicher für Ihre Einstellungen genutzt.',
    cookieAcceptAll: 'Verstanden',
    cookieEssentialOnly: 'Nur erforderlich',
    cookieManageLink: 'Speicher-Richtlinie',
    contactFormHeading: 'Nachricht senden',
    contactNameLabel: 'Name oder Alias',
    contactEmailLabel: 'Antwort-E-Mail',
    contactTopicLabel: 'Thema',
    contactTopics: {
      support: 'Technischer Support & Fragen zur Simulation',
      suggestion: 'Funktionsvorschlag oder Übersetzung',
      privacy: 'DSGVO-Datenschutzanfrage',
      legal: 'Rechtliche Anfrage / Impressum',
    },
    contactMessageLabel: 'Nachricht',
    contactSendBtn: 'E-Mail-Entwurf öffnen',
    contactCopyEmailBtn: 'E-Mail kopieren',
    contactEmailCopied: 'Kopiert',
    contactDirectLabel: 'Direkte Kontakt-E-Mail',
    contactSuccessMsg: 'Ihr E-Mail-Entwurf an contacto@bastelar.com wurde vorbereitet.',
    contactErrorMsg: 'Bitte geben Sie eine gültige E-Mail-Adresse und eine Nachricht ein.',
    pages: {
      about: {
        title: 'Über AmortizaCue & Bastelar',
        subtitle: 'Transparente Leitfäden und Finanz-Simulatoren ohne Daten-Upload.',
        metaDescription:
          'Über bastelar.com und AmortizaCue: Bildungszweck, lokale Verarbeitung ohne Server und geprüfte Annuitätenmathematik.',
        sections: [
          {
            heading: 'Was ist bastelar.com & AmortizaCue?',
            paragraphs: [
              'AmortizaCue (https://bastelar.com/g/amortizacue/) ist Teil von Bastelar (https://bastelar.com/), einem unabhängigen Katalog für präzise, kostenlose Planungsleitfäden und Simulatoren direkt im Browser.',
              'Alle Tilgungspläne werden nach Standard-Annuitätenformeln lokal erstellt und gegen Grenzfälle geprüft. Die Ergebnisse dienen ausschließlich der Orientierung und ersetzen keine verbindliche Finanzberatung.',
            ],
          },
        ],
      },
      privacy: {
        title: 'Datenschutzerklärung',
        subtitle: 'Lokale Verarbeitung ohne aktive Werbung oder Tracking-Cookies.',
        metaDescription:
          'Datenschutz von AmortizaCue: lokale Verarbeitung im Browser, keine Werbe-Cookies und DSGVO-Kontakt.',
        sections: [
          {
            heading: '1. Lokale Verarbeitung ohne Server-Upload',
            paragraphs: [
              'Alle Kreditbeträge und Eingaben bleiben ausschließlich in Ihrem Browser (localStorage) und werden nicht an Server übertragen. Die allgemeine Datenschutzerklärung finden Sie unter https://bastelar.com/privacy/.',
            ],
          },
          {
            heading: '2. Keine Werbe-Cookies & DSGVO-Rechte',
            paragraphs: [
              'Aktuell lädt diese Seite keine Werbenetzwerke oder Tracking-Skripte von Drittanbietern. Für DSGVO-Anfragen zu E-Mail-Korrespondenz schreiben Sie an contacto@bastelar.com.',
            ],
          },
        ],
      },
      cookies: {
        title: 'Hinweis zum lokalen Speicher',
        subtitle: 'Ausschließlich technischer LocalStorage für Ihre Szenarien.',
        metaDescription:
          'Speicher-Richtlinie für AmortizaCue (bastelar.com): rein technischer localStorage ohne Werbe-Cookies.',
        sections: [
          {
            heading: 'Verwendete Speichertechnologien',
            paragraphs: [
              'Notwendiger localStorage speichert ausschließlich Ihre Szenarien ("amortizacue_state_v1") und die Spracheinstellung ("amortizacue_lang"). Es werden keine Werbe- oder Analyse-Cookies gesetzt.',
            ],
          },
        ],
      },
      legal: {
        title: 'Impressum & Rechtliche Hinweise',
        subtitle: 'Verantwortlicher Betreiber von https://bastelar.com/g/amortizacue/.',
        metaDescription:
          'Impressum von AmortizaCue (bastelar.com): Betreiber in Spanien/EU, Kontakt contacto@bastelar.com.',
        sections: [
          {
            heading: 'Verantwortlicher Anbieter',
            paragraphs: [
              'Betreiber: Bastelar — Unabhängiges Web-Utility-Projekt (Spanien, Europäische Union). E-Mail: contacto@bastelar.com. URL: https://bastelar.com/g/amortizacue/.',
              'Keine Finanzberatung oder Kreditvermittlung; rein informative Bildungssoftware.',
            ],
          },
        ],
      },
      contact: {
        title: 'Kontakt & Support',
        subtitle: 'Schreiben Sie an contacto@bastelar.com für Support, Feedback oder DSGVO-Anfragen.',
        metaDescription:
          'Kontaktieren Sie AmortizaCue / bastelar.com unter contacto@bastelar.com.',
        sections: [
          {
            heading: 'Kontaktmöglichkeiten',
            paragraphs: [
              'Kontaktieren Sie uns unter contacto@bastelar.com für technischen Support, Verbesserungsvorschläge oder DSGVO-Anfragen. Senden Sie niemals IBAN oder Passwörter.',
            ],
          },
        ],
      },
    },
  },
  pt: {
    ...ENGLISH_LEGAL,
    backToSimulator: 'Voltar ao Simulador',
    navAbout: 'Sobre nós',
    navPrivacy: 'Privacidade',
    navCookies: 'Armazenamento local',
    navLegal: 'Aviso Legal',
    navContact: 'Contacto',
    localPrivacyBadge: 'Processamento 100 % local · Sem cookies de publicidade',
    clearLocalDataBtn: 'Limpar cenário local',
    localDataClearedMsg: 'Armazenamento local limpo',
    cookieBannerTitle: 'Aviso de Privacidade e Armazenamento Local',
    cookieBannerText:
      'O AmortizaCue executa tudo localmente no navegador sem enviar dados financeiros. Apenas o armazenamento técnico guarda as suas preferências.',
    cookieAcceptAll: 'Compreendi',
    cookieEssentialOnly: 'Apenas essenciais',
    cookieManageLink: 'Política de armazenamento',
    contactFormHeading: 'Enviar Mensagem',
    contactNameLabel: 'Nome ou alias',
    contactEmailLabel: 'E-mail de resposta',
    contactTopicLabel: 'Assunto',
    contactTopics: {
      support: 'Suporte técnico e simulações',
      suggestion: 'Sugestão de funcionalidade',
      privacy: 'Direitos de privacidade (RGPD)',
      legal: 'Aviso Legal',
    },
    contactMessageLabel: 'Mensagem',
    contactSendBtn: 'Abrir rascunho de e-mail',
    contactCopyEmailBtn: 'Copiar e-mail',
    contactEmailCopied: 'Copiado',
    contactDirectLabel: 'E-mail direto',
    contactSuccessMsg: 'O rascunho para contacto@bastelar.com está pronto.',
    contactErrorMsg: 'Por favor, indique um e-mail válido e uma mensagem.',
    pages: {
      about: {
        title: 'Sobre o AmortizaCue & Bastelar',
        subtitle: 'Guias e simuladores educativos de planeamento financeiro 100 % locais.',
        metaDescription:
          'Conheça o bastelar.com e o AmortizaCue: propósito educativo, privacidade local e verificação metodológica.',
        sections: [
          {
            heading: 'O que é a Bastelar e o AmortizaCue?',
            paragraphs: [
              'O AmortizaCue (https://bastelar.com/g/amortizacue/) integra a Bastelar (https://bastelar.com/), um catálogo independente de ferramentas web educativas gratuitas executadas 100 % no navegador.',
            ],
          },
        ],
      },
      privacy: {
        title: 'Política de Privacidade',
        subtitle: 'Execução local sem anúncios ativos nem cookies publicitários.',
        metaDescription:
          'Política de Privacidade limpa do AmortizaCue: execução local sem cookies publicitários.',
        sections: [
          {
            heading: '1. Privacidade local e sem publicidade ativa',
            paragraphs: [
              'Todos os dados permanecem exclusivamente no seu navegador (localStorage). Não carregamos redes publicitárias nem rastreadores de terceiros. Consulte também https://bastelar.com/privacy/.',
            ],
          },
        ],
      },
      cookies: {
        title: 'Política de Armazenamento Local',
        subtitle: 'Apenas armazenamento técnico essencial no navegador.',
        metaDescription: 'Política de armazenamento local do AmortizaCue (bastelar.com).',
        sections: [
          {
            heading: 'Armazenamento Local Técnico',
            paragraphs: [
              'Utilizamos localStorage essencial para guardar parâmetros do empréstimo e idioma. Não existem cookies de publicidade ativos.',
            ],
          },
        ],
      },
      legal: {
        title: 'Aviso Legal',
        subtitle: 'Identificação do responsável por https://bastelar.com/g/amortizacue/.',
        metaDescription: 'Aviso Legal do AmortizaCue (bastelar.com) em Espanha/UE.',
        sections: [
          {
            heading: 'Responsável pelo projeto',
            paragraphs: [
              'Titular: Bastelar — Projeto independente de utilidades educativas (Espanha, União Europeia). Contacto: contacto@bastelar.com. URL: https://bastelar.com/g/amortizacue/.',
            ],
          },
        ],
      },
      contact: {
        title: 'Contacto e Suporte',
        subtitle: 'Escreva para contacto@bastelar.com.',
        metaDescription: 'Contacte o AmortizaCue em contacto@bastelar.com.',
        sections: [
          {
            heading: 'Como contactar',
            paragraphs: [
              'Envie dúvidas técnicas, sugestões ou pedidos de privacidade RGPD para contacto@bastelar.com. Nunca partilhe dados bancários ou IBAN.',
            ],
          },
        ],
      },
    },
  },
  ar: {
    ...ENGLISH_LEGAL,
    backToSimulator: 'العودة إلى المحاكي',
    navAbout: 'من نحن',
    navPrivacy: 'الخصوصية',
    navCookies: 'التخزين المحلي',
    navLegal: 'إشعار قانوني',
    navContact: 'اتصل بنا',
    localPrivacyBadge: 'معالجة محلية 100% · دون ملفات تتبع إعلانية',
    clearLocalDataBtn: 'مسح البيانات المحلية',
    localDataClearedMsg: 'تم المسح',
    cookieBannerTitle: 'إشعار الخصوصية والتخزين المحلي',
    cookieBannerText:
      'يعمل AmortizaCue محلياً في متصفحك دون رفع أي بيانات مالية. يُستخدم التخزين المحلي التقني فقط لحفظ إعداداتك.',
    cookieAcceptAll: 'حسناً',
    cookieEssentialOnly: 'الأساسية فقط',
    cookieManageLink: 'سياسة التخزين المحلي',
    contactFormHeading: 'إرسال رسالة',
    contactNameLabel: 'الاسم',
    contactEmailLabel: 'البريد الإلكتروني للرد',
    contactTopicLabel: 'الموضوع',
    contactTopics: {
      support: 'الدعم الفني واستفسارات المحاكاة',
      suggestion: 'اقتراح ميزة أو تحسين ترجمة',
      privacy: 'طلب حقوق الخصوصية GDPR',
      legal: 'استفسار قانوني',
    },
    contactMessageLabel: 'الرسالة',
    contactSendBtn: 'فتح مسودة البريد',
    contactCopyEmailBtn: 'نسخ البريد',
    contactEmailCopied: 'تم النسخ',
    contactDirectLabel: 'البريد المباشر للتواصل',
    contactSuccessMsg: 'تم تجهيز مسودة الرسالة إلى contacto@bastelar.com.',
    contactErrorMsg: 'يرجى إدخال بريد إلكتروني صحيح ورسالة.',
    pages: {
      about: {
        title: 'من نحن — AmortizaCue و Bastelar',
        subtitle: 'أدوات تخطيط مالي تعليمية شفافة تعمل 100% داخل المتصفح.',
        metaDescription: 'تعرف على bastelar.com و AmortizaCue.',
        sections: [
          {
            heading: 'حول مشروع Bastelar و AmortizaCue',
            paragraphs: [
              'يعد AmortizaCue جزءاً من مشروع Bastelar المستقل للأدوات التعليمية المجانية التي تعمل بالكامل في متصفحك دون إنشاء حسابات أو رفع بيانات مالية.',
            ],
          },
        ],
      },
      privacy: {
        title: 'سياسة الخصوصية',
        subtitle: 'معالجة محلية بالكامل دون إعلانات نشطة أو ملفات تتبع.',
        metaDescription: 'سياسة الخصوصية لموقع AmortizaCue.',
        sections: [
          {
            heading: 'الخصوصية المحلية',
            paragraphs: [
              'تبقى جميع البيانات داخل متصفحك فقط ولا نستخدم ملفات تعريف ارتباط إعلانية أو شبكات تتبع خارجية. السياسة العامة متوفرة عبر https://bastelar.com/privacy/.',
            ],
          },
        ],
      },
      cookies: {
        title: 'سياسة التخزين المحلي',
        subtitle: 'تخزين تقني أساسي فقط داخل المتصفح.',
        metaDescription: 'سياسة التخزين المحلي لموقع AmortizaCue.',
        sections: [
          {
            heading: 'تفاصيل التخزين المحلي',
            paragraphs: [
              'نستخدم localStorage لحفظ اللغة ومعطيات القرض محلياً فقط دون أي ملفات تتبع إعلانية.',
            ],
          },
        ],
      },
      legal: {
        title: 'الإشعار القانوني وهوية الناشر',
        subtitle: 'الجهة المسؤولة عن https://bastelar.com/g/amortizacue/.',
        metaDescription: 'الإشعار القانوني لموقع AmortizaCue.',
        sections: [
          {
            heading: 'بيانات الناشر',
            paragraphs: [
              'الناشر المسؤول: Bastelar — مشروع مستقل للأدوات التعليمية (إسبانيا، الاتحاد الأوروبي). البريد: contacto@bastelar.com.',
            ],
          },
        ],
      },
      contact: {
        title: 'اتصل بنا',
        subtitle: 'تواصل معنا عبر contacto@bastelar.com.',
        metaDescription: 'صفحة الاتصال لموقع AmortizaCue.',
        sections: [
          {
            heading: 'كيف يمكننا مساعدتك',
            paragraphs: [
              'راسلنا على contacto@bastelar.com للدعم الفني أو الاقتراحات أو طلبات الخصوصية. لا ترسل أرقام حسابات بنكية.',
            ],
          },
        ],
      },
    },
  },
  hi: {
    ...ENGLISH_LEGAL,
    backToSimulator: 'सिम्युलेटर पर लौटें',
    navAbout: 'हमारे बारे में',
    navPrivacy: 'गोपनीयता नीति',
    navCookies: 'स्थानीय स्टोरेज',
    navLegal: 'कानूनी सूचना',
    navContact: 'संपर्क करें',
    localPrivacyBadge: '100% स्थानीय प्रोसेसिंग · कोई विज्ञापन कुकी सक्रिय नहीं',
    clearLocalDataBtn: 'सहेजा गया डेटा हटाएं',
    localDataClearedMsg: 'हटाया गया',
    cookieBannerTitle: 'गोपनीयता और स्थानीय स्टोरेज सूचना',
    cookieBannerText:
      'AmortizaCue सभी सिमुलेशन आपके ब्राउज़र में स्थानीय रूप से चलाता है। केवल तकनीकी स्टोरेज आपकी पसंद सहेजने के लिए उपयोग होता है।',
    cookieAcceptAll: 'समझ गया',
    cookieEssentialOnly: 'केवल आवश्यक',
    cookieManageLink: 'स्टोरेज नीति',
    contactFormHeading: 'संदेश भेजें',
    contactSendBtn: 'ईमेल ड्राफ्ट खोलें',
    contactCopyEmailBtn: 'ईमेल कॉपी करें',
    contactEmailCopied: 'कॉपी हुआ',
    contactDirectLabel: 'सीधा संपर्क ईमेल',
    pages: {
      ...ENGLISH_LEGAL.pages,
      about: {
        title: 'AmortizaCue और Bastelar के बारे में',
        subtitle: 'शैक्षिक और पारदर्शी ब्राउज़र-आधारित वित्तीय मार्गदर्शिका।',
        metaDescription: 'bastelar.com और AmortizaCue के बारे में जानें।',
        sections: ENGLISH_LEGAL.pages.about.sections,
      },
      privacy: {
        title: 'गोपनीयता नीति',
        subtitle: 'बिना किसी सक्रिय विज्ञापन या ट्रैकिंग कुकी के स्थानीय प्रोसेसिंग।',
        metaDescription: 'AmortizaCue स्वच्छ गोपनीयता नीति।',
        sections: ENGLISH_LEGAL.pages.privacy.sections,
      },
      cookies: {
        title: 'स्थानीय स्टोरेज नीति',
        subtitle: 'केवल आवश्यक तकनीकी ब्राउज़र स्टोरेज।',
        metaDescription: 'AmortizaCue स्थानीय स्टोरेज नीति।',
        sections: ENGLISH_LEGAL.pages.cookies.sections,
      },
      legal: {
        title: 'कानूनी सूचना',
        subtitle: 'प्रकाशक पहचान: Bastelar (स्पेन / यूरोपीय संघ) · contacto@bastelar.com',
        metaDescription: 'AmortizaCue कानूनी सूचना।',
        sections: ENGLISH_LEGAL.pages.legal.sections,
      },
      contact: {
        title: 'संपर्क और सहायता',
        subtitle: 'सहायता, सुझाव या गोपनीयता अनुरोधों के लिए contacto@bastelar.com पर संपर्क करें।',
        metaDescription: 'AmortizaCue संपर्क पृष्ठ।',
        sections: ENGLISH_LEGAL.pages.contact.sections,
      },
    },
  },
  ru: {
    ...ENGLISH_LEGAL,
    backToSimulator: 'Назад к симулятору',
    navAbout: 'О проекте',
    navPrivacy: 'Конфиденциальность',
    navCookies: 'Локальное хранилище',
    navLegal: 'Правовая информация',
    navContact: 'Контакты',
    localPrivacyBadge: '100 % локальная работа · Без рекламных cookie',
    clearLocalDataBtn: 'Очистить сохранённый сценарий',
    localDataClearedMsg: 'Очищено',
    cookieBannerTitle: 'Конфиденциальность и локальное хранилище',
    cookieBannerText:
      'AmortizaCue выполняет все симуляции локально в браузере без отправки данных на сервер. Используется только техническое хранилище настроек.',
    cookieAcceptAll: 'Понятно',
    cookieEssentialOnly: 'Только необходимые',
    cookieManageLink: 'Политика хранения',
    contactFormHeading: 'Отправить сообщение',
    contactSendBtn: 'Открыть черновик письма',
    contactCopyEmailBtn: 'Копировать e-mail',
    contactEmailCopied: 'Скопировано',
    contactDirectLabel: 'Прямой e-mail для связи',
    pages: {
      ...ENGLISH_LEGAL.pages,
      about: {
        title: 'О проекте AmortizaCue и Bastelar',
        subtitle: 'Образовательные финансовые симуляторы без загрузки данных.',
        metaDescription: 'О проекте bastelar.com и AmortizaCue.',
        sections: ENGLISH_LEGAL.pages.about.sections,
      },
      privacy: {
        title: 'Политика конфиденциальности',
        subtitle: 'Локальная обработка без активной рекламы и трекинговых cookie.',
        metaDescription: 'Политика конфиденциальности AmortizaCue.',
        sections: ENGLISH_LEGAL.pages.privacy.sections,
      },
      cookies: {
        title: 'Политика локального хранилища',
        subtitle: 'Только техническое хранилище localStorage в браузере.',
        metaDescription: 'Политика локального хранилища AmortizaCue.',
        sections: ENGLISH_LEGAL.pages.cookies.sections,
      },
      legal: {
        title: 'Правовая информация',
        subtitle: 'Издатель: Bastelar (Испания, ЕС) · contacto@bastelar.com',
        metaDescription: 'Правовая информация AmortizaCue.',
        sections: ENGLISH_LEGAL.pages.legal.sections,
      },
      contact: {
        title: 'Контакты и поддержка',
        subtitle: 'Пишите на contacto@bastelar.com по вопросам поддержки и GDPR.',
        metaDescription: 'Контакты AmortizaCue.',
        sections: ENGLISH_LEGAL.pages.contact.sections,
      },
    },
  },
  zh: {
    ...ENGLISH_LEGAL,
    backToSimulator: '返回模拟器',
    navAbout: '关于我们',
    navPrivacy: '隐私政策',
    navCookies: '本地存储说明',
    navLegal: '法律声明',
    navContact: '联系我们',
    localPrivacyBadge: '100% 本地运行 · 无活跃广告 Cookie',
    clearLocalDataBtn: '清除本地保存方案',
    localDataClearedMsg: '已清除',
    cookieBannerTitle: '隐私与本地存储通知',
    cookieBannerText:
      'AmortizaCue 在本地浏览器中完成所有模拟，绝不上传财务数据。仅使用必要的技术性本地存储保存偏好设置。',
    cookieAcceptAll: '知道了',
    cookieEssentialOnly: '仅保留必要项',
    cookieManageLink: '存储政策',
    contactFormHeading: '发送消息',
    contactSendBtn: '打开邮件草稿',
    contactCopyEmailBtn: '复制邮箱',
    contactEmailCopied: '已复制',
    contactDirectLabel: '联系邮箱',
    pages: {
      ...ENGLISH_LEGAL.pages,
      about: {
        title: '关于 AmortizaCue 与 Bastelar',
        subtitle: '透明、零上传的本地浏览器财务规划指南。',
        metaDescription: '了解 bastelar.com 与 AmortizaCue。',
        sections: ENGLISH_LEGAL.pages.about.sections,
      },
      privacy: {
        title: '隐私政策',
        subtitle: '纯本地运行，无活跃广告或第三方跟踪 Cookie。',
        metaDescription: 'AmortizaCue 隐私政策。',
        sections: ENGLISH_LEGAL.pages.privacy.sections,
      },
      cookies: {
        title: '本地存储政策',
        subtitle: '仅使用必要的技术性浏览器存储。',
        metaDescription: 'AmortizaCue 本地存储政策。',
        sections: ENGLISH_LEGAL.pages.cookies.sections,
      },
      legal: {
        title: '法律声明与运营方信息',
        subtitle: '运营方：Bastelar（西班牙 / 欧盟）· contacto@bastelar.com',
        metaDescription: 'AmortizaCue 法律声明。',
        sections: ENGLISH_LEGAL.pages.legal.sections,
      },
      contact: {
        title: '联系与支持',
        subtitle: '技术支持、建议或隐私权利请求请致信 contacto@bastelar.com。',
        metaDescription: '联系 AmortizaCue。',
        sections: ENGLISH_LEGAL.pages.contact.sections,
      },
    },
  },
  ja: {
    ...ENGLISH_LEGAL,
    backToSimulator: 'シミュレーターに戻る',
    navAbout: '運営者情報',
    navPrivacy: 'プライバシーポリシー',
    navCookies: 'ローカル保存ポリシー',
    navLegal: '法的表記',
    navContact: 'お問い合わせ',
    localPrivacyBadge: '100% ローカル処理 · 広告Cookieなし',
    clearLocalDataBtn: '保存済みデータを削除',
    localDataClearedMsg: '削除しました',
    cookieBannerTitle: 'プライバシーとローカル保存のお知らせ',
    cookieBannerText:
      'AmortizaCue はすべての試算をブラウザ内で完結し、データを外部へ送信しません。技術的なローカル保存のみを使用します。',
    cookieAcceptAll: '了解',
    cookieEssentialOnly: '必須のみ',
    cookieManageLink: '保存ポリシー',
    contactFormHeading: 'メッセージを送る',
    contactSendBtn: 'メール作成を開く',
    contactCopyEmailBtn: 'メールアドレスをコピー',
    contactEmailCopied: 'コピー完了',
    contactDirectLabel: '連絡先メールアドレス',
    pages: {
      ...ENGLISH_LEGAL.pages,
      about: {
        title: 'AmortizaCue と Bastelar について',
        subtitle: 'サーバー送信ゼロで動作する透明性の高い教育用金融ツール。',
        metaDescription: 'bastelar.com と AmortizaCue について。',
        sections: ENGLISH_LEGAL.pages.about.sections,
      },
      privacy: {
        title: 'プライバシーポリシー',
        subtitle: '広告配信や追跡Cookieなしのローカル処理。',
        metaDescription: 'AmortizaCue プライバシーポリシー。',
        sections: ENGLISH_LEGAL.pages.privacy.sections,
      },
      cookies: {
        title: 'ローカルストレージポリシー',
        subtitle: '必須の技術的ストレージのみを使用。',
        metaDescription: 'AmortizaCue ローカル保存ポリシー。',
        sections: ENGLISH_LEGAL.pages.cookies.sections,
      },
      legal: {
        title: '法的表記・運営者情報',
        subtitle: '運営者：Bastelar（スペイン / EU）· contacto@bastelar.com',
        metaDescription: 'AmortizaCue 法的表記。',
        sections: ENGLISH_LEGAL.pages.legal.sections,
      },
      contact: {
        title: 'お問い合わせ・サポート',
        subtitle: '技術サポート・ご提案・GDPRのお問い合わせは contacto@bastelar.com まで。',
        metaDescription: 'AmortizaCue お問い合わせ。',
        sections: ENGLISH_LEGAL.pages.contact.sections,
      },
    },
  },
};

export const LEGAL_TRANSLATIONS: Record<SupportedLang, LegalTranslationBundle> = {
  en: ENGLISH_LEGAL,
  es: SPANISH_LEGAL,
  ...OTHER_LEGAL,
};

export function isLegalPageId(value: string | null | undefined): value is LegalPageId {
  return (
    value === 'about' ||
    value === 'privacy' ||
    value === 'cookies' ||
    value === 'legal' ||
    value === 'contact'
  );
}
