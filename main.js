/* ==========================================================================
   Portfolio Interactive Engine — Mohamed Rezk Mohamed (Angular Front-end)
   Bilingual AR/EN (RTL/LTR), Dark/Light Mode, Motion & CV Showcase
   ========================================================================== */

const TRANSLATIONS = {
  ar: {
    pageTitle: 'محمد رزق محمد | مطور واجهات أمامية (Angular)',
    'brand.name': 'محمد رزق محمد',
    'brand.role': 'Front-end Developer (Angular)',
    'nav.home': 'الرئيسية',
    'nav.journey': 'الخبرات والتعلم',
    'nav.skills': 'المهارات',
    'nav.projects': 'المشاريع',
    'nav.contact': 'تواصل معي',
    'hero.status': 'مطور Angular • خبرة عامين في بناء تطبيقات الويب',
    'hero.greeting': 'أهلاً بك، أنا',
    'hero.name': 'محمد رزق محمد',
    'hero.rolePrefix': 'أتخصص في تطوير الويب كـ',
    'hero.bio':
      'مطور واجهات أمامية متخصص في Angular بخبرة سنتين في بناء تطبيقات متجاوبة لمنصات الخدمات الرياضية، أنظمة إدارة المستندات القضائية، تقييم المواقع، والتجارة الإلكترونية، مع دعم كامل للواجهات ثنائية اللغة (RTL/LTR) والوضع الداكن.',
    'hero.ctaProjects': 'استعرض مشاريعي',
    'hero.ctaContact': 'تواصل معي',
    'hero.floatingMotion': 'RTL / LTR & i18n',
    'stats.years': 'سنوات خبرة',
    'stats.projects': 'مشاريع ومنصات',
    'stats.tech': 'تقنية وأداة',
    'journey.tag': 'المسيرة العملية والتعليمية',
    'journey.title': 'خبراتي ورحلة التعلم',
    'journey.subtitle':
      'خط زمني يوثق خبراتي العملية في بناء أنظمة حقيقية في مصر والإمارات والسعودية، بالإضافة إلى التعليم والتدريب والعمل التطوعي.',
    'skills.tag': 'الترسانة التقنية',
    'skills.title': 'المهارات والتقنيات',
    'skills.subtitle':
      'التقنيات ولغات البرمجة وأدوات إدارة الحالة وتصميم الواجهات التي أستخدمها يومياً في المشاريع الإنتاجية.',
    'skills.filterAll': 'الكل',
    'skills.filterFrameworks': 'Angular والواجهات',
    'skills.filterCore': 'اللغات والأساسيات',
    'skills.filterTools': 'إدارة الحالة والأدوات',
    'projects.tag': 'أعمالي ومنصاتي',
    'projects.title': 'المشاريع والمنصات التي طورتها',
    'projects.subtitle':
      'مجموعة من المنصات الإنتاجية للشركات والمشاريع الشخصية التي تعكس خبرتي في Angular وتجربة المستخدم. اضغط على أي مشروع للتفاصيل.',
    'projects.filterAll': 'جميع المشاريع',
    'projects.filterWork': 'منصات العمل',
    'projects.filterPersonal': 'مشاريع شخصية',
    'projects.viewDetails': 'تفاصيل المشروع',
    'projects.liveDemo': 'معاينة / رابط',
    'projects.sourceCode': 'GitHub',
    'projects.learnedTitle': 'الدور وما تم تنفيذه وتعلمه',
    'projects.featuresTitle': 'أبرز المهام والمميزات',
    'projects.techTitle': 'التقنيات المستخدمة',
    'contact.tag': 'لنعمل معاً',
    'contact.title': 'هل تبحث عن مطور Angular لمشروعك القادم؟',
    'contact.desc':
      'يسعدني دائماً التواصل ومناقشة فرص العمل، المشاريع الحرة، أو بناء واجهات ويب احترافية وسريعة. يمكنك التواصل معي مباشرة عبر الهاتف أو البريد أو النموذج.',
    'contact.emailLabel': 'البريد الإلكتروني',
    'contact.phoneLabel': 'رقم الهاتف / واتساب',
    'contact.locationLabel': 'الموقع',
    'contact.locationValue': 'بنها، القليوبية، مصر',
    'contact.formName': 'الاسم الكامل',
    'contact.formNamePh': 'اكتب اسمك هنا...',
    'contact.formEmail': 'البريد الإلكتروني',
    'contact.formEmailPh': 'name@example.com',
    'contact.formMessage': 'تفاصيل الرسالة',
    'contact.formMessagePh': 'أخبرني عن مشروعك أو الفرصة الوظيفية...',
    'contact.formSubmit': 'إرسال الرسالة',
    'footer.madeWith': 'صُنع بشغف واهتمام بالتفاصيل',
    'footer.rights': 'جميع الحقوق محفوظة',
    'toast.copied': 'تم نسخ البريد الإلكتروني بنجاح!',
    'toast.formSuccess': 'تم إرسال رسالتك بنجاح! سأتواصل معك قريباً.',
    'toast.formError': 'يرجى ملء جميع الحقول بشكل صحيح.',
    'toast.themeDark': 'تم التبديل إلى الوضع الداكن',
    'toast.themeLight': 'تم التبديل إلى الوضع الفاتح',
  },
  en: {
    pageTitle: 'Mohamed Rezk Mohamed | Front-end Developer (Angular)',
    'brand.name': 'Mohamed Rezk Mohamed',
    'brand.role': 'Front-end Developer (Angular)',
    'nav.home': 'Home',
    'nav.journey': 'Experience & Learning',
    'nav.skills': 'Skills',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    'hero.status': 'Angular Developer • 2 Years of Experience',
    'hero.greeting': "Hello, I'm",
    'hero.name': 'Mohamed Rezk Mohamed',
    'hero.rolePrefix': 'I build modern web apps as an',
    'hero.bio':
      'Angular front-end developer with 2 years of experience building responsive applications for sports services, judicial document workflows, site assessment platforms, and e-commerce using TypeScript, RxJS, REST APIs, and Tailwind CSS with bilingual RTL/LTR support.',
    'hero.ctaProjects': 'Explore Projects',
    'hero.ctaContact': 'Contact Me',
    'hero.floatingMotion': 'RTL / LTR & i18n',
    'stats.years': 'Years Experience',
    'stats.projects': 'Platforms & Projects',
    'stats.tech': 'Tools & Tech',
    'journey.tag': 'Career & Learning',
    'journey.title': 'Experience & Learning Journey',
    'journey.subtitle':
      'A timeline of my professional experience building production platforms across Egypt, UAE, and KSA, alongside my education, teaching, and technical training.',
    'skills.tag': 'Technical Stack',
    'skills.title': 'Skills & Technologies',
    'skills.subtitle':
      'The languages, Angular ecosystem, state management libraries, and UI tools I use in production applications.',
    'skills.filterAll': 'All',
    'skills.filterFrameworks': 'Angular & UI',
    'skills.filterCore': 'Languages & Core',
    'skills.filterTools': 'State & Tools',
    'projects.tag': 'Work & Portfolio',
    'projects.title': 'Production Platforms & Projects',
    'projects.subtitle':
      'Real-world enterprise systems and personal projects showcasing my Angular architecture, state management, and UI engineering.',
    'projects.filterAll': 'All Projects',
    'projects.filterWork': 'Work Platforms',
    'projects.filterPersonal': 'Personal Projects',
    'projects.viewDetails': 'View Details',
    'projects.liveDemo': 'Live / Link',
    'projects.sourceCode': 'GitHub',
    'projects.learnedTitle': 'Role, Architecture & Learnings',
    'projects.featuresTitle': 'Key Responsibilities & Features',
    'projects.techTitle': 'Tech Stack',
    'contact.tag': "Let's Connect",
    'contact.title': 'Looking for an Angular Front-end Developer?',
    'contact.desc':
      "I'm open to discussing full-time roles, freelance opportunities, or building responsive bilingual Angular applications. Feel free to reach out directly!",
    'contact.emailLabel': 'Email Address',
    'contact.phoneLabel': 'Phone / WhatsApp',
    'contact.locationLabel': 'Location',
    'contact.locationValue': 'Banha, Qalyubia, Egypt',
    'contact.formName': 'Full Name',
    'contact.formNamePh': 'Enter your name...',
    'contact.formEmail': 'Email Address',
    'contact.formEmailPh': 'name@example.com',
    'contact.formMessage': 'Message Details',
    'contact.formMessagePh': 'Tell me about your project or role...',
    'contact.formSubmit': 'Send Message',
    'footer.madeWith': 'Crafted with passion and attention to detail',
    'footer.rights': 'All rights reserved',
    'toast.copied': 'Email address copied to clipboard!',
    'toast.formSuccess': 'Message sent successfully! I will get back to you soon.',
    'toast.formError': 'Please complete all fields with valid details.',
    'toast.themeDark': 'Switched to Dark Mode',
    'toast.themeLight': 'Switched to Light Mode',
  },
};

