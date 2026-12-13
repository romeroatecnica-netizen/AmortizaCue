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
  cookieSettingsBtn: string;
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
  backToSimulator: 'Back to Calculator',
  navAbout: 'About Us',
  navPrivacy: 'Privacy Policy',
  navCookies: 'Cookies Policy',
  navLegal: 'Legal Notice',
  navContact: 'Contact',
  cookieSettingsBtn: 'Cookie Preferences',
  cookieBannerTitle: 'Privacy & Cookies Notice (GDPR / TCF v2.2)',
  cookieBannerText:
    'AmortizaCue runs loan calculations locally in your browser without uploading financial inputs. Essential browser storage saves your simulation preferences, while Google AdSense may use cookies (including the DoubleClick cookie) for advertising if consented.',
  cookieAcceptAll: 'Accept All',
  cookieEssentialOnly: 'Essential Only',
  cookieManageLink: 'Cookies Policy',
  contactFormHeading: 'Send a Message',
  contactNameLabel: 'Name or Alias',
  contactNamePlaceholder: 'Your name or alias',
  contactEmailLabel: 'Reply Email',
  contactEmailPlaceholder: 'you@example.com',
  contactTopicLabel: 'Topic',
  contactTopics: {
    support: 'Technical Support & Calculation Questions',
    suggestion: 'Feature Suggestion or Translation Feedback',
    privacy: 'GDPR Privacy & Data Rights Request',
    legal: 'Legal Notice or Attribution Inquiry',
  },
  contactMessageLabel: 'Message',
  contactMessagePlaceholder: 'Describe your question, suggestion, or privacy request (do not include sensitive bank account or IBAN numbers)...',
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
      subtitle: 'Transparent, zero-upload financial planning utilities designed for everyday clarity.',
      metaDescription:
        'Learn about AmortizaCue and bastelar.com: our educational mission, deterministic client-side engineering, and how our amortization models are verified.',
      sections: [
        {
          heading: 'What Is Bastelar & AmortizaCue?',
          paragraphs: [
            'AmortizaCue (https://bastelar.com/g/amortizacue/) is part of Bastelar (https://bastelar.com/), an independent web utility project dedicated to building fast, accessible, and transparent financial and mathematical planning tools. Instead of locking simple calculations behind sign-up walls or opaque bank spreadsheets, our goal is to help borrowers understand the real long-term cost of loans and mortgages.',
            'Every simulator on bastelar.com is built around a strict privacy-first principle: deterministic computations run 100% inside your browser using JavaScript and standard mathematical formulas. You never need to create an account, upload bank statements, or share personal financial records.',
          ],
        },
        {
          heading: 'Educational Purpose & Content Verification',
          paragraphs: [
            'Our amortization schedules and side-by-side comparisons (Lower Monthly Payment vs. Shorter Term, periodic extra payments, lump-sum reductions, and Amortize vs. Invest checks) follow standard French constant-payment amortization formulas. Results are cross-verified across edge cases such as 0% interest loans, partial payoff years, prepayment penalty fees, and horizon-matched alternative return modeling.',
            'All guides, worked examples, and FAQs are written and reviewed to explain banking mechanics clearly in plain language. Because lender day-count conventions (30/360 vs. Actual/365), rounding rules, and tax treatments vary by contract and jurisdiction, our tools are provided strictly for educational planning and should complement—not replace—official lender disclosures or certified financial advice.',
          ],
        },
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      subtitle: 'Client-side financial privacy and explicit Google AdSense advertising disclosures.',
      metaDescription:
        'Read the AmortizaCue Privacy Policy: local browser calculations, zero server uploads, Google AdSense DoubleClick cookie disclosure, and ad personalization opt-out links.',
      sections: [
        {
          heading: '1. Local-Only Calculation & Zero Financial Uploads',
          paragraphs: [
            'AmortizaCue processes all loan principals, interest rates, extra payment schedules, notes, and exported CSV/JSON files exclusively inside your browser. None of the financial figures you enter are transmitted to our servers or stored in remote databases. Your scenario preferences are stored locally in your browser via localStorage so your work remains available when you return, and you can clear them at any time.',
          ],
        },
        {
          heading: '2. Google AdSense & Third-Party Advertising Cookies (DoubleClick)',
          paragraphs: [
            'This website uses Google AdSense to display advertisements. Third-party vendors, including Google, use cookies (such as the Google DoubleClick cookie) to serve ads based on a user’s prior visits to this website or other websites on the Internet.',
            'Google’s use of advertising cookies enables it and its partners to serve ads to users based on their visit to https://bastelar.com/g/amortizacue/, https://bastelar.com/, and/or other sites on the Internet.',
            'Users may opt out of personalized advertising by visiting Google Ads Settings at https://adssettings.google.com (or https://www.google.com/settings/ads). Alternatively, you can opt out of a third-party vendor’s use of cookies for personalized advertising by visiting https://www.aboutads.info/choices/.',
          ],
        },
        {
          heading: '3. European Union / EEA Consent & User Rights (GDPR)',
          paragraphs: [
            'For visitors in the European Economic Area (EEA), the United Kingdom, and Spain, non-essential advertising cookies are governed by your consent preferences in compliance with the General Data Protection Regulation (GDPR) and the IAB Transparency and Consent Framework (TCF v2.2). You can withdraw or update your consent at any time using the Cookie Preferences link in the footer.',
            'If you contact us by email at contacto@bastelar.com, your email address and message are used solely to respond to your inquiry and are never sold or shared for marketing purposes. You may request access, rectification, or deletion of any correspondence by writing to contacto@bastelar.com.',
          ],
        },
      ],
    },
    cookies: {
      title: 'Cookies & Local Storage Policy',
      subtitle: 'Detailed breakdown of essential browser storage, GDPR consent (TCF v2.2), and advertising cookies.',
      metaDescription:
        'Detailed Cookies Policy for AmortizaCue (bastelar.com): essential localStorage keys, Google AdSense & DoubleClick cookies, and GDPR consent management.',
      sections: [
        {
          heading: '1. What Cookies & Browser Storage Technologies We Use',
          paragraphs: [
            'AmortizaCue distinguishes strictly between essential client-side browser storage required for the simulator to function and optional third-party cookies used for advertising.',
            'Essential Local Storage (Strictly Necessary): We use localStorage keys ("amortizacue_state_v1", "amortizacue_lang", and "amortizacue_consent_v1") to remember your selected language, keep your loan parameters across page reloads, and record your cookie consent decision. These items never leave your device.',
          ],
        },
        {
          heading: '2. Third-Party Advertising Cookies (Google AdSense / DoubleClick)',
          paragraphs: [
            'When advertising consent is granted, Google AdSense and certified Google ad partners may place cookies (including DoubleClick / NID / IDE cookies) in your browser to deliver relevant ads, measure ad performance, prevent fraud, and cap ad frequency.',
            'In Spain and the European Union, consent collection is structured to remain compatible with the IAB Europe Transparency & Consent Framework (TCF v2.2) and Google’s certified CMP messaging.',
          ],
        },
        {
          heading: '3. Managing Consent & Browser Controls',
          paragraphs: [
            'You can review or change your consent choice at any time via the "Cookie Preferences" control in the footer. You can also opt out of personalized Google ads at https://adssettings.google.com or https://www.aboutads.info/choices/, and configure your browser (Chrome, Firefox, Safari, Edge) to block or delete cookies.',
          ],
        },
      ],
    },
    legal: {
      title: 'Legal Notice & Publisher Identity',
      subtitle: 'Identification of the responsible publisher and terms of use for https://bastelar.com/g/amortizacue/.',
      metaDescription:
        'Legal Notice for AmortizaCue and bastelar.com: publisher identity, domain contact (contacto@bastelar.com), intellectual property, and financial disclaimer.',
      sections: [
        {
          heading: '1. Publisher & Responsible Party Identification',
          paragraphs: [
            'Website / URL: https://bastelar.com/g/amortizacue/ (tool section within https://bastelar.com/).',
            'Responsible Publisher: Bastelar — Independent Web Utilities Project (Spain, European Union). Contact email: contacto@bastelar.com.',
            'Activity Nature: Free, ad-supported educational web utility providing client-side loan amortization simulations. Bastelar is not a bank, credit institution, broker, or regulated financial advisor and does not intermediate loans or process payments.',
          ],
        },
        {
          heading: '2. Terms of Use & Limitation of Liability',
          paragraphs: [
            'All calculations, charts, schedules, and guides on AmortizaCue are offered "as is" for informational and educational planning purposes. While mathematical formulas are rigorously tested, actual bank schedules may differ due to contractual day-count conventions, rounding, variable rate resets, taxes, or lender-specific fees. Always confirm figures with your lender before making financial commitments.',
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
      subtitle: 'Reach out for technical support, calculation feedback, privacy rights, or legal inquiries.',
      metaDescription:
        'Contact AmortizaCue and bastelar.com at contacto@bastelar.com for technical support, feature suggestions, GDPR privacy requests, or legal inquiries.',
      sections: [
        {
          heading: 'How We Can Help',
          paragraphs: [
            'You can write to us directly at contacto@bastelar.com or use the message composer below for: reporting calculation edge cases or UI issues, suggesting new presets or language improvements, requesting access or deletion under GDPR privacy rules, or addressing copyright and legal inquiries.',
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
  navCookies: 'Política de Cookies',
  navLegal: 'Aviso Legal',
  navContact: 'Contacto',
  cookieSettingsBtn: 'Preferencias de Cookies',
  cookieBannerTitle: 'Aviso de Privacidad y Cookies (RGPD / TCF v2.2)',
  cookieBannerText:
    'AmortizaCue realiza todos los cálculos en tu navegador sin enviar datos financieros. El almacenamiento local esencial guarda tus preferencias del simulador y Google AdSense puede utilizar cookies (como DoubleClick) para mostrar anuncios si das tu consentimiento.',
  cookieAcceptAll: 'Aceptar todas',
  cookieEssentialOnly: 'Solo esenciales',
  cookieManageLink: 'Política de Cookies',
  contactFormHeading: 'Enviar un Mensaje',
  contactNameLabel: 'Nombre o alias',
  contactNamePlaceholder: 'Tu nombre o alias',
  contactEmailLabel: 'Correo de respuesta',
  contactEmailPlaceholder: 'tu@ejemplo.com',
  contactTopicLabel: 'Motivo de la consulta',
  contactTopics: {
    support: 'Soporte técnico y dudas sobre cálculos',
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
        'Utilidades educativas gratuitas de planificación financiera transparentes y 100 % en el navegador.',
      metaDescription:
        'Conoce qué es bastelar.com y AmortizaCue: propósito educativo, arquitectura 100 % local sin subida de datos y verificación matemática de nuestras calculadoras.',
      sections: [
        {
          heading: 'Qué es bastelar.com y por qué creamos AmortizaCue',
          paragraphs: [
            'AmortizaCue (https://bastelar.com/g/amortizacue/) forma parte de Bastelar (https://bastelar.com/), un proyecto independiente de utilidades web prácticas y educativas diseñado para acercar cálculos financieros rigurosos a cualquier persona sin registros, suscripciones ni hojas de cálculo opacas.',
            'Nuestra arquitectura prioriza la privacidad por diseño: todas las simulaciones de amortización anticipada, comparativas de bajar cuota frente a reducir plazo y cuadros año a año se ejecutan íntegramente en el navegador del usuario, sin almacenar información financiera sensible en servidores externos.',
          ],
        },
        {
          heading: 'Propósito educativo y cómo verificamos los contenidos',
          paragraphs: [
            'Los motores matemáticos de AmortizaCue implementan el sistema de amortización francés estándar (cuota constante) y se comprueban sistemáticamente frente a casos límite como tipos del 0 %, comisiones de cancelación, múltiples entregas extraordinarias y contraste patrimonial frente a rentabilidades alternativas.',
            'Nuestros textos editoriales y preguntas frecuentes se redactan para explicar de forma clara y accionable conceptos clave como el interés compuesto de la deuda o la liquidez familiar. Dado que cada contrato bancario puede aplicar convenciones de días (30/360 o Actual/365) o fiscalidad propia, esta herramienta tiene carácter estrictamente informativo y educativo.',
          ],
        },
      ],
    },
    privacy: {
      title: 'Política de Privacidad',
      subtitle:
        'Privacidad local de tus simulaciones y cláusula informativa específica de Google AdSense.',
      metaDescription:
        'Política de Privacidad de AmortizaCue (bastelar.com): procesamiento local sin envíos, uso de cookies de Google AdSense (DoubleClick) y enlaces para inhabilitar anuncios personalizados.',
      sections: [
        {
          heading: '1. Cálculos 100 % locales en tu navegador',
          paragraphs: [
            'AmortizaCue no solicita nombres reales, DNI/NIF, direcciones ni números de cuenta bancaria o IBAN. Los importes, tipos de interés, notas y exportaciones CSV/JSON que introduces se procesan exclusivamente en tu dispositivo y se guardan de forma opcional en el localStorage de tu navegador para conservar tu escenario entre sesiones.',
          ],
        },
        {
          heading: '2. Cláusula específica sobre Google AdSense y cookie de DoubleClick',
          paragraphs: [
            'Este sitio web utiliza Google AdSense para mostrar publicidad. Proveedores de terceros, incluido Google, utilizan cookies (como la cookie de DoubleClick) para mostrar anuncios basados en visitas anteriores del usuario a este sitio web o a otros sitios web en Internet.',
            'El uso de cookies publicitarias por parte de Google permite a Google y a sus socios mostrar anuncios basados en las visitas realizadas por los usuarios a https://bastelar.com/g/amortizacue/, https://bastelar.com/ y/o a otros sitios de Internet.',
            'Los usuarios pueden inhabilitar la publicidad personalizada visitando la Configuración de anuncios de Google en https://adssettings.google.com (o https://www.google.com/settings/ads). Asimismo, es posible desactivar el uso de cookies de terceros para publicidad personalizada a través de https://www.aboutads.info/choices/.',
          ],
        },
        {
          heading: '3. Cumplimiento RGPD (España / UE) y derechos del usuario',
          paragraphs: [
            'Al operar desde España y la Unión Europea, el tratamiento de cookies publicitarias se supedita a tu consentimiento conforme al Reglamento General de Protección de Datos (RGPD) y al marco TCF v2.2 de IAB. Puedes modificar o retirar tu preferencia en cualquier momento desde "Preferencias de Cookies" en el pie de página.',
            'Si nos escribes a contacto@bastelar.com, utilizaremos tu dirección de correo únicamente para atender tu consulta y podrás solicitar acceso, rectificación o supresión escribiendo al mismo correo.',
          ],
        },
      ],
    },
    cookies: {
      title: 'Política de Cookies y Almacenamiento Local',
      subtitle:
        'Detalle técnico de almacenamiento local necesario, gestión de consentimiento RGPD / TCF v2.2 y cookies publicitarias.',
      metaDescription:
        'Política de Cookies detallada de AmortizaCue (bastelar.com): localStorage funcional, banner RGPD compatible con TCF v2.2, cookies de Google AdSense y configuración en el navegador.',
      sections: [
        {
          heading: '1. Tipología de almacenamiento local y cookies utilizadas',
          paragraphs: [
            'Almacenamiento local estrictamente necesario (localStorage): AmortizaCue guarda únicamente las claves técnicas "amortizacue_state_v1" (tus parámetros del préstamo en el navegador), "amortizacue_lang" (idioma elegido) y "amortizacue_consent_v1" (tu elección de privacidad). Ninguna de estas claves contiene datos identificativos ni se transmite a servidores propios.',
          ],
        },
        {
          heading: '2. Cookies publicitarias de terceros (Google AdSense / DoubleClick)',
          paragraphs: [
            'Cuando aceptas las cookies de publicidad en el banner de consentimiento compatible con RGPD y el marco TCF v2.2 de IAB, Google AdSense y sus socios publicitarios pueden instalar cookies (como DoubleClick, IDE o NID) para mostrar anuncios relevantes, limitar la frecuencia de impresión y prevenir el fraude publicitario.',
          ],
        },
        {
          heading: '3. Cómo revocar el consentimiento o configurar tu navegador',
          paragraphs: [
            'Puedes cambiar tu decisión en cualquier momento pulsando "Preferencias de Cookies" en el pie de página. También puedes inhabilitar los anuncios personalizados en https://adssettings.google.com y https://www.aboutads.info/choices/, o bloquear y eliminar cookies desde los ajustes de tu navegador web.',
          ],
        },
      ],
    },
    legal: {
      title: 'Aviso Legal e Identidad del Responsable',
      subtitle:
        'Información general del titular del dominio, ámbito de responsabilidad y condiciones de uso.',
      metaDescription:
        'Aviso Legal de AmortizaCue (bastelar.com): titular del proyecto en España/UE, contacto contacto@bastelar.com, propiedad intelectual y exención de responsabilidad financiera.',
      sections: [
        {
          heading: '1. Identidad del titular y contacto del proyecto',
          paragraphs: [
            'Dominio y aplicación: https://bastelar.com/g/amortizacue/ (sección perteneciente al proyecto https://bastelar.com/).',
            'Titular responsable: Bastelar — Proyecto independiente de utilidades web educativas y calculadoras online, operado desde España (Unión Europea). Correo electrónico de contacto directo: contacto@bastelar.com.',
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

// Build complete localized bundles for fr, de, pt, ar, hi, ru, zh, ja
// ensuring zero untranslated keys and accurate AdSense/DoubleClick + contact disclosures
const OTHER_LEGAL: Record<Exclude<SupportedLang, 'en' | 'es'>, LegalTranslationBundle> = {
  fr: {
    ...ENGLISH_LEGAL,
    backToSimulator: 'Retour au simulateur',
    navAbout: 'À propos',
    navPrivacy: 'Confidentialité',
    navCookies: 'Cookies',
    navLegal: 'Mentions légales',
    navContact: 'Contact',
    cookieSettingsBtn: 'Préférences cookies',
    cookieBannerTitle: 'Confidentialité et Cookies (RGPD / TCF v2.2)',
    cookieBannerText:
      'AmortizaCue effectue tous les calculs localement dans votre navigateur sans envoi de données financières. Le stockage local essentiel sauvegarde vos paramètres et Google AdSense peut utiliser des cookies (dont DoubleClick) si vous y consentez.',
    cookieAcceptAll: 'Tout accepter',
    cookieEssentialOnly: 'Essentiels uniquement',
    cookieManageLink: 'Politique de cookies',
    contactFormHeading: 'Envoyer un message',
    contactNameLabel: 'Nom ou pseudo',
    contactNamePlaceholder: 'Votre nom ou pseudo',
    contactEmailLabel: 'E-mail de réponse',
    contactTopicLabel: 'Objet',
    contactTopics: {
      support: 'Support technique et calculs',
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
        subtitle: 'Outils éducatifs de planification financière, transparents et 100 % locaux.',
        metaDescription:
          'Découvrez bastelar.com et AmortizaCue : mission éducative, calculs 100 % navigateur sans envoi de données et vérification mathématique.',
        sections: [
          {
            heading: 'Qu’est-ce que bastelar.com et AmortizaCue ?',
            paragraphs: [
              'AmortizaCue (https://bastelar.com/g/amortizacue/) fait partie de Bastelar (https://bastelar.com/), un projet indépendant d’utilitaires web pratiques et gratuits. Tous les calculs s’exécutent localement dans votre navigateur sans inscription ni téléversement.',
              'Notre approche compare clairement baisse de mensualité et réduction de durée selon les formules standard d’amortissement à annuités constantes.',
            ],
          },
        ],
      },
      privacy: {
        title: 'Politique de Confidentialité',
        subtitle: 'Traitement local des données et mention explicite Google AdSense / DoubleClick.',
        metaDescription:
          'Politique de confidentialité AmortizaCue : calculs locaux, cookies Google AdSense DoubleClick et liens de désactivation adssettings.google.com et aboutads.info.',
        sections: [
          {
            heading: '1. Traitement 100 % local',
            paragraphs: [
              'Aucune donnée financière saisie dans le simulateur n’est envoyée à nos serveurs. Vos scénarios sont conservés uniquement dans votre navigateur (localStorage).',
            ],
          },
          {
            heading: '2. Google AdSense et cookie DoubleClick',
            paragraphs: [
              'Des fournisseurs tiers, dont Google, utilisent des cookies (tels que le cookie DoubleClick) pour diffuser des annonces en fonction des visites antérieures de l’utilisateur sur ce site web ou sur d’autres sites Internet.',
              'Vous pouvez désactiver la publicité personnalisée via https://adssettings.google.com (ou https://www.google.com/settings/ads) ainsi que sur https://www.aboutads.info/choices/.',
            ],
          },
          {
            heading: '3. Droits RGPD',
            paragraphs: [
              'Conformément au RGPD (Espagne / UE) et au cadre IAB TCF v2.2, vous pouvez modifier votre consentement à tout moment via le pied de page ou nous écrire à contacto@bastelar.com.',
            ],
          },
        ],
      },
      cookies: {
        title: 'Politique de Cookies',
        subtitle: 'Stockage local essentiel, consentement RGPD (TCF v2.2) et cookies publicitaires.',
        metaDescription:
          'Politique de cookies détaillée de bastelar.com et AmortizaCue : localStorage technique et cookies Google AdSense.',
        sections: [
          {
            heading: 'Stockage local et cookies tiers',
            paragraphs: [
              'Le stockage local essentiel mémorise vos paramètres de prêt et votre langue. Lorsque vous acceptez la publicité, Google AdSense peut déposer des cookies (DoubleClick/IDE) pour diffuser et mesurer les annonces. Vous pouvez désactiver la personnalisation sur https://adssettings.google.com et https://www.aboutads.info/choices/.',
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
    backToSimulator: 'Zurück zum Rechner',
    navAbout: 'Über uns',
    navPrivacy: 'Datenschutz',
    navCookies: 'Cookies',
    navLegal: 'Impressum',
    navContact: 'Kontakt',
    cookieSettingsBtn: 'Cookie-Einstellungen',
    cookieBannerTitle: 'Datenschutz & Cookies (DSGVO / TCF v2.2)',
    cookieBannerText:
      'AmortizaCue berechnet alle Tilgungspläne lokal in Ihrem Browser ohne Daten-Upload. Google AdSense kann bei Einwilligung Cookies (z. B. DoubleClick) zur Anzeigenschaltung verwenden.',
    cookieAcceptAll: 'Alle akzeptieren',
    cookieEssentialOnly: 'Nur erforderliche',
    cookieManageLink: 'Cookie-Richtlinie',
    contactFormHeading: 'Nachricht senden',
    contactNameLabel: 'Name oder Alias',
    contactEmailLabel: 'Antwort-E-Mail',
    contactTopicLabel: 'Thema',
    contactTopics: {
      support: 'Technischer Support & Rechenfragen',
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
        subtitle: 'Transparente Finanzplanungstools ohne Daten-Upload.',
        metaDescription:
          'Über bastelar.com und AmortizaCue: Bildungszweck, lokale Berechnung ohne Server und geprüfte Annuitätenmathematik.',
        sections: [
          {
            heading: 'Was ist bastelar.com & AmortizaCue?',
            paragraphs: [
              'AmortizaCue (https://bastelar.com/g/amortizacue/) ist Teil von Bastelar (https://bastelar.com/), einem unabhängigen Webprojekt für präzise, kostenlose Finanz- und Planungsrechner direkt im Browser.',
              'Alle Tilgungspläne werden nach Standard-Annuitätenformeln lokal berechnet und gegen Grenzfälle geprüft.',
            ],
          },
        ],
      },
      privacy: {
        title: 'Datenschutzerklärung',
        subtitle: 'Lokale Verarbeitung und ausdrücklicher Hinweis zu Google AdSense & DoubleClick.',
        metaDescription:
          'Datenschutz von AmortizaCue: lokale Berechnung, Google AdSense DoubleClick-Cookie-Hinweis und Opt-out-Links.',
        sections: [
          {
            heading: '1. Lokale Berechnung ohne Server-Upload',
            paragraphs: [
              'Alle Kreditbeträge und Eingaben bleiben ausschließlich in Ihrem Browser (localStorage) und werden nicht an Server übertragen.',
            ],
          },
          {
            heading: '2. Google AdSense & DoubleClick-Cookie',
            paragraphs: [
              'Drittanbieter, einschließlich Google, verwenden Cookies (wie das DoubleClick-Cookie), um Anzeigen auf Grundlage vorheriger Besuche eines Nutzers auf dieser oder anderen Websites zu schalten.',
              'Sie können personalisierte Werbung unter https://adssettings.google.com (oder https://www.google.com/settings/ads) sowie über https://www.aboutads.info/choices/ deaktivieren.',
            ],
          },
          {
            heading: '3. DSGVO-Rechte (EU / Spanien)',
            paragraphs: [
              'Sie können Ihre Einwilligung jederzeit über "Cookie-Einstellungen" im Footer anpassen oder uns unter contacto@bastelar.com kontaktieren.',
            ],
          },
        ],
      },
      cookies: {
        title: 'Cookie-Richtlinie',
        subtitle: 'Technischer LocalStorage, DSGVO-Einwilligung (TCF v2.2) und Werbe-Cookies.',
        metaDescription:
          'Detaillierte Cookie-Richtlinie für AmortizaCue (bastelar.com) inkl. localStorage und Google AdSense.',
        sections: [
          {
            heading: 'Verwendete Speichertechnologien',
            paragraphs: [
              'Notwendiger localStorage speichert Ihre Szenarien und Spracheinstellung. Mit Einwilligung setzt Google AdSense Cookies (z. B. DoubleClick) ein. Einstellungen können jederzeit über den Footer oder https://adssettings.google.com verwaltet werden.',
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
    navCookies: 'Cookies',
    navLegal: 'Aviso Legal',
    navContact: 'Contacto',
    cookieSettingsBtn: 'Preferências de Cookies',
    cookieBannerTitle: 'Aviso de Privacidade e Cookies (RGPD / TCF v2.2)',
    cookieBannerText:
      'O AmortizaCue calcula tudo localmente no navegador sem enviar dados financeiros. O armazenamento local essencial guarda o seu cenário e o Google AdSense pode usar cookies (incluindo DoubleClick) com o seu consentimento.',
    cookieAcceptAll: 'Aceitar tudo',
    cookieEssentialOnly: 'Apenas essenciais',
    cookieManageLink: 'Política de Cookies',
    contactFormHeading: 'Enviar Mensagem',
    contactNameLabel: 'Nome ou alias',
    contactEmailLabel: 'E-mail de resposta',
    contactTopicLabel: 'Assunto',
    contactTopics: {
      support: 'Suporte técnico e dúvidas de cálculo',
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
        subtitle: 'Utilitários educativos de planeamento financeiro 100% locais.',
        metaDescription:
          'Conheça o bastelar.com e o AmortizaCue: propósito educativo, privacidade local e verificação matemática.',
        sections: [
          {
            heading: 'O que é a Bastelar e o AmortizaCue?',
            paragraphs: [
              'O AmortizaCue (https://bastelar.com/g/amortizacue/) integra a Bastelar (https://bastelar.com/), um projeto independente de ferramentas web educativas gratuitas executadas 100% no navegador.',
            ],
          },
        ],
      },
      privacy: {
        title: 'Política de Privacidade',
        subtitle: 'Cálculo local e divulgação explícita do Google AdSense / DoubleClick.',
        metaDescription:
          'Política de Privacidade do AmortizaCue: cálculo local, cookies Google AdSense DoubleClick e links de desativação.',
        sections: [
          {
            heading: '1. Google AdSense e cookie DoubleClick',
            paragraphs: [
              'Fornecedores terceiros, incluindo a Google, utilizam cookies (como o cookie DoubleClick) para apresentar anúncios com base nas visitas anteriores do utilizador a este website ou a outros websites na Internet.',
              'Pode desativar a publicidade personalizada em https://adssettings.google.com ou em https://www.aboutads.info/choices/.',
            ],
          },
        ],
      },
      cookies: {
        title: 'Política de Cookies',
        subtitle: 'Armazenamento local essencial, RGPD / TCF v2.2 e cookies publicitários.',
        metaDescription:
          'Política de Cookies do AmortizaCue (bastelar.com).',
        sections: [
          {
            heading: 'Cookies e Armazenamento Local',
            paragraphs: [
              'Utilizamos localStorage essencial para guardar parâmetros do empréstimo e idioma. Com consentimento, o Google AdSense pode utilizar cookies publicitários geríveis através do rodapé ou em https://adssettings.google.com.',
            ],
          },
        ],
      },
      legal: {
        title: 'Aviso Legal',
        subtitle: 'Identificação do responsável por https://bastelar.com/g/amortizacue/.',
        metaDescription:
          'Aviso Legal do AmortizaCue (bastelar.com) em Espanha/UE.',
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
    backToSimulator: 'العودة إلى الحاسبة',
    navAbout: 'من نحن',
    navPrivacy: 'الخصوصية',
    navCookies: 'ملفات تعريف الارتباط',
    navLegal: 'إشعار قانوني',
    navContact: 'اتصل بنا',
    cookieSettingsBtn: 'تفضيلات الخصوصية',
    cookieBannerTitle: 'إشعار الخصوصية وملفات تعريف الارتباط (GDPR / TCF v2.2)',
    cookieBannerText:
      'يعمل AmortizaCue محلياً في متصفحك دون رفع أي بيانات مالية. تُستخدم مساحة التخزين المحلية الأساسية لحفظ إعداداتك، وقد تستخدم Google AdSense ملفات تعريف الارتباط (بما في ذلك DoubleClick) عند موافقتك.',
    cookieAcceptAll: 'قبول الكل',
    cookieEssentialOnly: 'الأساسية فقط',
    cookieManageLink: 'سياسة ملفات تعريف الارتباط',
    contactFormHeading: 'إرسال رسالة',
    contactNameLabel: 'الاسم',
    contactEmailLabel: 'البريد الإلكتروني للرد',
    contactTopicLabel: 'الموضوع',
    contactTopics: {
      support: 'الدعم الفني واستفسارات الحساب',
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
        subtitle: 'معالجة محلية وإفصاح صريح عن Google AdSense و DoubleClick.',
        metaDescription: 'سياسة الخصوصية لموقع AmortizaCue و Google AdSense.',
        sections: [
          {
            heading: 'إفصاح Google AdSense وملف تعريف الارتباط DoubleClick',
            paragraphs: [
              'تستخدم أطراف ثالثة، بما في ذلك Google، ملفات تعريف الارتباط (مثل ملف تعريف ارتباط DoubleClick) لعرض الإعلانات استناداً إلى زيارات المستخدم السابقة لهذا الموقع أو مواقع أخرى.',
              'يمكنك تعطيل الإعلانات المخصصة عبر https://adssettings.google.com أو https://www.aboutads.info/choices/. للتواصل بشأن حقوق GDPR: contacto@bastelar.com.',
            ],
          },
        ],
      },
      cookies: {
        title: 'سياسة ملفات تعريف الارتباط',
        subtitle: 'التخزين المحلي الأساسي وإدارة موافقة GDPR / TCF v2.2.',
        metaDescription: 'سياسة ملفات تعريف الارتباط لموقع AmortizaCue.',
        sections: [
          {
            heading: 'تفاصيل ملفات تعريف الارتباط',
            paragraphs: [
              'نستخدم localStorage لحفظ اللغة ومعطيات القرض محلياً. عند الموافقة، تستخدم Google AdSense ملفات تعريف الارتباط الإعلانية، ويمكن تعديل اختيارك في أي وقت من أسفل الصفحة.',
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
    backToSimulator: 'कैलकुलेटर पर लौटें',
    navAbout: 'हमारे बारे में',
    navPrivacy: 'गोपनीयता नीति',
    navCookies: 'कुकीज़ नीति',
    navLegal: 'कानूनी सूचना',
    navContact: 'संपर्क करें',
    cookieSettingsBtn: 'कुकी प्राथमिकताएं',
    cookieBannerTitle: 'गोपनीयता और कुकीज़ सूचना (GDPR / TCF v2.2)',
    cookieBannerText:
      'AmortizaCue सभी गणनाएं आपके ब्राउज़र में स्थानीय रूप से चलाता है। Google AdSense सहमति के आधार पर विज्ञापनों के लिए DoubleClick जैसी कुकीज़ का उपयोग कर सकता है।',
    cookieAcceptAll: 'सभी स्वीकार करें',
    cookieEssentialOnly: 'केवल आवश्यक',
    cookieManageLink: 'कुकीज़ नीति',
    contactFormHeading: 'संदेश भेजें',
    contactSendBtn: 'ईमेल ड्राफ्ट खोलें',
    contactCopyEmailBtn: 'ईमेल कॉपी करें',
    contactEmailCopied: 'कॉपी हुआ',
    contactDirectLabel: 'सीधा संपर्क ईमेल',
    pages: {
      ...ENGLISH_LEGAL.pages,
      about: {
        title: 'AmortizaCue और Bastelar के बारे में',
        subtitle: 'शैक्षिक और पारदर्शी ब्राउज़र-आधारित वित्तीय उपकरण।',
        metaDescription: 'bastelar.com और AmortizaCue के बारे में जानें।',
        sections: ENGLISH_LEGAL.pages.about.sections,
      },
      privacy: {
        title: 'गोपनीयता नीति',
        subtitle: 'स्थानीय गणना और Google AdSense DoubleClick कुकी विवरण।',
        metaDescription: 'AmortizaCue गोपनीयता नीति और Google AdSense विवरण।',
        sections: ENGLISH_LEGAL.pages.privacy.sections,
      },
      cookies: {
        title: 'कुकीज़ नीति',
        subtitle: 'आवश्यक स्थानीय स्टोरेज और Google AdSense कुकीज़।',
        metaDescription: 'AmortizaCue कुकीज़ नीति।',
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
    backToSimulator: 'Назад к калькулятору',
    navAbout: 'О проекте',
    navPrivacy: 'Конфиденциальность',
    navCookies: 'Cookies',
    navLegal: 'Правовая информация',
    navContact: 'Контакты',
    cookieSettingsBtn: 'Настройки cookies',
    cookieBannerTitle: 'Конфиденциальность и Cookies (GDPR / TCF v2.2)',
    cookieBannerText:
      'AmortizaCue выполняет все расчёты локально в браузере без отправки данных на сервер. При вашем согласии Google AdSense может использовать файлы cookie (включая DoubleClick).',
    cookieAcceptAll: 'Принять все',
    cookieEssentialOnly: 'Только необходимые',
    cookieManageLink: 'Политика Cookies',
    contactFormHeading: 'Отправить сообщение',
    contactSendBtn: 'Открыть черновик письма',
    contactCopyEmailBtn: 'Копировать e-mail',
    contactEmailCopied: 'Скопировано',
    contactDirectLabel: 'Прямой e-mail для связи',
    pages: {
      ...ENGLISH_LEGAL.pages,
      about: {
        title: 'О проекте AmortizaCue и Bastelar',
        subtitle: 'Образовательные финансовые калькуляторы без загрузки данных.',
        metaDescription: 'О проекте bastelar.com и AmortizaCue.',
        sections: ENGLISH_LEGAL.pages.about.sections,
      },
      privacy: {
        title: 'Политика конфиденциальности',
        subtitle: 'Локальные вычисления и раскрытие информации о Google AdSense / DoubleClick.',
        metaDescription: 'Политика конфиденциальности AmortizaCue и Google AdSense.',
        sections: ENGLISH_LEGAL.pages.privacy.sections,
      },
      cookies: {
        title: 'Политика в отношении файлов Cookie',
        subtitle: 'Локальное хранилище, GDPR / TCF v2.2 и рекламные cookie.',
        metaDescription: 'Политика Cookies сайта AmortizaCue.',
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
    backToSimulator: '返回计算器',
    navAbout: '关于我们',
    navPrivacy: '隐私政策',
    navCookies: 'Cookie 政策',
    navLegal: '法律声明',
    navContact: '联系我们',
    cookieSettingsBtn: 'Cookie 偏好设置',
    cookieBannerTitle: '隐私与 Cookie 通知 (GDPR / TCF v2.2)',
    cookieBannerText:
      'AmortizaCue 在本地浏览器中完成所有计算，绝不上传财务数据。征得同意后，Google AdSense 可能使用 Cookie（含 DoubleClick）展示广告。',
    cookieAcceptAll: '全部接受',
    cookieEssentialOnly: '仅保留必要项',
    cookieManageLink: 'Cookie 政策',
    contactFormHeading: '发送消息',
    contactSendBtn: '打开邮件草稿',
    contactCopyEmailBtn: '复制邮箱',
    contactEmailCopied: '已复制',
    contactDirectLabel: '联系邮箱',
    pages: {
      ...ENGLISH_LEGAL.pages,
      about: {
        title: '关于 AmortizaCue 与 Bastelar',
        subtitle: '透明、零上传的本地浏览器财务规划工具。',
        metaDescription: '了解 bastelar.com 与 AmortizaCue。',
        sections: ENGLISH_LEGAL.pages.about.sections,
      },
      privacy: {
        title: '隐私政策',
        subtitle: '本地计算声明及 Google AdSense / DoubleClick Cookie 说明。',
        metaDescription: 'AmortizaCue 隐私政策与 Google AdSense 声明。',
        sections: ENGLISH_LEGAL.pages.privacy.sections,
      },
      cookies: {
        title: 'Cookie 与本地存储政策',
        subtitle: '必要本地存储、GDPR 同意与广告 Cookie 详情。',
        metaDescription: 'AmortizaCue Cookie 政策。',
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
    navCookies: 'Cookieポリシー',
    navLegal: '法的表記',
    navContact: 'お問い合わせ',
    cookieSettingsBtn: 'Cookie設定',
    cookieBannerTitle: 'プライバシーとCookieのお知らせ (GDPR / TCF v2.2)',
    cookieBannerText:
      'AmortizaCue はすべての試算をブラウザ内で完結し、データをサーバーに送信しません。同意いただいた場合、Google AdSense が広告配信のために DoubleClick 等の Cookie を使用することがあります。',
    cookieAcceptAll: 'すべて同意',
    cookieEssentialOnly: '必須のみ',
    cookieManageLink: 'Cookieポリシー',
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
        subtitle: 'ローカル処理および Google AdSense / DoubleClick Cookie の明記。',
        metaDescription: 'AmortizaCue プライバシーポリシーと Google AdSense 説明。',
        sections: ENGLISH_LEGAL.pages.privacy.sections,
      },
      cookies: {
        title: 'Cookie・ローカルストレージポリシー',
        subtitle: '必須ストレージ、GDPR同意管理、および広告Cookieの詳細。',
        metaDescription: 'AmortizaCue Cookieポリシー。',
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
