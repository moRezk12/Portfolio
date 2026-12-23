import {
  EducationItem,
  Language,
  ProjectItem,
  SkillItem,
  TimelineItem,
} from '../models/portfolio.model';

export const TYPING_ROLES: Record<Language, string[]> = {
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
};

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    period: 'Aug 2026 — Present',
    phase: {
      ar: 'RTR • مطور واجهات أمامية',
      en: 'RTR • Front-end Developer',
    },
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
    phase: {
      ar: 'Exab • مطور واجهات أمامية',
      en: 'Exab • Front-end Developer',
    },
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
    phase: {
      ar: 'Client Trip • مطور واجهات أمامية',
      en: 'Client Trip • Front-end Developer',
    },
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
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    icon: 'fa-solid fa-graduation-cap',
    image: null,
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
    image: 'images/Front-EndInstructor.jpg',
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
    image: 'images/certificate.png',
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
    image: 'images/GDSC.jpg',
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
];

export const SKILL_ITEMS: SkillItem[] = [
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
];

export const PROJECT_ITEMS: ProjectItem[] = [
  {
    id: 'tammat',
    category: 'work',
    gradient: 'linear-gradient(135deg, #6366f1 0%, #06b6d4 100%)',
    image: 'images/tammat.png',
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
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: 'sport-oasis',
    category: 'work',
    gradient: 'linear-gradient(135deg, #10b981 0%, #0d9488 100%)',
    image: 'images/sportOasis.png',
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
    capabilities: ['i18n'],
    liveUrl: null,
    repoUrl: null,
    videos: [
      {
        src: 'https://drive.google.com/file/d/1JMTrCUvu_MftSzFEXrsn0_-MZHvebPch/view?usp=sharing',
        label: { ar: 'شاهد فيديو sportOasis', en: 'Watch sportOasis Demo' },
      },
    ],
  },
  {
    id: 'riyadh-judicial',
    category: 'work',
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    image: 'images/rrm.png',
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
    liveUrl: null,
    repoUrl: null,
    videos: [
      {
        src: 'https://drive.google.com/file/d/1j1BTQu90lpuLnfedCxoa7m_TjOCetS97/view?usp=sharing',
        label: { ar: 'شاهد فيديو النظام', en: 'Watch System Demo' },
      },
    ],
  },
  {
    id: 'ratecv',
    category: 'work',
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
    image: 'images/ratecv.png',
    icon: 'fa-solid fa-file-circle-check',
    categoryLabel: {
      ar: 'منصة عمل • السعودية',
      en: 'Work • KSA (Client Trip)',
    },
    title: {
      ar: 'RateCV — منصة تحليل السيرة الذاتية والتدريب',
      en: 'RateCV — CV Analysis & Training Platform',
    },
    shortDesc: {
      ar: 'منصة لتحليل السيرة الذاتية (CV) تتيح للمستخدم رفع ملف الـ CV وإرساله للشركات المناسبة حسب خبرته، مع إمكانية حجز التدريبات.',
      en: 'CV analysis platform where users upload their resumes to be matched and sent to companies by experience level, plus book training programs.',
    },
    learned: {
      ar: 'تطوير واجهات Angular و Tailwind CSS بتعريب كامل والوضع الداكن، وتحسين مسار رفع وتحليل الـ CV وحجز التدريب.',
      en: 'Developed responsive Angular & Tailwind CSS flows with AR/EN localization and dark mode, streamlining CV upload, company matching, and training bookings.',
    },
    features: {
      ar: [
        'رفع وتحليل السيرة الذاتية (CV) وتقييم نقاط القوة',
        'إرسال الـ CV تلقائياً للشركات المناسبة لمستوى الخبرة',
        'نظام متكامل لحجز الدورات والتدريبات مع دعم RTL/LTR و Dark Mode',
      ],
      en: [
        'Resume upload and smart CV analysis & scoring',
        'Automated matching and submission to companies by experience',
        'Training & course booking workflows with RTL/LTR and dark mode',
      ],
    },
    tech: ['Angular', 'Tailwind CSS', 'i18n', 'Dark Mode'],
    capabilities: ['i18n', 'darkMode'],
    liveUrl: null,
    repoUrl: null,
    videos: [
      {
        src: 'https://drive.google.com/file/d/1aBVovKK6UiGbYAGkg6gE4skXX0CNuTyj/view?usp=sharing',
        label: { ar: 'شاهد فيديو RateCV', en: 'Watch RateCV Demo' },
      },
    ],
  },
  {
    id: 'tlaqi',
    category: 'work',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #ec4899 100%)',
    image: 'images/tlaqi.png',
    icon: 'fa-solid fa-handshake',
    categoryLabel: {
      ar: 'منصة عمل • السعودية',
      en: 'Work • KSA (Client Trip)',
    },
    title: {
      ar: 'Tlaqi — منصة عرض المشاريع والاستثمار',
      en: 'Tlaqi — Project Showcase & Investor Marketplace',
    },
    shortDesc: {
      ar: 'منصة بأسلوب المتاجر الإلكترونية (E-commerce) تعرض فيها فرق العمل مشاريعها ليدخل المستثمرون للاستثمار فيها، مع ميزة المقارنة بين المشاريع.',
      en: 'E-commerce-style marketplace where creators showcase their businesses and projects for investors to compare side-by-side and invest in.',
    },
    learned: {
      ar: 'تحسين طلبات الـ API باستخدام RxJS لتقليل تأخير التحميل، وبناء واجهات عرض ومقارنة المشاريع بـ Angular و Tailwind CSS.',
      en: 'Optimized API requests with RxJS to eliminate loading delays and built project showcase and comparison views with Angular & Tailwind CSS.',
    },
    features: {
      ar: [
        'عرض الأعمال والمشاريع للمستثمرين بأسلوب E-commerce منظم',
        'أداة مقارنة تفصيلية بين المشاريع لاختيار أنسب فرصة استثمارية',
        'أداء سريع بفضل تحسين تدفقات RxJS ودعم اللغتين والوضع الداكن',
      ],
      en: [
        'E-commerce-style project listings tailored for investors',
        'Side-by-side project comparison to evaluate investment opportunities',
        'Fast RxJS API orchestration with bilingual RTL/LTR & dark mode',
      ],
    },
    tech: ['Angular', 'RxJS', 'Tailwind CSS', 'REST APIs', 'i18n', 'Dark Mode'],
    capabilities: ['i18n', 'darkMode'],
    liveUrl: null,
    repoUrl: null,
    videos: [
      {
        src: 'https://drive.google.com/file/d/1pvhTkDLl2-YE5u-ld3sHurbVOFX4j-bv/view?usp=sharing',
        label: { ar: 'شاهد فيديو tlaqi', en: 'Watch tlaqi Demo' },
      },
    ],
  },
  {
    id: 'labexa',
    category: 'work',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #6366f1 100%)',
    image: 'images/labexa.png',
    icon: 'fa-solid fa-tooth',
    categoryLabel: { ar: 'Labexa • Angular', en: 'Labexa • Angular' },
    title: {
      ar: 'Labexa — نظام إدارة معامل الأسنان المتكامل',
      en: 'Labexa — Dental Laboratory Management SaaS',
    },
    shortDesc: {
      ar: 'تطبيق ويب SaaS متكامل لإدارة معامل الأسنان مبني بـ Angular 19، يدير دورة العمل كاملة من استلام الحالات من العيادات وتتبع الإنتاج وحتى الفوترة والتسليم.',
      en: 'End-to-end Dental Laboratory Management SaaS web application built with Angular 19, streamlining the entire dental case workflow from clinic intake and production tracking to invoicing and dispatch.',
    },
    learned: {
      ar: 'بناء منصة SaaS متكاملة بـ Angular 19 و PrimeNG تضم مخططاً تفاعلياً لـ 32 سناً، محادثة فورية بالرسائل الصوتية (WaveSurfer.js)، خرائط مبيعات تفاعلية (ApexCharts)، وتوليد فواتير PDF تلقائياً (jsPDF).',
      en: 'Architected a full-scale Angular 19 SaaS platform featuring an interactive 32-tooth dental chart, real-time chat with voice notes (WaveSurfer.js), analytics & regional sales maps (ApexCharts), and automated PDF generation (jsPDF).',
    },
    features: {
      ar: [
        'لوحة تحليلات فورية (Digital vs. Physical cases) وخريطة مبيعات إقليمية تفاعلية',
        'تتبع دورة الطلب بمخطط أسنان تفاعلي (32-tooth chart)، محادثة صوتية ومرفقات، وفواتير PDF تلقائية',
        'إدارة العيادات (CRM) وتصدير CSV/Excel وكتالوج المنتجات وقوائم الأسعار المتدرجة',
        'إدارة المهام والفرق والأقسام مع صلاحيات RBAC والإشعارات والبحث السريع الشامل',
      ],
      en: [
        'Analytics Dashboard: Real-time KPIs (Digital vs. Physical cases), top clinics & products, and interactive regional sales map',
        'Case & Order Management: 32-tooth dental chart, timeline, real-time chat with voice notes & attachments, and automated Lab Slip & Tax Invoice PDFs',
        'Clinics, Products & Price Lists: Clinic CRM with CSV/Excel export, product catalog with lead-time rules, and tiered price lists',
        'Tasks, Team & RBAC: Internal lab tasks, department & staff management, role-based access control, notifications, and global quick search',
      ],
    },
    tech: [
      'Angular 19',
      'TypeScript',
      'Tailwind CSS',
      'PrimeNG',
      'ApexCharts',
      'WaveSurfer.js',
      'jsPDF',
      'RxJS',
    ],
    liveUrl: null,
    repoUrl: null,
    videos: [
      {
        src: 'https://drive.google.com/file/d/1tMO0JB85fs_ElyhimJIdLkc0GLOt0lFD/view?usp=sharing',
        label: { ar: 'شاهد فيديو labexa', en: 'Watch labexa Demo' },
      },
    ],
  },
  {
    id: 'teleseha-web',
    category: 'work',
    gradient: 'linear-gradient(135deg, #0ea5e9 0%, #10b981 100%)',
    image: 'images/teleSehaWeb.png',
    icon: 'fa-solid fa-video',
    categoryLabel: {
      ar: 'منصة طبية • موقع ويب',
      en: 'Telemedicine • Website',
    },
    title: {
      ar: 'teleSeha Web — موقع الكشف الطبي عن بُعد',
      en: 'teleSeha Web — Patient Telemedicine Portal',
    },
    shortDesc: {
      ar: 'موقع ويب طبي يتيح للمريض حجز موعد والكشف عند الدكتور عبر مكالمة فيديو (Video Call)، مع متابعة مسار الاستقبال لمعرفة تشخيصه الطبي.',
      en: 'Patient-facing telemedicine website allowing patients to consult doctors via video calls and follow a reception flow to receive their medical diagnosis.',
    },
    learned: {
      ar: 'بناء بوابة المريض بـ Angular وتكامل مسار الحجز ومكالمات الفيديو وعرض نتائج الاستقبال والتشخيص بسلاسة.',
      en: 'Built the patient web portal in Angular connecting booking workflows, video consultation sessions, and diagnosis results.',
    },
    features: {
      ar: [
        'الكشف الطبي عن بُعد عبر مكالمات الفيديو المباشرة (Video Call)',
        'مسار استقبال واضح يتيح للمريض معرفة تشخيصه الطبي',
        'واجهة متجاوبة وسهلة الاستخدام لحجز المواعيد ومتابعة الاستشارة',
      ],
      en: [
        'Remote doctor consultations via live video calls',
        'Patient reception flow to view diagnosis and consultation outcomes',
        'Responsive booking & consultation experience for patients',
      ],
    },
    tech: ['Angular', 'TypeScript', 'RxJS', 'Video Call', 'RTL/LTR'],
    capabilities: ['i18n'],
    liveUrl: null,
    repoUrl: null,
    videos: [
      {
        src: 'https://drive.google.com/file/d/1HgKqHmmUWhbctZoXzbujxwXb_VurTavO/view?usp=sharing',
        label: { ar: 'شاهد فيديو موقع الويب', en: 'Watch Website Demo' },
      },
    ],
  },
  {
    id: 'teleseha-dashboard',
    category: 'work',
    gradient: 'linear-gradient(135deg, #0284c7 0%, #6366f1 100%)',
    image: 'images/teleSehaDashboard.png',
    icon: 'fa-solid fa-hospital-user',
    categoryLabel: {
      ar: 'منصة طبية • لوحة تحكم',
      en: 'Telemedicine • Dashboard',
    },
    title: {
      ar: 'teleSeha Dashboard — لوحة تحكم العيادات والاستقبال',
      en: 'teleSeha Dashboard — Medical Operations Panel',
    },
    shortDesc: {
      ar: 'لوحة تحكم شاملة للأطباء وطاقم الاستقبال لإدارة الكشوفات بالفيديو كول، متابعة مسار استقبال المرضى، وتسجيل التشخيص الطبي.',
      en: 'Comprehensive medical dashboard for doctors and reception teams to manage video call consultations, patient reception workflows, and medical diagnoses.',
    },
    learned: {
      ar: 'تصميم لوحة تحكم طبية متقدمة بـ Angular تدعم مسارات الاستقبال وإدارة الجلسات والتشخيصات بدقة عالية.',
      en: 'Engineered a multi-role medical dashboard handling reception queues, doctor video appointments, and diagnosis records.',
    },
    features: {
      ar: [
        'إدارة جلسات الكشف الطبي عبر الفيديو كول للأطباء',
        'متابعة مسار استقبال المرضى وتسجيل التشخيصات الطبية',
        'جداول وإحصائيات تفاعلية لإدارة العيادة والمرضى',
      ],
      en: [
        'Doctor console for managing remote video call consultations',
        'Reception workflow management and medical diagnosis tracking',
        'Interactive schedules, patient queues, and clinic analytics',
      ],
    },
    tech: ['Angular', 'TypeScript', 'Dashboard UI', 'REST APIs'],
    liveUrl: null,
    repoUrl: null,
    videos: [
      {
        src: 'https://drive.google.com/file/d/164DQSnPekm_JKNXddDW5UAHXXrAZxHiW/view?usp=sharing',
        label: { ar: 'شاهد فيديو لوحة التحكم', en: 'Watch Dashboard Demo' },
      },
    ],
  },
  {
    id: 'graduation-evoting',
    category: 'personal',
    gradient: 'linear-gradient(135deg, #6366f1 0%, #10b981 100%)',
    image: 'images/vote.png',
    icon: 'fa-solid fa-check-to-slot',
    categoryLabel: {
      ar: 'مشروع التخرج • AI & كاميرا',
      en: 'Graduation Project • AI',
    },
    title: {
      ar: 'منصة الانتخابات الإلكترونية بالذكاء الاصطناعي',
      en: 'AI-Verified Online E-Voting Platform',
    },
    shortDesc: {
      ar: 'مشروع التخرج: نظام انتخابات أونلاين يتيح للمستخدم التسجيل برفع صورة البطاقة والتقاط صورة شخصية عبر الكاميرا، ثم التحقق من هويته بالذكاء الاصطناعي عند التصويت بمقارنة صورة الكاميرا المباشرة بصورة التسجيل وصورة البطاقة.',
      en: 'Graduation project: Online voting system where users register with their national ID card and live camera selfie, and AI verifies voter identity before casting a vote by matching a live camera capture against both the registered selfie and ID photo.',
    },
    learned: {
      ar: 'بناء تدفق التحقق البيومتري داخل المتصفح عبر فتح الكاميرا والتقاط الصور، وربطه بنموذج الذكاء الاصطناعي لمقارنة الوجه بالبطاقة والصورة المسجلة لمنع انتحال الهوية.',
      en: 'Built in-browser camera capture workflows for registration and voting, integrating AI face comparison against both the stored selfie and national ID image to prevent impersonation.',
    },
    features: {
      ar: [
        'تسجيل الناخب عبر رفع صورة البطاقة والتقاط صورة شخصية بفتح الكاميرا',
        'التحقق الذكي بالـ AI عند التصويت بمقارنة الصورة المباشرة مع صورة التسجيل والبطاقة',
        'ضمان نزاهة التصويت ومنع التكرار أو انتحال الهوية',
      ],
      en: [
        'Voter registration with national ID upload and live camera selfie capture',
        'AI facial verification at voting time matching live capture to both registration & ID photos',
        'Tamper-resistant voting flow preventing impersonation and duplicate votes',
      ],
    },
    tech: ['Web Camera API', 'AI Face Verification', 'Front-end', 'REST APIs'],
    liveUrl: 'https://morezk12.github.io/Project-Graduate',
    repoUrl: null,
  },
  {
    id: 'travel-website',
    category: 'personal',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
    image: 'images/travel.png',
    icon: 'fa-solid fa-plane-departure',
    categoryLabel: {
      ar: 'مشروع شخصي • HTML/CSS/JS',
      en: 'Personal • HTML/CSS/JS',
    },
    title: {
      ar: 'Travel — موقع سياحة وسفر متجاوب',
      en: 'Travel — Responsive Travel & Tourism Website',
    },
    shortDesc: {
      ar: 'موقع سفر وسياحة بسيط وأنيق مبني بـ HTML و CSS و JavaScript لعرض الوجهات السياحية والعروض بتصميم متجاوب.',
      en: 'Clean and responsive travel and tourism website built with HTML, CSS, and JavaScript showcasing destinations and travel offers.',
    },
    learned: {
      ar: 'تطبيق أساسيات تصميم المواقع المتجاوبة وتنسيق الواجهات والتفاعلات البسيطة باستخدام HTML و CSS و Vanilla JavaScript.',
      en: 'Applied core responsive web design principles, clean layout structuring, and interactive DOM behaviors using HTML, CSS, and Vanilla JS.',
    },
    features: {
      ar: [
        'تصميم جذاب ومتجاوب لعرض الوجهات والرحلات السياحية',
        'بناء كامل بدون مكتبات خارجية بـ HTML و CSS و JS',
        'تفاعلات سلسة وتجربة تصفح مريحة على الموبايل والكمبيوتر',
      ],
      en: [
        'Clean, responsive showcase for destinations and travel packages',
        'Built from scratch with pure HTML5, CSS3, and Vanilla JavaScript',
        'Smooth interactive UI adapted for mobile and desktop screens',
      ],
    },
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    liveUrl: 'https://morezk12.github.io/Travel',
    repoUrl: null,
  },
  {
    id: 'angular-ecommerce',
    category: 'personal',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
    image: 'images/ecommerce.png',
    icon: 'fa-solid fa-cart-shopping',
    categoryLabel: { ar: 'مشروع شخصي • Angular', en: 'Personal • Angular' },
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
    liveUrl: 'https://morezk12.github.io/Angular-Ecommerce/#/home',
    repoUrl: null,
  },
  {
    id: 'netflix-clone',
    category: 'personal',
    gradient: 'linear-gradient(135deg, #dc2626 0%, #7f1d1d 100%)',
    image: 'images/netflix.png',
    icon: 'fa-solid fa-film',
    categoryLabel: { ar: 'مشروع شخصي • Angular', en: 'Personal • Angular' },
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
    liveUrl: 'https://morezk12.github.io/NetFlix-Videos/',
    repoUrl: null,
  },
  {
    id: 'accelon',
    category: 'personal',
    gradient: 'linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)',
    image: 'images/accelonHelth.png',
    icon: 'fa-solid fa-wand-magic-sparkles',
    categoryLabel: { ar: 'مشروع شخصي • Angular', en: 'Personal • Angular' },
    title: {
      ar: 'Accelon Health Website',
      en: 'Accelon Health Website',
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
    liveUrl: 'https://accelonhealth.vercel.app/home',
    repoUrl: null,
  },
  {
    id: 'vision-academy',
    category: 'personal',
    gradient: 'linear-gradient(135deg, #14b8a6 0%, #3b82f6 100%)',
    image: 'images/visionAcademy.png',
    icon: 'fa-solid fa-book-open-reader',
    categoryLabel: {
      ar: 'مشروع شخصي • موقع تعليمي',
      en: 'Personal • Educational',
    },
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
    liveUrl: 'https://morezk12.github.io/VISION-ACADEMYS',
    repoUrl: null,
  },
];