const PORTFOLIO_DATA = {
  typingRoles: {
    ar: [
      'مطور Angular محترف',
      'مهندس واجهات TypeScript & RxJS',
      'مصمم واجهات ثنائية اللغة RTL/LTR',
      'مدرب Front-end سابق',
    ],
    en: [
      'Angular Front-end Developer',
      'TypeScript & RxJS Engineer',
      'Bilingual RTL/LTR UI Builder',
      'Former Front-end Instructor',
    ],
  },

  timeline: [
    {
      period: 'Aug 2026 — Present',
      phase: { ar: 'RTR • مطور واجهات أمامية', en: 'RTR • Front-end Developer' },
      title: {
        ar: 'منصة Tammat لتقييم المواقع (Site Assessment)',
        en: 'Tammat | Site Assessment Platform',
      },
      desc: {
        ar: 'تطوير مسارات العمل (Workflows) لتسجيل المواقع حسب الاسم والنوع والبيئة والتصنيف، وبناء واجهات مراجعة الأدلة وتقييم كل عنصر بنقاط وعرض النتائج بمستويات من البرونزي إلى الماسي.',
        en: 'Developing front-end workflows for registering sites by name, type, environment, and category, plus assessment interfaces for reviewing evidence, scoring items, and viewing Bronze-to-Diamond results.',
      },
      tags: ['Angular', 'TypeScript', 'Workflows', 'Scoring UI'],
    },
    {
      period: 'Jan 2026 — Aug 2026',
      phase: { ar: 'Exab • مطور واجهات أمامية', en: 'Exab • Front-end Developer' },
      title: {
        ar: 'منصة Sport Oasis (الإمارات) ونظام أمانة منطقة الرياض القضائي (السعودية)',
        en: 'Sport Oasis Platform (UAE) & Riyadh Judicial Document System (KSA)',
      },
      desc: {
        ar: 'بناء لوحات تحكم بـ Angular و Tailwind CSS لوحدات الأندية الرياضية والمطاعم ومراكز العافية مع ربط REST APIs وتعدد البائعين، بالإضافة إلى شاشات القضايا والأوامر القضائية بصلاحيات مخصصة للقضاة والموظفين.',
        en: 'Built Angular & Tailwind CSS dashboards for sports clubs, wellness centers, and multi-vendor bookings (UAE), and developed role-based judicial screens for case files, court orders, and escalation workflows (KSA).',
      },
      tags: ['Angular', 'Tailwind CSS', 'REST APIs', 'RBAC', 'RTL/LTR'],
    },
    {
      period: 'Sep 2024 — Apr 2025',
      phase: { ar: 'Client Trip • مطور واجهات أمامية', en: 'Client Trip • Front-end Developer' },
      title: {
        ar: 'منصتي RateCV و Tlaqi (السعودية)',
        en: 'RateCV & Tlaqi Platforms (KSA)',
      },
      desc: {
        ar: 'تطوير واجهات متجاوبة بـ Angular و Tailwind CSS للمنصتين مع دعم الترجمة العربية/الإنجليزية والوضع الداكن، تحسين تجربة المستخدم في RateCV، وتسريع طلبات الـ API في Tlaqi باستخدام RxJS والمشاركة في Sprints و Code Reviews و CI/CD.',
        en: 'Developed responsive Angular & Tailwind CSS interfaces with AR/EN localization and dark mode, improved RateCV user flows, optimized Tlaqi API calls with RxJS, and contributed to sprints, code reviews, and CI/CD.',
      },
      tags: ['Angular', 'RxJS', 'Tailwind CSS', 'i18n', 'Dark Mode', 'CI/CD'],
    },
  ],

  education: [
    {
      icon: 'fa-solid fa-graduation-cap',
      period: '2021 — 2025',
      title: {
        ar: 'بكالوريوس علوم الحاسب (تخرج 2025)',
        en: 'Bachelor of Computer Science (Graduated 2025)',
      },
      place: {
        ar: 'الأكاديمية الحديثة (Modern Academy)',
        en: 'Modern Academy',
      },
    },
    {
      icon: 'fa-solid fa-chalkboard-user',
      period: '2024 — 2025',
      title: {
        ar: 'مدرب Front-end (Front-end Instructor)',
        en: 'Front-end Instructor',
      },
      place: {
        ar: 'الأكاديمية الحديثة (Modern Academy)',
        en: 'Modern Academy',
      },
    },
    {
      icon: 'fa-brands fa-angular',
      period: 'Sep 2023 — Dec 2023',
      title: {
        ar: 'دبلومة تطوير الويب بـ Angular',
        en: 'Angular Front-end Web Development',
      },
      place: {
        ar: 'INSTANT',
        en: 'INSTANT',
      },
    },
    {
      icon: 'fa-solid fa-users-gear',
      period: 'Jul 2023 — Aug 2024',
      title: {
        ar: 'عضو في أندية مطوري جوجل للطلبة (GDSC)',
        en: 'Google Developer Student Clubs (GDSC)',
      },
      place: {
        ar: 'أنشطة تقنية ومجتمعية',
        en: 'Technical Community & Workshops',
      },
    },
  ],

  skills: [
    {
      name: 'Angular',
      category: 'frameworks',
      level: 94,
      icon: 'fa-brands fa-angular',
      note: {
        ar: 'بناء تطبيقات SPA معمارية، Services، Guards، والتوجيه المتقدم.',
        en: 'Modular SPA architecture, services, route guards & enterprise UIs.',
      },
    },
    {
      name: 'TypeScript',
      category: 'core',
      level: 92,
      icon: 'fa-solid fa-code',
      note: {
        ar: 'كتابة كود آمن الأنواع، Interfaces، Generics وتنظيم النماذج.',
        en: 'Strict typing, interfaces, generics & maintainable codebases.',
      },
    },
    {
      name: 'RxJS',
      category: 'frameworks',
      level: 88,
      icon: 'fa-solid fa-diagram-project',
      note: {
        ar: 'إدارة التدفقات غير المتزامنة، Operators، وتحسين طلبات الـ API.',
        en: 'Reactive streams, async flows, operators & API request optimization.',
      },
    },
    {
      name: 'Tailwind CSS',
      category: 'frameworks',
      level: 93,
      icon: 'fa-solid fa-wind',
      note: {
        ar: 'تصميم واجهات حديثة متجاوبة بسرعة مع دعم Dark Mode و RTL.',
        en: 'Rapid responsive UI styling with dark mode & logical RTL utilities.',
      },
    },
    {
      name: 'Bootstrap & PrimeNG',
      category: 'frameworks',
      level: 90,
      icon: 'fa-brands fa-bootstrap',
      note: {
        ar: 'مكونات جداول ونماذج متقدمة ولوحات تحكم للشركات.',
        en: 'Enterprise data tables, form controls & responsive grid systems.',
      },
    },
    {
      name: 'RTL/LTR & i18n',
      category: 'frameworks',
      level: 95,
      icon: 'fa-solid fa-language',
      note: {
        ar: 'تعريب كامل للتطبيقات بين العربية والإنجليزية مع عكس الاتجاه.',
        en: 'Full Arabic/English localization & seamless RTL/LTR layout switching.',
      },
    },
    {
      name: 'JavaScript, HTML5 & CSS3',
      category: 'core',
      level: 95,
      icon: 'fa-brands fa-js',
      note: {
        ar: 'أساسيات قوية في DOM و ES6+ والتصميم المتجاوب والوصولية.',
        en: 'Strong ES6+, semantic HTML5, modern CSS Grid/Flexbox & responsiveness.',
      },
    },
    {
      name: 'C++, OOP & DSA',
      category: 'core',
      level: 82,
      icon: 'fa-solid fa-brain',
      note: {
        ar: 'أساس هندسي في البرمجة الكائنية وهياكل البيانات والخوارزميات.',
        en: 'Solid CS foundations in C++, OOP principles & data structures.',
      },
    },
    {
      name: 'NgRx & NGXS',
      category: 'state_tools',
      level: 85,
      icon: 'fa-solid fa-cubes',
      note: {
        ar: 'إدارة الحالة المركزية (State Management) في تطبيقات Angular الكبيرة.',
        en: 'Predictable centralized state management for complex Angular apps.',
      },
    },
    {
      name: 'REST APIs Integration',
      category: 'state_tools',
      level: 92,
      icon: 'fa-solid fa-plug',
      note: {
        ar: 'ربط الحجوزات، المتاجر، الصلاحيات ومعالجة الأخطاء و Interceptors.',
        en: 'HTTP Interceptors, auth tokens, bookings, multi-vendor & error handling.',
      },
    },
    {
      name: 'Git, GitHub & CI/CD',
      category: 'state_tools',
      level: 88,
      icon: 'fa-brands fa-git-alt',
      note: {
        ar: 'العمل الجماعي ضمن Agile Sprints ومراجعة الكود والتكامل المستمر.',
        en: 'Agile sprints, code reviews, branching workflows & CI/CD pipelines.',
      },
    },
    {
      name: 'Figma & UI Motion',
      category: 'state_tools',
      level: 84,
      icon: 'fa-brands fa-figma',
      note: {
        ar: 'تحويل تصاميم Figma بدقة إلى واجهات حية مع أنميشن سلس.',
        en: 'Pixel-accurate Figma-to-Angular implementation with smooth animations.',
      },
    },
  ],

  projects: [
    {
      id: 'tammat',
      category: 'work',
      gradient: 'linear-gradient(135deg, #6366f1 0%, #06b6d4 100%)',
      icon: 'fa-solid fa-award',
      categoryLabel: { ar: 'منصة عمل • RTR', en: 'Work • RTR' },
      title: {
        ar: 'Tammat — منصة تقييم المواقع والأدلة',
        en: 'Tammat — Site Assessment Platform',
      },
      shortDesc: {
        ar: 'منصة متكاملة لتسجيل المواقع، مراجعة الأدلة، احتساب النقاط، وتصنيف النتائج بمستويات من البرونزي إلى الماسي.',
        en: 'Comprehensive site assessment platform for site registration, evidence review, scoring, and Bronze-to-Diamond level grading.',
      },
      learned: {
        ar: 'تطوير مسارات عمل متعددة الخطوات (Multi-step Workflows) وإدارة حالات التقييم المعقدة بدقة عالية.',
        en: 'Engineered structured multi-step assessment workflows and dynamic evidence-scoring interfaces.',
      },
      features: {
        ar: [
          'تسجيل المواقع حسب الاسم والنوع والبيئة والتصنيف',
          'واجهات مراجعة الأدلة وإسناد النقاط لكل عنصر دليل',
          'عرض النتائج النهائية ومستويات التقييم (Bronze إلى Diamond)',
        ],
        en: [
          'Site registration workflows by name, type, environment & category',
          'Evidence review panels with per-item scoring controls',
          'Results dashboard displaying achievement tiers from Bronze to Diamond',
        ],
      },
      tech: ['Angular', 'TypeScript', 'REST APIs', 'Tailwind CSS'],
      liveUrl: 'https://github.com',
      repoUrl: 'https://github.com',
    },
    {
      id: 'sport-oasis',
      category: 'work',
      gradient: 'linear-gradient(135deg, #10b981 0%, #0d9488 100%)',
      icon: 'fa-solid fa-dumbbell',
      categoryLabel: { ar: 'منصة عمل • الإمارات', en: 'Work • UAE (Exab)' },
      title: {
        ar: 'Sport Oasis & Wellness Platform',
        en: 'Sport Oasis & Wellness Platform',
      },
      shortDesc: {
        ar: 'لوحات تحكم وإدارة خدمات للأندية الرياضية والأكاديميات ومراكز العافية والمطاعم مع تعدد البائعين.',
        en: 'Angular & Tailwind CSS dashboards and service management modules for sports clubs, academies, wellness centers, retail & restaurants.',
      },
      learned: {
        ar: 'بناء وحدات متعددة البائعين (Multi-vendor) وربط أنظمة الحجوزات والمنتجات بواجهات تدعم العربية والإنجليزية.',
        en: 'Built multi-vendor management modules and integrated REST APIs for bookings and product listings with full RTL/LTR support.',
      },
      features: {
        ar: [
          'لوحات تحكم شاملة للأندية والأكاديميات والمطاعم والتجزئة',
          'تكامل REST APIs للحجوزات وإدارة المنتجات وتعدد البائعين',
          'واجهات ثنائية اللغة (عربي / إنجليزي) بتوافق RTL/LTR',
        ],
        en: [
          'Dedicated management dashboards across 5+ service verticals',
          'REST API integration for bookings, products & multi-vendor flows',
          'Seamless Arabic/English interfaces with RTL/LTR layouts',
        ],
      },
      tech: ['Angular', 'Tailwind CSS', 'REST APIs', 'RTL/LTR'],
      liveUrl: 'https://github.com',
      repoUrl: 'https://github.com',
    },
    {
      id: 'riyadh-judicial',
      category: 'work',
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
      icon: 'fa-solid fa-scale-balanced',
      categoryLabel: { ar: 'منصة عمل • السعودية', en: 'Work • KSA (Exab)' },
      title: {
        ar: 'نظام أمانة منطقة الرياض والوثائق القضائية',
        en: 'Riyadh Municipality & Judicial Document System',
      },
      shortDesc: {
        ar: 'نظام لإدارة ملفات القضايا والأوامر القضائية والتحقيقات ومسارات العمل القانونية بصلاحيات متعددة.',
        en: 'Front-end system for case files, court orders, investigations, and legal document workflows with role-based views.',
      },
      learned: {
        ar: 'تصميم واجهات دقيقة مبنية على الأدوار (Role-based UI) تسهل على القضاة والموظفين متابعة الطلبات والأحكام والتصعيد.',
        en: 'Implemented strict role-based UI views for judges and legal staff supporting submissions, rulings, and escalations.',
      },
      features: {
        ar: [
          'شاشات متكاملة لملفات القضايا والأوامر القضائية والتحقيقات',
          'عرض مخصص حسب الصلاحيات للقضاة والطاقم القانوني',
          'مسارات واضحة لتقديم الطلبات وإصدار الأحكام والتصعيد',
        ],
        en: [
          'Screens for case files, court orders, and investigations',
          'Role-based views tailored for judges and legal staff',
          'End-to-end workflows for submissions, rulings, and escalations',
        ],
      },
      tech: ['Angular', 'TypeScript', 'RBAC', 'Document Workflows'],
      liveUrl: 'https://github.com',
      repoUrl: 'https://github.com',
    },
    {
      id: 'ratecv-tlaqi',
      category: 'work',
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
      icon: 'fa-solid fa-gauge-high',
      categoryLabel: { ar: 'منصة عمل • السعودية', en: 'Work • KSA (Client Trip)' },
      title: {
        ar: 'منصتي RateCV و Tlaqi',
        en: 'RateCV & Tlaqi Platforms',
      },
      shortDesc: {
        ar: 'واجهات Angular متجاوبة لمنصتين مع الترجمة والوضع الداكن، وتحسين تدفقات RxJS وتقليل زمن التحميل.',
        en: 'Responsive Angular & Tailwind CSS platforms featuring Arabic/English localization, dark mode, and RxJS API optimization.',
      },
      learned: {
        ar: 'استخدام RxJS لإدارة البيانات غير المتزامنة وتقليل تأخير التحميل عبر تحسين طلبات الـ API والعمل ضمن Agile Sprints.',
        en: 'Optimized API requests to reduce loading delays, streamlined RateCV user flows, and managed async data with RxJS.',
      },
      features: {
        ar: [
          'تعريب كامل (عربي/إنجليزي) ووضع داكن متكامل',
          'تحسين تجربة المستخدم وتقليل زمن استجابة API في Tlaqi',
          'إدارة التدفقات غير المتزامنة بـ RxJS وتحسينات CI/CD',
        ],
        en: [
          'Bilingual Arabic/English localization and dark mode',
          'Improved RateCV UX flows and faster API loading on Tlaqi',
          'RxJS async data orchestration & CI/CD sprint contributions',
        ],
      },
      tech: ['Angular', 'RxJS', 'Tailwind CSS', 'i18n', 'Dark Mode'],
      liveUrl: 'https://github.com',
      repoUrl: 'https://github.com',
    },
    {
      id: 'angular-ecommerce',
      category: 'personal',
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
      icon: 'fa-solid fa-cart-shopping',
      categoryLabel: { ar: 'مشروع شخصي', en: 'Personal Project' },
      title: {
        ar: 'Angular E-commerce Storefront',
        en: 'Angular E-commerce Storefront',
      },
      shortDesc: {
        ar: 'متجر إلكتروني متكامل بـ Angular يعرض المنتجات مع الفلترة وسلة المشتريات وربط الـ API.',
        en: 'Full Angular storefront featuring product listings, multi-criteria filtering, shopping cart, and REST API integration.',
      },
      learned: {
        ar: 'بناء حالة سلة التسوق وإدارة الفلاتر والربط الفعلي مع واجهات برمجة المنتجات.',
        en: 'Built interactive cart state, dynamic product filtering, and responsive storefront layouts with Bootstrap.',
      },
      features: {
        ar: [
          'عرض المنتجات وتفاصيلها مع البحث والفلترة',
          'سلة مشتريات تفاعلية مع تحديث الكميات والإجمالي',
          'تصميم متجاوب بالكامل باستخدام Bootstrap',
        ],
        en: [
          'Product catalog with live search and category filtering',
          'Interactive cart management with real-time totals',
          'Responsive Bootstrap layout integrated with REST APIs',
        ],
      },
      tech: ['Angular', 'TypeScript', 'Bootstrap', 'REST APIs'],
      liveUrl: 'https://github.com',
      repoUrl: 'https://github.com',
    },
    {
      id: 'netflix-clone',
      category: 'personal',
      gradient: 'linear-gradient(135deg, #dc2626 0%, #7f1d1d 100%)',
      icon: 'fa-solid fa-film',
      categoryLabel: { ar: 'مشروع شخصي • GitHub', en: 'Personal • GitHub' },
      title: {
        ar: 'Netflix Clone — منصة تصفح الأفلام',
        en: 'Netflix Clone — Movie Browsing UI',
      },
      shortDesc: {
        ar: 'واجهة تصفح أفلام وعروض بـ Angular و TypeScript مع جلب بيانات ديناميكي من API وخدمات Angular.',
        en: 'Angular & TypeScript movie-browsing interface powered by dynamic API data, Angular services, and responsive Bootstrap grids.',
      },
      learned: {
        ar: 'تنظيم جلب البيانات عبر Angular Services وبناء واجهات عرض وسائط جذابة ومتجاوبة.',
        en: 'Structured data fetching with reusable Angular services and responsive Bootstrap media carousels.',
      },
      features: {
        ar: [
          'جلب ديناميكي للأفلام والتصنيفات عبر API',
          'معمارية نظيفة تعتمد على Angular Services',
          'تخطيط متجاوب ومستوحى من تجربة Netflix',
        ],
        en: [
          'Dynamic movie & genre fetching via external APIs',
          'Clean separation of concerns with Angular services',
          'Responsive Bootstrap showcase layouts',
        ],
      },
      tech: ['Angular', 'TypeScript', 'Services', 'Bootstrap'],
      liveUrl: 'https://github.com',
      repoUrl: 'https://github.com',
    },
    {
      id: 'accelon',
      category: 'personal',
      gradient: 'linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)',
      icon: 'fa-solid fa-wand-magic-sparkles',
      categoryLabel: { ar: 'مشروع شخصي', en: 'Personal Project' },
      title: {
        ar: 'Accelon Website',
        en: 'Accelon Website',
      },
      shortDesc: {
        ar: 'تطبيق Angular متجاوب مبني بـ Tailwind CSS مع حركات تفاعلية (Animations) وعناصر واجهة عصرية.',
        en: 'Responsive Angular application built with Tailwind CSS, smooth animations, and interactive UI elements.',
      },
      learned: {
        ar: 'دمج حركات الواجهة الدقيقة مع أداء عالٍ وتصميم متجاوب بـ Tailwind CSS داخل Angular.',
        en: 'Crafted fluid animations and interactive UI components using Angular and Tailwind CSS.',
      },
      features: {
        ar: [
          'تصميم عصري متجاوب على جميع الشاشات',
          'حركات وتفاعلات جذابة لتحسين تجربة المستخدم',
          'هيكلة مكونات نظيفة وقابلة لإعادة الاستخدام',
        ],
        en: [
          'Fully responsive modern layout across viewports',
          'Engaging micro-animations and interactive elements',
          'Reusable Angular component architecture',
        ],
      },
      tech: ['Angular', 'Tailwind CSS', 'Animations', 'TypeScript'],
      liveUrl: 'https://github.com',
      repoUrl: 'https://github.com',
    },
    {
      id: 'vision-academy',
      category: 'personal',
      gradient: 'linear-gradient(135deg, #14b8a6 0%, #3b82f6 100%)',
      icon: 'fa-solid fa-book-open-reader',
      categoryLabel: { ar: 'مشروع شخصي • GitHub', en: 'Personal • GitHub' },
      title: {
        ar: 'Vision Academy Website',
        en: 'Vision Academy Website',
      },
      shortDesc: {
        ar: 'موقع تعليمي متجاوب لتقديم الدورات والمحتوى التعليمي باستخدام HTML و CSS و JavaScript و Bootstrap.',
        en: 'Responsive educational website presenting courses and learning tracks built with HTML, CSS, JavaScript, and Bootstrap.',
      },
      learned: {
        ar: 'ترسيخ أساسيات تطوير الواجهات وبناء صفحات تعليمية متناسقة وسهلة التصفح.',
        en: 'Strengthened core front-end layout structure and interactive vanilla JS components.',
      },
      features: {
        ar: [
          'عرض واضح للدورات والمسارات التعليمية',
          'تفاعلات سلسة باستخدام JavaScript',
          'تصميم متجاوب يعمل بكفاءة على الموبايل والكمبيوتر',
        ],
        en: [
          'Structured course catalog and educational sections',
          'Interactive UI behaviors with Vanilla JavaScript',
          'Mobile-friendly Bootstrap grid layout',
        ],
      },
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
      liveUrl: 'https://github.com',
      repoUrl: 'https://github.com',
    },
  ],
};

