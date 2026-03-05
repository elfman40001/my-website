
import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const translations = {
  en: {
    // Navigation
    nav: {
      home: 'Home',
      services: 'Services',
      portfolio: 'Portfolio',
      companyProfile: 'Company Profile',
      contact: 'Contact',
      language: 'AR'
    },
    // Home Page
    home: {
      title: 'SDT Media - Prestigious Production',
      metaDescription: 'Transforming visionary concepts into tangible realities through the power of cinematic storytelling.',
      heroHeading: 'Prestigious Production. Excellence in Impact.',
      heroSubheading: 'Transforming visionary concepts into tangible realities through the power of cinematic storytelling.',
      ctaButton: 'Explore Our Work'
    },
    // Services Page
    services: {
      title: 'Our Services - SDT Media',
      metaDescription: 'Discover our comprehensive media production and consultancy services.',
      pageHeading: 'Our Services',
      pageSubheading: 'Comprehensive solutions for your media and production needs',
      service1: {
        title: 'Media Consultancy & Business Development',
        description: 'Strategic guidance and business development solutions to elevate your media presence and achieve sustainable growth.'
      },
      service2: {
        title: 'Strategic Visual Reporting',
        description: 'Compelling visual narratives that communicate complex stories with clarity and impact.'
      },
      service3: {
        title: 'Cinematic Documentaries',
        description: 'Award-worthy documentaries that capture authentic stories and create lasting emotional connections.'
      },
      service4: {
        title: 'Creative Content & Animation',
        description: 'Innovative content creation and stunning animations that bring your ideas to life.'
      },
      service5: {
        title: 'Branding & Advertising',
        description: 'Strategic branding and advertising campaigns that resonate with your target audience.'
      },
      service6: {
        title: 'Media Management & Summits',
        description: 'Professional event management and summit coordination for impactful media experiences.'
      }
    },
    // Portfolio Page
    portfolio: {
      title: 'Portfolio - SDT Media',
      metaDescription: 'Explore our portfolio of successful projects with leading organizations.',
      pageHeading: 'Our Portfolio',
      pageSubheading: 'Trusted by leading organizations across sectors',
      filters: {
        all: 'All Projects',
        ngo: 'NGOs & Foundations',
        corporate: 'Corporate & Tech',
        banking: 'Banking & Financial'
      },
      projects: [
        // NGOs
        {
          id: 'sfcg',
          category: 'ngo',
          heading: 'SFCG',
          date: 'September 2025',
          description: 'On the occasion of the International Day of Peace, we collaborated closely with SFCG to translate their vision of resilience and hope into a compelling visual narrative. Through strategic planning and human-centered storytelling, we crafted a cinematic piece that amplifies global peace-building efforts.'
        },
        {
          id: 'islamic-relief',
          category: 'ngo',
          heading: 'Islamic Relief & Ethar Relief',
          date: 'September 2025',
          description: 'In partnership with Islamic Relief and Ethar Relief, we engineered a comprehensive visual report documenting the emergency food distribution mission in Kassala State. We showcased the delivery of vital aid to over 14,000 individuals, demonstrating humanitarian resilience and logistical excellence.'
        },
        {
          id: 'sos',
          category: 'ngo',
          heading: "SOS Children's Villages",
          date: 'January 2026',
          description: 'Committed to child protection protocols, we designed a visual storytelling strategy showcasing success stories in education and safe spaces in Kassala. We delivered strategic reports reflecting SOS programs\' impact while strictly preserving children\'s dignity.'
        },
        {
          id: 'alight',
          category: 'ngo',
          heading: 'Alight',
          date: 'November 2025',
          description: 'We innovated a media approach highlighting the human impact of hospital rehabilitation and WASH projects. We transformed field achievements into strategic visual documentation to support developmental solutions.'
        },
        {
          id: 'brdo',
          category: 'ngo',
          heading: 'BRDO',
          date: 'November 2025',
          description: 'We conducted a deep contextual analysis to develop a sensitive and effective media approach, resulting in a profound visual narrative highlighting coexistence values.'
        },
        {
          id: 'practical-action',
          category: 'ngo',
          heading: 'Practical Action',
          date: 'November 2025',
          description: 'We developed an intelligent motion graphics explainer as a guide for tender procedures, optimizing organizational resources and transparency.'
        },
        // Corporate
        {
          id: 'e-connect',
          category: 'corporate',
          heading: 'E-Connect',
          date: 'August 2025',
          description: 'We produced a \'Brand Anthem\' to global standards, collaborating with elite vocalists and world-class studios to reinforce the company\'s digital leadership.'
        },
        {
          id: 'sudanturk',
          category: 'corporate',
          heading: 'SudanTürk',
          date: 'Strategic Partnership',
          description: 'As a strategic partner, we engineer their market presence by developing visual identity and marketing content that aligns with their architectural philosophy.'
        },
        {
          id: 'kassala-farm',
          category: 'corporate',
          heading: 'Kassala Farm',
          date: 'Since January 2025',
          description: 'We craft the media narrative for \'Future Feed Factory\' and \'Omak Chicken,\' highlighting production scale and food security strategy.'
        },
        {
          id: 'tarco',
          category: 'corporate',
          heading: 'Tarco Cargo Services',
          date: 'December 2025',
          description: 'We executed a strategic project to build high-quality visual assets for logistics operations, serving as the cornerstone for future campaigns.'
        },
        {
          id: 'mato-green',
          category: 'corporate',
          heading: 'Mato Green Agricultural',
          date: 'July 2025',
          description: 'We integrated investment vision with creative excellence, establishing a comprehensive media library and producing a premium commercial.'
        },
        // Banking
        {
          id: 'bok',
          category: 'banking',
          heading: 'Bank of Khartoum',
          date: 'March 2025',
          description: 'We provided strategic media management for the \'Development Partners Conference,\' transforming the event into powerful visual messages.'
        },
        {
          id: 'faisal-bank',
          category: 'banking',
          heading: 'Faisal Islamic Bank',
          date: 'March 2025',
          description: 'We provided strategic documentation for the Unified Electronic Payment Platform Summit, highlighting the bank\'s role in digital financial transformation.'
        }
      ]
    },
    // Company Profile Page
    companyProfile: {
      title: 'Company Profile - SDT Media',
      metaDescription: 'Learn about our path to excellence and our proven production process.',
      pageHeading: 'The Path to Excellence',
      pageSubheading: 'Our proven process for delivering exceptional results',
      step1: {
        title: 'Insights',
        description: 'Deep research and analysis to understand your vision, audience, and objectives.'
      },
      step2: {
        title: 'Concept',
        description: 'Creative development and strategic planning to craft compelling narratives.'
      },
      step3: {
        title: 'Execution',
        description: 'Professional production and delivery of high-quality content that exceeds expectations.'
      }
    },
    // Contact Page
    contact: {
      title: 'Contact Us - SDT Media',
      metaDescription: 'Get in touch with SDT Media for your media production needs.',
      pageHeading: 'Get In Touch',
      pageSubheading: 'Let\'s discuss how we can bring your vision to life',
      formName: 'Name',
      formEmail: 'Email',
      formMessage: 'Message',
      formSubmit: 'Send Message',
      contactInfo: 'Contact Information',
      email: 'Email',
      phone: 'Phone',
      location: 'Location',
      locationValue: 'Kassala, Sudan',
      successMessage: 'Message sent successfully! We\'ll get back to you soon.',
      errorMessage: 'Failed to send message. Please try again.'
    },
    // Footer
    footer: {
      tagline: 'Prestigious Production. Excellence in Impact.',
      contactHeading: 'Contact Us',
      followHeading: 'Follow Us',
      copyright: '© 2026 SDT Media. All rights reserved.'
    }
  },
  ar: {
    // Navigation
    nav: {
      home: 'الرئيسية',
      services: 'الخدمات',
      portfolio: 'أعمالنا',
      companyProfile: 'ملف الشركة',
      contact: 'اتصل بنا',
      language: 'EN'
    },
    // Home Page
    home: {
      title: 'إس دي تي ميديا - إنتاج مرموق',
      metaDescription: 'تحويل المفاهيم الرؤيوية إلى حقائق ملموسة من خلال قوة السرد السينمائي.',
      heroHeading: 'إنتاج مرموق. تميز في التأثير.',
      heroSubheading: 'تحويل المفاهيم الرؤيوية إلى حقائق ملموسة من خلال قوة السرد السينمائي.',
      ctaButton: 'استكشف أعمالنا'
    },
    // Services Page
    services: {
      title: 'خدماتنا - إس دي تي ميديا',
      metaDescription: 'اكتشف خدماتنا الشاملة في الإنتاج الإعلامي والاستشارات.',
      pageHeading: 'خدماتنا',
      pageSubheading: 'حلول شاملة لاحتياجاتك الإعلامية والإنتاجية',
      service1: {
        title: 'الاستشارات الإعلامية وتطوير الأعمال',
        description: 'إرشادات استراتيجية وحلول تطوير الأعمال لرفع مستوى حضورك الإعلامي وتحقيق النمو المستدام.'
      },
      service2: {
        title: 'التقارير المرئية الاستراتيجية',
        description: 'سرديات بصرية مقنعة تنقل القصص المعقدة بوضوح وتأثير.'
      },
      service3: {
        title: 'الأفلام الوثائقية السينمائية',
        description: 'أفلام وثائقية جديرة بالجوائز تلتقط القصص الأصيلة وتخلق روابط عاطفية دائمة.'
      },
      service4: {
        title: 'المحتوى الإبداعي والرسوم المتحركة',
        description: 'إنشاء محتوى مبتكر ورسوم متحركة مذهلة تحيي أفكارك.'
      },
      service5: {
        title: 'العلامات التجارية والإعلان',
        description: 'حملات العلامات التجارية والإعلان الاستراتيجية التي تتردد صداها مع جمهورك المستهدف.'
      },
      service6: {
        title: 'إدارة الإعلام والقمم',
        description: 'إدارة احترافية للفعاليات وتنسيق القمم لتجارب إعلامية مؤثرة.'
      }
    },
    // Portfolio Page
    portfolio: {
      title: 'أعمالنا - إس دي تي ميديا',
      metaDescription: 'استكشف محفظة مشاريعنا الناجحة مع المنظمات الرائدة.',
      pageHeading: 'أعمالنا',
      pageSubheading: 'موثوق بنا من قبل المنظمات الرائدة عبر القطاعات',
      filters: {
        all: 'جميع المشاريع',
        ngo: 'المنظمات غير الحكومية',
        corporate: 'الشركات والتكنولوجيا',
        banking: 'القطاع المصرفي والمالي'
      },
      projects: [
        // NGOs
        {
          id: 'sfcg',
          category: 'ngo',
          heading: 'البحث عن أرضية مشتركة (SFCG)',
          date: 'سبتمبر 2025',
          description: 'بمناسبة اليوم الدولي للسلام، تعاونا بشكل وثيق مع منظمة البحث عن أرضية مشتركة لترجمة رؤيتهم للمرونة والأمل إلى سرد بصري مقنع. من خلال التخطيط الاستراتيجي والسرد القصصي المتمحور حول الإنسان، صممنا عملاً سينمائياً يعزز جهود بناء السلام العالمية.'
        },
        {
          id: 'islamic-relief',
          category: 'ngo',
          heading: 'الإغاثة الإسلامية وإيثار للإغاثة',
          date: 'سبتمبر 2025',
          description: 'بالشراكة مع الإغاثة الإسلامية وإيثار للإغاثة، صممنا تقريراً مرئياً شاملاً يوثق مهمة توزيع الغذاء الطارئة في ولاية كسلا. عرضنا إيصال المساعدات الحيوية لأكثر من 14,000 فرد، مما يبرز المرونة الإنسانية والتميز اللوجستي.'
        },
        {
          id: 'sos',
          category: 'ngo',
          heading: 'قرى الأطفال SOS',
          date: 'يناير 2026',
          description: 'التزاماً ببروتوكولات حماية الطفل، صممنا استراتيجية سرد قصصي مرئي تعرض قصص النجاح في التعليم والمساحات الآمنة في كسلا. قدمنا تقارير استراتيجية تعكس تأثير برامج SOS مع الحفاظ التام على كرامة الأطفال.'
        },
        {
          id: 'alight',
          category: 'ngo',
          heading: 'ألايت (Alight)',
          date: 'نوفمبر 2025',
          description: 'ابتكرنا نهجاً إعلامياً يسلط الضوء على التأثير الإنساني لإعادة تأهيل المستشفيات ومشاريع المياه والصرف الصحي. حولنا الإنجازات الميدانية إلى توثيق مرئي استراتيجي لدعم الحلول التنموية.'
        },
        {
          id: 'brdo',
          category: 'ngo',
          heading: 'منظمة بناء (BRDO)',
          date: 'نوفمبر 2025',
          description: 'أجرينا تحليلاً سياقياً عميقاً لتطوير نهج إعلامي حساس وفعال، مما أدى إلى سرد بصري عميق يسلط الضوء على قيم التعايش.'
        },
        {
          id: 'practical-action',
          category: 'ngo',
          heading: 'العمل العملي (Practical Action)',
          date: 'نوفمبر 2025',
          description: 'طورنا فيديو موشن جرافيك ذكي كدليل لإجراءات العطاءات، مما أدى إلى تحسين موارد المنظمة وتعزيز الشفافية.'
        },
        // Corporate
        {
          id: 'e-connect',
          category: 'corporate',
          heading: 'إي-كونكت (E-Connect)',
          date: 'أغسطس 2025',
          description: 'أنتجنا "نشيد العلامة التجارية" بمعايير عالمية، بالتعاون مع نخبة من المنشدين واستوديوهات عالمية لتعزيز الريادة الرقمية للشركة.'
        },
        {
          id: 'sudanturk',
          category: 'corporate',
          heading: 'سودان ترك (SudanTürk)',
          date: 'شراكة استراتيجية',
          description: 'كشريك استراتيجي، نصمم حضورهم في السوق من خلال تطوير الهوية البصرية والمحتوى التسويقي الذي يتماشى مع فلسفتهم المعمارية.'
        },
        {
          id: 'kassala-farm',
          category: 'corporate',
          heading: 'مزرعة كسلا',
          date: 'منذ يناير 2025',
          description: 'نصيغ السرد الإعلامي لـ "مصنع أعلاف المستقبل" و "دجاج أوماك"، مع تسليط الضوء على حجم الإنتاج واستراتيجية الأمن الغذائي.'
        },
        {
          id: 'tarco',
          category: 'corporate',
          heading: 'تاركو لخدمات الشحن',
          date: 'ديسمبر 2025',
          description: 'نفذنا مشروعاً استراتيجياً لبناء أصول مرئية عالية الجودة للعمليات اللوجستية، لتكون بمثابة حجر الزاوية للحملات المستقبلية.'
        },
        {
          id: 'mato-green',
          category: 'corporate',
          heading: 'ماتو الخضراء الزراعية',
          date: 'يوليو 2025',
          description: 'دمجنا الرؤية الاستثمارية مع التميز الإبداعي، وأسسنا مكتبة إعلامية شاملة وأنتجنا إعلاناً تجارياً متميزاً.'
        },
        // Banking
        {
          id: 'bok',
          category: 'banking',
          heading: 'بنك الخرطوم',
          date: 'مارس 2025',
          description: 'قدمنا إدارة إعلامية استراتيجية لـ "مؤتمر شركاء التنمية"، محولين الحدث إلى رسائل مرئية قوية.'
        },
        {
          id: 'faisal-bank',
          category: 'banking',
          heading: 'بنك فيصل الإسلامي',
          date: 'مارس 2025',
          description: 'قدمنا توثيقاً استراتيجياً لقمة منصة الدفع الإلكتروني الموحدة، مع تسليط الضوء على دور البنك في التحول المالي الرقمي.'
        }
      ]
    },
    // Company Profile Page
    companyProfile: {
      title: 'ملف الشركة - إس دي تي ميديا',
      metaDescription: 'تعرف على طريقنا نحو التميز وعملية الإنتاج المثبتة لدينا.',
      pageHeading: 'الطريق إلى التميز',
      pageSubheading: 'عمليتنا المثبتة لتقديم نتائج استثنائية',
      step1: {
        title: 'الرؤى',
        description: 'بحث وتحليل عميق لفهم رؤيتك وجمهورك وأهدافك.'
      },
      step2: {
        title: 'المفهوم',
        description: 'التطوير الإبداعي والتخطيط الاستراتيجي لصياغة سرديات مقنعة.'
      },
      step3: {
        title: 'التنفيذ',
        description: 'إنتاج احترافي وتسليم محتوى عالي الجودة يتجاوز التوقعات.'
      }
    },
    // Contact Page
    contact: {
      title: 'اتصل بنا - إس دي تي ميديا',
      metaDescription: 'تواصل مع إس دي تي ميديا لاحتياجاتك في الإنتاج الإعلامي.',
      pageHeading: 'تواصل معنا',
      pageSubheading: 'دعنا نناقش كيف يمكننا تحقيق رؤيتك',
      formName: 'الاسم',
      formEmail: 'البريد الإلكتروني',
      formMessage: 'الرسالة',
      formSubmit: 'إرسال الرسالة',
      contactInfo: 'معلومات الاتصال',
      email: 'البريد الإلكتروني',
      phone: 'الهاتف',
      location: 'الموقع',
      locationValue: 'كسلا، السودان',
      successMessage: 'تم إرسال الرسالة بنجاح! سنعود إليك قريباً.',
      errorMessage: 'فشل إرسال الرسالة. يرجى المحاولة مرة أخرى.'
    },
    // Footer
    footer: {
      tagline: 'إنتاج مرموق. تميز في التأثير.',
      contactHeading: 'اتصل بنا',
      followHeading: 'تابعنا',
      copyright: '© 2026 إس دي تي ميديا. جميع الحقوق محفوظة.'
    }
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    document.documentElement.lang = language;
    document.body.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'ar' : 'en');
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