// State
let currentLang = document.documentElement.getAttribute('lang') || 'ar';
let currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
let activeSkillFilter = 'all';
let activeProjectFilter = 'all';
let typingTimer = null;
let statsAnimated = false;

// DOM Elements
const htmlEl = document.documentElement;
const headerEl = document.getElementById('siteHeader');
const scrollProgressEl = document.getElementById('scrollProgress');
const langToggleBtn = document.getElementById('langToggle');
const langLabelEl = document.getElementById('langLabel');
const themeToggleBtn = document.getElementById('themeToggle');
const mobileMenuBtn = document.getElementById('mobileMenuToggle');
const mobileDrawer = document.getElementById('mobileDrawer');
const typingTextEl = document.getElementById('typingText');
const timelineContainer = document.getElementById('timelineContainer');
const eduGrid = document.getElementById('eduGrid');
const skillsGrid = document.getElementById('skillsGrid');
const projectsGrid = document.getElementById('projectsGrid');
const projectModal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');
const modalCloseBtn = document.getElementById('modalClose');
const toastEl = document.getElementById('toast');
const copyEmailBtn = document.getElementById('copyEmailBtn');
const contactForm = document.getElementById('contactForm');
const backToTopBtn = document.getElementById('backToTop');
const currentYearEl = document.getElementById('currentYear');

/* ==========================================================================
   Toast Notification
   ========================================================================== */
let toastTimeout = null;
function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toastEl.classList.remove('show');
  }, 2800);
}

/* ==========================================================================
   Theme Management (Dark & Light Mode)
   ========================================================================== */
function applyTheme(theme, announce = false) {
  currentTheme = theme;
  htmlEl.setAttribute('data-theme', theme);
  localStorage.setItem('portfolio_theme', theme);
  if (announce) {
    const msgKey = theme === 'dark' ? 'toast.themeDark' : 'toast.themeLight';
    showToast(TRANSLATIONS[currentLang][msgKey]);
  }
}

themeToggleBtn?.addEventListener('click', () => {
  applyTheme(currentTheme === 'dark' ? 'light' : 'dark', true);
});

/* ==========================================================================
   Internationalization (AR / EN + RTL / LTR)
   ========================================================================== */
function t(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || key;
}

function applyLanguage(lang) {
  currentLang = lang;
  htmlEl.setAttribute('lang', lang);
  htmlEl.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  localStorage.setItem('portfolio_lang', lang);

  document.title = t('pageTitle');
  if (langLabelEl) {
    langLabelEl.textContent = lang === 'ar' ? 'EN' : 'عربي';
  }

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (TRANSLATIONS[lang][key]) {
      el.textContent = TRANSLATIONS[lang][key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (TRANSLATIONS[lang][key]) {
      el.setAttribute('placeholder', TRANSLATIONS[lang][key]);
    }
  });

  renderTimeline();
  renderEducation();
  renderSkills();
  renderProjects();
  startTypingEffect();
  observeReveals();
}

langToggleBtn?.addEventListener('click', () => {
  applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
});

/* ==========================================================================
   Typing Effect
   ========================================================================== */
function startTypingEffect() {
  if (!typingTextEl) return;
  clearTimeout(typingTimer);

  const roles = PORTFOLIO_DATA.typingRoles[currentLang];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function step() {
    const currentWord = roles[roleIndex];
    if (isDeleting) {
      charIndex--;
      typingTextEl.textContent = currentWord.slice(0, charIndex);
    } else {
      charIndex++;
      typingTextEl.textContent = currentWord.slice(0, charIndex);
    }

    let delay = isDeleting ? 45 : 80;
    if (!isDeleting && charIndex === currentWord.length) {
      delay = 1650;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 320;
    }
    typingTimer = setTimeout(step, delay);
  }

  typingTextEl.textContent = '';
  step();
}

/* ==========================================================================
   Render Dynamic Sections (Timeline, Education, Skills, Projects)
   ========================================================================== */
function renderTimeline() {
  if (!timelineContainer) return;
  timelineContainer.innerHTML = PORTFOLIO_DATA.timeline
    .map(
      (item, idx) => `
      <article class="timeline-item reveal" data-delay="${idx * 90}">
        <span class="timeline-dot" aria-hidden="true"></span>
        <div class="timeline-meta">
          <span class="timeline-period">${item.period}</span>
          <span class="timeline-phase">${item.phase[currentLang]}</span>
        </div>
        <h3 class="timeline-title">${item.title[currentLang]}</h3>
        <p class="timeline-desc">${item.desc[currentLang]}</p>
        <div class="timeline-tags">
          ${item.tags.map((tag) => `<span class="tag-chip">${tag}</span>`).join('')}
        </div>
      </article>
    `
    )
    .join('');
}

function renderEducation() {
  if (!eduGrid) return;
  eduGrid.innerHTML = PORTFOLIO_DATA.education
    .map(
      (edu) => `
      <article class="edu-card">
        <div class="edu-icon"><i class="${edu.icon}"></i></div>
        <div>
          <span class="edu-period">${edu.period}</span>
          <h3 class="edu-title">${edu.title[currentLang]}</h3>
          <p class="edu-place">${edu.place[currentLang]}</p>
        </div>
      </article>
    `
    )
    .join('');
}

function renderSkills() {
  if (!skillsGrid) return;
  const filtered =
    activeSkillFilter === 'all'
      ? PORTFOLIO_DATA.skills
      : PORTFOLIO_DATA.skills.filter((s) => s.category === activeSkillFilter);

  skillsGrid.innerHTML = filtered
    .map(
      (skill, idx) => `
      <article class="skill-card" style="animation-delay: ${idx * 45}ms">
        <div class="skill-top">
          <div class="skill-head">
            <div class="skill-icon"><i class="${skill.icon}"></i></div>
            <h3 class="skill-name">${skill.name}</h3>
          </div>
          <span class="skill-level-num">${skill.level}%</span>
        </div>
        <p class="skill-note">${skill.note[currentLang]}</p>
        <div class="skill-bar" role="progressbar" aria-valuenow="${skill.level}" aria-valuemin="0" aria-valuemax="100">
          <div class="skill-bar-fill" data-level="${skill.level}"></div>
        </div>
      </article>
    `
    )
    .join('');

  requestAnimationFrame(() => {
    skillsGrid.querySelectorAll('.skill-bar-fill').forEach((bar) => {
      bar.style.width = bar.getAttribute('data-level') + '%';
    });
  });
}

function renderProjects() {
  if (!projectsGrid) return;
  const filtered =
    activeProjectFilter === 'all'
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === activeProjectFilter);

  projectsGrid.innerHTML = filtered
    .map(
      (project, idx) => `
      <article class="project-card" style="animation-delay: ${idx * 60}ms">
        <div class="project-preview" style="background: ${project.gradient}">
          <div class="preview-pattern" aria-hidden="true"></div>
          <div class="project-preview-top">
            <span class="project-cat-badge">${project.categoryLabel[currentLang]}</span>
          </div>
          <div class="project-preview-icon">
            <i class="${project.icon}"></i>
          </div>
        </div>
        <div class="project-body">
          <h3 class="project-title">${project.title[currentLang]}</h3>
          <p class="project-desc">${project.shortDesc[currentLang]}</p>
          <div class="project-tech">
            ${project.tech.map((tech) => `<span class="tag-chip">${tech}</span>`).join('')}
          </div>
          <div class="project-footer">
            <button type="button" class="project-details-btn" data-project-id="${project.id}">
              <span>${t('projects.viewDetails')}</span>
              <i class="fa-solid fa-arrow-left rtl-flip"></i>
            </button>
            <div class="project-links">
              <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="icon-link" aria-label="${t('projects.liveDemo')}" title="${t('projects.liveDemo')}">
                <i class="fa-solid fa-arrow-up-right-from-square"></i>
              </a>
              <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="icon-link" aria-label="${t('projects.sourceCode')}" title="${t('projects.sourceCode')}">
                <i class="fa-brands fa-github"></i>
              </a>
            </div>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

/* ==========================================================================
   Filters (Skills & Projects)
   ========================================================================== */
document.getElementById('skillTabs')?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-skill-filter]');
  if (!btn) return;
  activeSkillFilter = btn.getAttribute('data-skill-filter');
  document.querySelectorAll('[data-skill-filter]').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  renderSkills();
});

document.getElementById('projectTabs')?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-project-filter]');
  if (!btn) return;
  activeProjectFilter = btn.getAttribute('data-project-filter');
  document.querySelectorAll('[data-project-filter]').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  renderProjects();
});

/* ==========================================================================
   Project Details Modal
   ========================================================================== */
function openProjectModal(projectId) {
  const project = PORTFOLIO_DATA.projects.find((p) => p.id === projectId);
  if (!project || !projectModal || !modalBody) return;

  modalBody.innerHTML = `
    <div class="modal-banner" style="background: ${project.gradient}">
      <i class="${project.icon}"></i>
      <div>
        <span class="project-cat-badge">${project.categoryLabel[currentLang]}</span>
        <h3 class="modal-title" id="modalTitle">${project.title[currentLang]}</h3>
      </div>
    </div>

    <div class="modal-section">
      <p>${project.shortDesc[currentLang]}</p>
    </div>

    <div class="modal-section">
      <h4><i class="fa-solid fa-lightbulb"></i> ${t('projects.learnedTitle')}</h4>
      <p>${project.learned[currentLang]}</p>
    </div>

    <div class="modal-section">
      <h4><i class="fa-solid fa-check-double"></i> ${t('projects.featuresTitle')}</h4>
      <ul class="modal-features">
        ${project.features[currentLang]
          .map((feat) => `<li><i class="fa-solid fa-circle-check"></i><span>${feat}</span></li>`)
          .join('')}
      </ul>
    </div>

    <div class="modal-section">
      <h4><i class="fa-solid fa-microchip"></i> ${t('projects.techTitle')}</h4>
      <div class="timeline-tags">
        ${project.tech.map((tech) => `<span class="tag-chip">${tech}</span>`).join('')}
      </div>
    </div>

    <div class="modal-actions">
      <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
        <i class="fa-solid fa-arrow-up-right-from-square"></i>
        <span>${t('projects.liveDemo')}</span>
      </a>
      <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
        <i class="fa-brands fa-github"></i>
        <span>${t('projects.sourceCode')}</span>
      </a>
    </div>
  `;

  projectModal.classList.add('open');
  projectModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  if (!projectModal) return;
  projectModal.classList.remove('open');
  projectModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

projectsGrid?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-project-id]');
  if (btn) {
    openProjectModal(btn.getAttribute('data-project-id'));
  }
});

modalCloseBtn?.addEventListener('click', closeProjectModal);
projectModal?.addEventListener('click', (e) => {
  if (e.target === projectModal) closeProjectModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && projectModal?.classList.contains('open')) {
    closeProjectModal();
  }
});

/* ==========================================================================
   Scroll Animations, Counters & Navigation Spy
   ========================================================================== */
function observeReveals() {
  const revealEls = document.querySelectorAll('.reveal:not(.visible)');
  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = Number(entry.target.getAttribute('data-delay') || 0);
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach((el) => observer.observe(el));
}

function animateCounters() {
  if (statsAnimated) return;
  const counters = document.querySelectorAll('.stat-value[data-count]');
  if (!counters.length) return;
  statsAnimated = true;

  counters.forEach((el) => {
    const target = Number(el.getAttribute('data-count'));
    const duration = 1100;
    const startTime = performance.now();

    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = target.toLocaleString();
      }
    }

    requestAnimationFrame(tick);
  });
}

function handleScroll() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

  if (scrollProgressEl) {
    scrollProgressEl.style.width = `${percent}%`;
  }
  if (headerEl) {
    headerEl.classList.toggle('scrolled', scrollTop > 20);
  }

  const sections = document.querySelectorAll('main section[id]');
  let currentId = 'home';
  sections.forEach((sec) => {
    if (scrollTop >= sec.offsetTop - 160) {
      currentId = sec.id;
    }
  });

  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach((link) => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === `#${currentId}`);
  });
}

window.addEventListener('scroll', handleScroll, { passive: true });

/* ==========================================================================
   3D Card Tilt & Magnetic Buttons (Desktop Pointer Only)
   ========================================================================== */
function initInteractiveMotion() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (prefersReduced || !finePointer) return;

  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  document.querySelectorAll('.magnetic').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width / 2) * 0.16;
      const dy = (e.clientY - rect.top - rect.height / 2) * 0.16;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ==========================================================================
   Mobile Menu, Copy Email, Contact Form, Back To Top
   ========================================================================== */
mobileMenuBtn?.addEventListener('click', () => {
  const isOpen = mobileDrawer.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
});

mobileDrawer?.addEventListener('click', (e) => {
  if (e.target.closest('a')) {
    mobileDrawer.classList.remove('open');
    mobileMenuBtn?.setAttribute('aria-expanded', 'false');
    mobileDrawer.setAttribute('aria-hidden', 'true');
  }
});

copyEmailBtn?.addEventListener('click', async () => {
  const email = document.getElementById('emailText')?.textContent?.trim() || 'mohamedrazk54@gmail.com';
  try {
    await navigator.clipboard.writeText(email);
    showToast(t('toast.copied'));
  } catch {
    showToast(email);
  }
});

contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('senderName')?.value.trim();
  const email = document.getElementById('senderEmail')?.value.trim();
  const message = document.getElementById('senderMessage')?.value.trim();
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '');

  if (!name || !emailValid || !message) {
    showToast(t('toast.formError'));
    return;
  }

  showToast(t('toast.formSuccess'));
  contactForm.reset();
});

backToTopBtn?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ==========================================================================
   Initialize
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }
  applyTheme(currentTheme, false);
  applyLanguage(currentLang);
  animateCounters();
  initInteractiveMotion();
  handleScroll();
});
