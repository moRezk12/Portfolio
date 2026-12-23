/* ==========================================================================
   Portfolio Interactive Engine — Mohamed Rezk (Angular Front-end)
   Bilingual AR/EN (RTL/LTR), Dark/Light Mode, Motion & CV Showcase
   ========================================================================== */

const TRANSLATIONS = {
  ar: {
    pageTitle: "محمد رزق محمد | مطور واجهات أمامية (Angular)",
    "brand.name": "محمد رزق محمد",
    "brand.role": "Front-end Developer (Angular)",
    "nav.home": "الرئيسية",
    "nav.about": "نبذة عني",
    "nav.journey": "الخبرات والتعلم",
    "nav.skills": "المهارات",
    "nav.projects": "المشاريع",
    "nav.contact": "تواصل معي",
    "hero.status": "مطور Angular • خبرة عامين في بناء تطبيقات الويب",
    "hero.greeting": "أهلاً بك، أنا",
    "hero.name": "محمد رزق محمد",
    "hero.rolePrefix": "أتخصص في تطوير الويب كـ",
    "hero.bio":
      "مطور واجهات أمامية متخصص في Angular بخبرة سنتين في بناء تطبيقات متجاوبة لمنصات الخدمات الرياضية، أنظمة إدارة المستندات القضائية، تقييم المواقع، والتجارة الإلكترونية، مع دعم كامل للواجهات ثنائية اللغة (RTL/LTR) والوضع الداكن.",
    "hero.ctaProjects": "استعرض مشاريعي",
    "hero.ctaCv": "تحميل السيرة الذاتية",
    "hero.ctaContact": "تواصل معي",
    "hero.floatingMotion": "RTL / LTR & i18n",
    "stats.years": "سنوات خبرة",
    "stats.projects": "مشاريع ومنصات",
    "stats.tech": "تقنية وأداة",
    "about.tag": "نبذة عني",
    "about.badge": "سنوات خبرة Angular",
    "about.title": "مطور Angular شغوف ببناء واجهات سريعة وتجارب مستخدم متقنة",
    "about.p1":
      "أنا محمد رزق محمد، خريج علوم الحاسب (الأكاديمية الحديثة 2025) ومطور واجهات أمامية متخصص في Angular بخبرة عامين في تطوير تطبيقات ويب احترافية لشركات في مصر والإمارات والسعودية.",
    "about.p2":
      "أركز على كتابة كود نظيف وقابل للتوسع باستخدام TypeScript و RxJS وإدارة الحالة (NgRx / NGXS)، مع اهتمام خاص بتصميم واجهات متجاوبة تدعم اللغتين العربية والإنجليزية (RTL/LTR) والوضع الداكن، كما عملت كمدرب Front-end لمساعدة المطورين الجدد على إتقان أساسيات الويب.",
    "about.h1Title": "تطوير Angular متكامل",
    "about.h1Desc": "TypeScript، RxJS، NgRx/NGXS وربط REST APIs",
    "about.h2Title": "واجهات RTL/LTR و Dark Mode",
    "about.h2Desc": "تجارب ثنائية اللغة متجاوبة مع Tailwind CSS و PrimeNG",
    "about.h3Title": "أنظمة إنتاجية حقيقية",
    "about.h3Desc": "منصات طبية، قضائية، تقييم مواقع، وتجارة إلكترونية",
    "about.h4Title": "أساس هندسي وتدريب",
    "about.h4Desc": "خريج علوم حاسب 2025 ومدرب Front-end سابق",
    "journey.tag": "المسيرة العملية والتعليمية",
    "journey.title": "خبراتي ورحلة التعلم",
    "journey.subtitle":
      "خط زمني يوثق خبراتي العملية في بناء أنظمة حقيقية في مصر والإمارات والسعودية، بالإضافة إلى التعليم والتدريب والعمل التطوعي.",
    "skills.tag": "الترسانة التقنية",
    "skills.title": "المهارات والتقنيات",
    "skills.subtitle":
      "التقنيات ولغات البرمجة وأدوات إدارة الحالة وتصميم الواجهات التي أستخدمها يومياً في المشاريع الإنتاجية.",
    "skills.filterAll": "الكل",
    "skills.filterFrameworks": "Angular والواجهات",
    "skills.filterCore": "اللغات والأساسيات",
    "skills.filterTools": "إدارة الحالة والأدوات",
    "projects.tag": "أعمالي ومنصاتي",
    "projects.title": "المشاريع والمنصات التي طورتها",
    "projects.subtitle":
      "مجموعة من المنصات الإنتاجية للشركات والمشاريع الشخصية التي تعكس خبرتي في Angular وتجربة المستخدم. اضغط على أي مشروع للتفاصيل.",
    "projects.filterAll": "جميع المشاريع",
    "projects.filterWork": "منصات العمل",
    "projects.filterPersonal": "مشاريع شخصية",
    "projects.viewDetails": "تفاصيل المشروع",
    "projects.liveDemo": "معاينة / رابط",
    "projects.sourceCode": "GitHub",
    "projects.watchVideo": "شاهد الفيديو",
    "projects.watchVideos": "فيديوهات العرض",
    "video.loading": "جاري تحميل الفيديو...",
    "projects.capI18n": "ترجمة AR/EN (RTL/LTR)",
    "projects.capDark": "الوضع الداكن (Dark Mode)",
    "projects.learnedTitle": "الدور وما تم تنفيذه وتعلمه",
    "projects.featuresTitle": "أبرز المهام والمميزات",
    "projects.techTitle": "التقنيات المستخدمة",
    "contact.tag": "لنعمل معاً",
    "contact.title": "هل تبحث عن مطور Angular لمشروعك القادم؟",
    "contact.desc":
      "يسعدني دائماً التواصل ومناقشة فرص العمل، المشاريع الحرة، أو بناء واجهات ويب احترافية وسريعة. يمكنك التواصل معي مباشرة عبر الهاتف أو البريد أو النموذج.",
    "contact.emailLabel": "البريد الإلكتروني",
    "contact.phoneLabel": "رقم الهاتف / واتساب",
    "contact.locationLabel": "الموقع",
    "contact.locationValue": "بنها، القليوبية، مصر",
    "contact.formName": "الاسم الكامل",
    "contact.formNamePh": "اكتب اسمك هنا...",
    "contact.formEmail": "البريد الإلكتروني",
    "contact.formEmailPh": "name@example.com",
    "contact.formPhone": "رقم الموبايل",
    "contact.formPhonePh": "+20 10 0000 0000",
    "contact.formMessage": "تفاصيل الرسالة",
    "contact.formMessagePh": "أخبرني عن مشروعك أو الفرصة الوظيفية...",
    "contact.formSubmit": "إرسال الرسالة",
    "contact.formSending": "جاري الإرسال...",
    "footer.madeWith": "صُنع بشغف واهتمام بالتفاصيل",
    "footer.rights": "جميع الحقوق محفوظة",
    "toast.copied": "تم نسخ البريد الإلكتروني بنجاح!",
    "toast.formSuccess": "تم إرسال رسالتك بنجاح! سأتواصل معك قريباً.",
    "toast.formSendFail": "تعذر الإرسال المباشر الآن. تأكد من تفعيل الإرسال أو استخدام رابط البريد.",
    "toast.formError": "يرجى ملء جميع الحقول بشكل صحيح.",
    "toast.themeDark": "تم التبديل إلى الوضع الداكن",
    "toast.themeLight": "تم التبديل إلى الوضع الفاتح",
  },
  en: {
    pageTitle: "Mohamed Rezk | Front-end Developer (Angular)",
    "brand.name": "Mohamed Rezk",
    "brand.role": "Front-end Developer (Angular)",
    "nav.home": "Home",
    "nav.about": "About",
    "nav.journey": "Experience & Learning",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "hero.status": "Angular Developer • 2 Years of Experience",
    "hero.greeting": "Hello, I'm",
    "hero.name": "Mohamed Rezk",
    "hero.rolePrefix": "I build modern web apps as an",
    "hero.bio":
      "Angular front-end developer with 2 years of experience building responsive applications for sports services, judicial document workflows, site assessment platforms, and e-commerce using TypeScript, RxJS, REST APIs, and Tailwind CSS with bilingual RTL/LTR support.",
    "hero.ctaProjects": "Explore Projects",
    "hero.ctaCv": "Download CV",
    "hero.ctaContact": "Contact Me",
    "hero.floatingMotion": "RTL / LTR & i18n",
    "stats.years": "Years Experience",
    "stats.projects": "Platforms & Projects",
    "stats.tech": "Tools & Tech",
    "about.tag": "About Me",
    "about.badge": "Years Angular Exp",
    "about.title":
      "Angular Developer Crafting Fast, Clean & Bilingual Web Experiences",
    "about.p1":
      "I'm Mohamed Rezk Mohamed, a Computer Science graduate (Modern Academy, 2025) and Angular Front-end Developer with 2 years of hands-on experience building production web platforms for teams across Egypt, the UAE, and Saudi Arabia.",
    "about.p2":
      "I focus on scalable TypeScript architecture, RxJS reactive flows, and state management (NgRx / NGXS), paired with responsive Arabic/English RTL/LTR interfaces and dark mode. I also served as a Front-end Instructor helping students master modern web fundamentals.",
    "about.h1Title": "Angular Engineering",
    "about.h1Desc": "TypeScript, RxJS, NgRx/NGXS & REST API integration",
    "about.h2Title": "RTL/LTR & Dark Mode UI",
    "about.h2Desc": "Bilingual responsive layouts with Tailwind CSS & PrimeNG",
    "about.h3Title": "Production Systems",
    "about.h3Desc":
      "Telemedicine, judicial workflows, site scoring & e-commerce",
    "about.h4Title": "CS Foundation & Teaching",
    "about.h4Desc":
      "B.Sc. Computer Science (2025) & former Front-end Instructor",
    "journey.tag": "Career & Learning",
    "journey.title": "Experience & Learning Journey",
    "journey.subtitle":
      "A timeline of my professional experience building production platforms across Egypt, UAE, and KSA, alongside my education, teaching, and technical training.",
    "skills.tag": "Technical Stack",
    "skills.title": "Skills & Technologies",
    "skills.subtitle":
      "The languages, Angular ecosystem, state management libraries, and UI tools I use in production applications.",
    "skills.filterAll": "All",
    "skills.filterFrameworks": "Angular & UI",
    "skills.filterCore": "Languages & Core",
    "skills.filterTools": "State & Tools",
    "projects.tag": "Work & Portfolio",
    "projects.title": "Production Platforms & Projects",
    "projects.subtitle":
      "Real-world enterprise systems and personal projects showcasing my Angular architecture, state management, and UI engineering.",
    "projects.filterAll": "All Projects",
    "projects.filterWork": "Work Platforms",
    "projects.filterPersonal": "Personal Projects",
    "projects.viewDetails": "View Details",
    "projects.liveDemo": "Live / Link",
    "projects.sourceCode": "GitHub",
    "projects.watchVideo": "Watch Video",
    "projects.watchVideos": "Watch Videos",
    "video.loading": "Loading video...",
    "projects.capI18n": "Bilingual AR/EN (RTL/LTR)",
    "projects.capDark": "Dark & Light Mode",
    "projects.learnedTitle": "Role, Architecture & Learnings",
    "projects.featuresTitle": "Key Responsibilities & Features",
    "projects.techTitle": "Tech Stack",
    "contact.tag": "Let's Connect",
    "contact.title": "Looking for an Angular Front-end Developer?",
    "contact.desc":
      "I'm open to discussing full-time roles, freelance opportunities, or building responsive bilingual Angular applications. Feel free to reach out directly!",
    "contact.emailLabel": "Email Address",
    "contact.phoneLabel": "Phone / WhatsApp",
    "contact.locationLabel": "Location",
    "contact.locationValue": "Banha, Qalyubia, Egypt",
    "contact.formName": "Full Name",
    "contact.formNamePh": "Enter your name...",
    "contact.formEmail": "Email Address",
    "contact.formEmailPh": "name@example.com",
    "contact.formPhone": "Mobile Number",
    "contact.formPhonePh": "+20 10 0000 0000",
    "contact.formMessage": "Message Details",
    "contact.formMessagePh": "Tell me about your project or role...",
    "contact.formSubmit": "Send Message",
    "contact.formSending": "Sending...",
    "footer.madeWith": "Crafted with passion and attention to detail",
    "footer.rights": "All rights reserved",
    "toast.copied": "Email address copied to clipboard!",
    "toast.formSuccess":
      "Message sent successfully! I will get back to you soon.",
    "toast.formSendFail":
      "Could not send directly right now. Please check email activation or connection.",
    "toast.formError": "Please complete all fields with valid details.",
    "toast.themeDark": "Switched to Dark Mode",
    "toast.themeLight": "Switched to Light Mode",
  },
};

const PORTFOLIO_DATA = {
  typingRoles: {
    ar: [
      "مطور Angular محترف",
      "مهندس واجهات TypeScript & RxJS",
      "مصمم واجهات ثنائية اللغة RTL/LTR",
      "مدرب Front-end سابق",
    ],
    en: [
      "Angular Front-end Developer",
      "TypeScript & RxJS Engineer",
      "Bilingual RTL/LTR UI Builder",
      "Former Front-end Instructor",
    ],
  },

  timeline: [
    {
      period: "Aug 2026 — Present",
      phase: {
        ar: "RTR • مطور واجهات أمامية",
        en: "RTR • Front-end Developer",
      },
      title: {
        ar: "منصة Tammat لتقييم المواقع (Site Assessment)",
        en: "Tammat | Site Assessment Platform",
      },
      desc: {
        ar: "تطوير مسارات العمل (Workflows) لتسجيل المواقع حسب الاسم والنوع والبيئة والتصنيف، وبناء واجهات مراجعة الأدلة وتقييم كل عنصر بنقاط وعرض النتائج بمستويات من البرونزي إلى الماسي.",
        en: "Developing front-end workflows for registering sites by name, type, environment, and category, plus assessment interfaces for reviewing evidence, scoring items, and viewing Bronze-to-Diamond results.",
      },
      tags: ["Angular", "TypeScript", "Workflows", "Scoring UI"],
    },
    {
      period: "Jan 2026 — Aug 2026",
      phase: {
        ar: "Exab • مطور واجهات أمامية",
        en: "Exab • Front-end Developer",
      },
      title: {
        ar: "منصة Sport Oasis (الإمارات) ونظام أمانة منطقة الرياض القضائي (السعودية)",
        en: "Sport Oasis Platform (UAE) & Riyadh Judicial Document System (KSA)",
      },
      desc: {
        ar: "بناء لوحات تحكم بـ Angular و Tailwind CSS لوحدات الأندية الرياضية والمطاعم ومراكز العافية مع ربط REST APIs وتعدد البائعين، بالإضافة إلى شاشات القضايا والأوامر القضائية بصلاحيات مخصصة للقضاة والموظفين.",
        en: "Built Angular & Tailwind CSS dashboards for sports clubs, wellness centers, and multi-vendor bookings (UAE), and developed role-based judicial screens for case files, court orders, and escalation workflows (KSA).",
      },
      tags: ["Angular", "Tailwind CSS", "REST APIs", "RBAC", "RTL/LTR"],
    },
    {
      period: "Sep 2024 — Apr 2025",
      phase: {
        ar: "Client Trip • مطور واجهات أمامية",
        en: "Client Trip • Front-end Developer",
      },
      title: {
        ar: "منصتي RateCV و Tlaqi (السعودية)",
        en: "RateCV & Tlaqi Platforms (KSA)",
      },
      desc: {
        ar: "تطوير واجهات متجاوبة بـ Angular و Tailwind CSS للمنصتين مع دعم الترجمة العربية/الإنجليزية والوضع الداكن، تحسين تجربة المستخدم في RateCV، وتسريع طلبات الـ API في Tlaqi باستخدام RxJS والمشاركة في Sprints و Code Reviews و CI/CD.",
        en: "Developed responsive Angular & Tailwind CSS interfaces with AR/EN localization and dark mode, improved RateCV user flows, optimized Tlaqi API calls with RxJS, and contributed to sprints, code reviews, and CI/CD.",
      },
      tags: ["Angular", "RxJS", "Tailwind CSS", "i18n", "Dark Mode", "CI/CD"],
    },
  ],

  education: [
    {
      icon: "fa-solid fa-graduation-cap",
      image: null,
      period: "2021 — 2025",
      title: {
        ar: "بكالوريوس علوم الحاسب (تخرج 2025)",
        en: "Bachelor of Computer Science (Graduated 2025)",
      },
      place: {
        ar: "الأكاديمية الحديثة (Modern Academy)",
        en: "Modern Academy",
      },
    },
    {
      icon: "fa-solid fa-chalkboard-user",
      image: "images/Front-EndInstructor.jpg",
      period: "2024 — 2025",
      title: {
        ar: "مدرب Front-end (Front-end Instructor)",
        en: "Front-end Instructor",
      },
      place: {
        ar: "الأكاديمية الحديثة (Modern Academy)",
        en: "Modern Academy",
      },
    },
    {
      icon: "fa-brands fa-angular",
      image: "images/certificate.png",
      period: "Sep 2023 — Dec 2023",
      title: {
        ar: "دبلومة تطوير الويب بـ Angular",
        en: "Angular Front-end Web Development",
      },
      place: {
        ar: "INSTANT",
        en: "INSTANT",
      },
    },
    {
      icon: "fa-solid fa-users-gear",
      image: "images/GDSC.jpg",
      period: "Jul 2023 — Aug 2024",
      title: {
        ar: "عضو في أندية مطوري جوجل للطلبة (GDSC)",
        en: "Google Developer Student Clubs (GDSC)",
      },
      place: {
        ar: "أنشطة تقنية ومجتمعية",
        en: "Technical Community & Workshops",
      },
    },
  ],

  skills: [
    {
      name: "Angular",
      category: "frameworks",
      level: 94,
      icon: "fa-brands fa-angular",
      note: {
        ar: "بناء تطبيقات SPA معمارية، Services، Guards، والتوجيه المتقدم.",
        en: "Modular SPA architecture, services, route guards & enterprise UIs.",
      },
    },
    {
      name: "TypeScript",
      category: "core",
      level: 92,
      icon: "fa-solid fa-code",
      note: {
        ar: "كتابة كود آمن الأنواع، Interfaces، Generics وتنظيم النماذج.",
        en: "Strict typing, interfaces, generics & maintainable codebases.",
      },
    },
    {
      name: "RxJS",
      category: "frameworks",
      level: 88,
      icon: "fa-solid fa-diagram-project",
      note: {
        ar: "إدارة التدفقات غير المتزامنة، Operators، وتحسين طلبات الـ API.",
        en: "Reactive streams, async flows, operators & API request optimization.",
      },
    },
    {
      name: "Tailwind CSS",
      category: "frameworks",
      level: 93,
      icon: "fa-solid fa-wind",
      note: {
        ar: "تصميم واجهات حديثة متجاوبة بسرعة مع دعم Dark Mode و RTL.",
        en: "Rapid responsive UI styling with dark mode & logical RTL utilities.",
      },
    },
    {
      name: "Bootstrap & PrimeNG",
      category: "frameworks",
      level: 90,
      icon: "fa-brands fa-bootstrap",
      note: {
        ar: "مكونات جداول ونماذج متقدمة ولوحات تحكم للشركات.",
        en: "Enterprise data tables, form controls & responsive grid systems.",
      },
    },
    {
      name: "RTL/LTR & i18n",
      category: "frameworks",
      level: 95,
      icon: "fa-solid fa-language",
      note: {
        ar: "تعريب كامل للتطبيقات بين العربية والإنجليزية مع عكس الاتجاه.",
        en: "Full Arabic/English localization & seamless RTL/LTR layout switching.",
      },
    },
    {
      name: "JavaScript, HTML5 & CSS3",
      category: "core",
      level: 95,
      icon: "fa-brands fa-js",
      note: {
        ar: "أساسيات قوية في DOM و ES6+ والتصميم المتجاوب والوصولية.",
        en: "Strong ES6+, semantic HTML5, modern CSS Grid/Flexbox & responsiveness.",
      },
    },
    {
      name: "C++, OOP & DSA",
      category: "core",
      level: 82,
      icon: "fa-solid fa-brain",
      note: {
        ar: "أساس هندسي في البرمجة الكائنية وهياكل البيانات والخوارزميات.",
        en: "Solid CS foundations in C++, OOP principles & data structures.",
      },
    },
    {
      name: "NgRx & NGXS",
      category: "state_tools",
      level: 85,
      icon: "fa-solid fa-cubes",
      note: {
        ar: "إدارة الحالة المركزية (State Management) في تطبيقات Angular الكبيرة.",
        en: "Predictable centralized state management for complex Angular apps.",
      },
    },
    {
      name: "REST APIs Integration",
      category: "state_tools",
      level: 92,
      icon: "fa-solid fa-plug",
      note: {
        ar: "ربط الحجوزات، المتاجر، الصلاحيات ومعالجة الأخطاء و Interceptors.",
        en: "HTTP Interceptors, auth tokens, bookings, multi-vendor & error handling.",
      },
    },
    {
      name: "Git, GitHub & CI/CD",
      category: "state_tools",
      level: 88,
      icon: "fa-brands fa-git-alt",
      note: {
        ar: "العمل الجماعي ضمن Agile Sprints ومراجعة الكود والتكامل المستمر.",
        en: "Agile sprints, code reviews, branching workflows & CI/CD pipelines.",
      },
    },
    {
      name: "Figma & UI Motion",
      category: "state_tools",
      level: 84,
      icon: "fa-brands fa-figma",
      note: {
        ar: "تحويل تصاميم Figma بدقة إلى واجهات حية مع أنميشن سلس.",
        en: "Pixel-accurate Figma-to-Angular implementation with smooth animations.",
      },
    },
  ],

  projects: [
    {
      id: "tammat",
      category: "work",
      gradient: "linear-gradient(135deg, #6366f1 0%, #06b6d4 100%)",
      image: "images/tammat.png",
      icon: "fa-solid fa-award",
      categoryLabel: { ar: "منصة عمل • RTR", en: "Work • RTR" },
      title: {
        ar: "Tammat — منصة تقييم المواقع والأدلة",
        en: "Tammat — Site Assessment Platform",
      },
      shortDesc: {
        ar: "منصة متكاملة لتسجيل المواقع، مراجعة الأدلة، احتساب النقاط، وتصنيف النتائج بمستويات من البرونزي إلى الماسي.",
        en: "Comprehensive site assessment platform for site registration, evidence review, scoring, and Bronze-to-Diamond level grading.",
      },
      learned: {
        ar: "تطوير مسارات عمل متعددة الخطوات (Multi-step Workflows) وإدارة حالات التقييم المعقدة بدقة عالية.",
        en: "Engineered structured multi-step assessment workflows and dynamic evidence-scoring interfaces.",
      },
      features: {
        ar: [
          "تسجيل المواقع حسب الاسم والنوع والبيئة والتصنيف",
          "واجهات مراجعة الأدلة وإسناد النقاط لكل عنصر دليل",
          "عرض النتائج النهائية ومستويات التقييم (Bronze إلى Diamond)",
        ],
        en: [
          "Site registration workflows by name, type, environment & category",
          "Evidence review panels with per-item scoring controls",
          "Results dashboard displaying achievement tiers from Bronze to Diamond",
        ],
      },
      tech: ["Angular", "TypeScript", "REST APIs", "Tailwind CSS"],
      liveUrl: "",
      repoUrl: "",
      // videos: [
      //   {
      //     src: '',
      //     label: { ar: 'شاهد فيديو tammat', en: 'Watch tammat Demo' },
      //   },
      // ],
    },
    {
      id: "sport-oasis",
      category: "work",
      gradient: "linear-gradient(135deg, #10b981 0%, #0d9488 100%)",
      image: "images/sportOasis.png",
      icon: "fa-solid fa-dumbbell",
      categoryLabel: { ar: "منصة عمل • الإمارات", en: "Work • UAE (Exab)" },
      title: {
        ar: "Sport Oasis & Wellness Platform",
        en: "Sport Oasis & Wellness Platform",
      },
      shortDesc: {
        ar: "لوحات تحكم وإدارة خدمات للأندية الرياضية والأكاديميات ومراكز العافية والمطاعم مع تعدد البائعين.",
        en: "Angular & Tailwind CSS dashboards and service management modules for sports clubs, academies, wellness centers, retail & restaurants.",
      },
      learned: {
        ar: "بناء وحدات متعددة البائعين (Multi-vendor) وربط أنظمة الحجوزات والمنتجات بواجهات تدعم العربية والإنجليزية.",
        en: "Built multi-vendor management modules and integrated REST APIs for bookings and product listings with full RTL/LTR support.",
      },
      features: {
        ar: [
          "لوحات تحكم شاملة للأندية والأكاديميات والمطاعم والتجزئة",
          "تكامل REST APIs للحجوزات وإدارة المنتجات وتعدد البائعين",
          "واجهات ثنائية اللغة (عربي / إنجليزي) بتوافق RTL/LTR",
        ],
        en: [
          "Dedicated management dashboards across 5+ service verticals",
          "REST API integration for bookings, products & multi-vendor flows",
          "Seamless Arabic/English interfaces with RTL/LTR layouts",
        ],
      },
      tech: ["Angular", "Tailwind CSS", "REST APIs", "RTL/LTR"],
      capabilities: ["i18n"],
      liveUrl: null,
      repoUrl: null,
      videos: [
        {
          src: "https://drive.google.com/file/d/1JMTrCUvu_MftSzFEXrsn0_-MZHvebPch/view?usp=sharing",
          label: { ar: "شاهد فيديو sportOasis", en: "Watch sportOasis Demo" },
        },
      ],
    },
    {
      id: "riyadh-judicial",
      category: "work",
      gradient: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
      image: "images/rrm.png",
      icon: "fa-solid fa-scale-balanced",
      categoryLabel: { ar: "منصة عمل • السعودية", en: "Work • KSA (Exab)" },
      title: {
        ar: "نظام أمانة منطقة الرياض والوثائق القضائية",
        en: "Riyadh Municipality & Judicial Document System",
      },
      shortDesc: {
        ar: "نظام لإدارة ملفات القضايا والأوامر القضائية والتحقيقات ومسارات العمل القانونية بصلاحيات متعددة.",
        en: "Front-end system for case files, court orders, investigations, and legal document workflows with role-based views.",
      },
      learned: {
        ar: "تصميم واجهات دقيقة مبنية على الأدوار (Role-based UI) تسهل على القضاة والموظفين متابعة الطلبات والأحكام والتصعيد.",
        en: "Implemented strict role-based UI views for judges and legal staff supporting submissions, rulings, and escalations.",
      },
      features: {
        ar: [
          "شاشات متكاملة لملفات القضايا والأوامر القضائية والتحقيقات",
          "عرض مخصص حسب الصلاحيات للقضاة والطاقم القانوني",
          "مسارات واضحة لتقديم الطلبات وإصدار الأحكام والتصعيد",
        ],
        en: [
          "Screens for case files, court orders, and investigations",
          "Role-based views tailored for judges and legal staff",
          "End-to-end workflows for submissions, rulings, and escalations",
        ],
      },
      tech: ["Angular", "TypeScript", "RBAC", "Document Workflows"],
      liveUrl: null,
      repoUrl: null,
      videos: [
        {
          src: "https://drive.google.com/file/d/1j1BTQu90lpuLnfedCxoa7m_TjOCetS97/view?usp=sharing",
          label: { ar: "شاهد فيديو النظام", en: "Watch System Demo" },
        },
      ],
    },
    {
      id: "ratecv",
      category: "work",
      gradient: "linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)",
      image: "images/ratecv.png",
      icon: "fa-solid fa-file-circle-check",
      categoryLabel: {
        ar: "منصة عمل • السعودية",
        en: "Work • KSA (Client Trip)",
      },
      title: {
        ar: "RateCV — منصة تحليل السيرة الذاتية والتدريب",
        en: "RateCV — CV Analysis & Training Platform",
      },
      shortDesc: {
        ar: "منصة لتحليل السيرة الذاتية (CV) تتيح للمستخدم رفع ملف الـ CV وإرساله للشركات المناسبة حسب خبرته، مع إمكانية حجز التدريبات.",
        en: "CV analysis platform where users upload their resumes to be matched and sent to companies by experience level, plus book training programs.",
      },
      learned: {
        ar: "تطوير واجهات Angular و Tailwind CSS بتعريب كامل والوضع الداكن، وتحسين مسار رفع وتحليل الـ CV وحجز التدريب.",
        en: "Developed responsive Angular & Tailwind CSS flows with AR/EN localization and dark mode, streamlining CV upload, company matching, and training bookings.",
      },
      features: {
        ar: [
          "رفع وتحليل السيرة الذاتية (CV) وتقييم نقاط القوة",
          "إرسال الـ CV تلقائياً للشركات المناسبة لمستوى الخبرة",
          "نظام متكامل لحجز الدورات والتدريبات مع دعم RTL/LTR و Dark Mode",
        ],
        en: [
          "Resume upload and smart CV analysis & scoring",
          "Automated matching and submission to companies by experience",
          "Training & course booking workflows with RTL/LTR and dark mode",
        ],
      },
      tech: ["Angular", "Tailwind CSS", "i18n", "Dark Mode"],
      capabilities: ["i18n", "darkMode"],
      liveUrl: null,
      repoUrl: null,
      videos: [
        {
          src: "https://drive.google.com/file/d/1aBVovKK6UiGbYAGkg6gE4skXX0CNuTyj/view?usp=sharing",
          label: { ar: "شاهد فيديو RateCV", en: "Watch RateCV Demo" },
        },
      ],
    },
    {
      id: "tlaqi",
      category: "work",
      gradient: "linear-gradient(135deg, #f59e0b 0%, #ec4899 100%)",
      image: "images/tlaqi.png",
      icon: "fa-solid fa-handshake",
      categoryLabel: {
        ar: "منصة عمل • السعودية",
        en: "Work • KSA (Client Trip)",
      },
      title: {
        ar: "Tlaqi — منصة عرض المشاريع والاستثمار",
        en: "Tlaqi — Project Showcase & Investor Marketplace",
      },
      shortDesc: {
        ar: "منصة بأسلوب المتاجر الإلكترونية (E-commerce) تعرض فيها فرق العمل مشاريعها ليدخل المستثمرون للاستثمار فيها، مع ميزة المقارنة بين المشاريع.",
        en: "E-commerce-style marketplace where creators showcase their businesses and projects for investors to compare side-by-side and invest in.",
      },
      learned: {
        ar: "تحسين طلبات الـ API باستخدام RxJS لتقليل تأخير التحميل، وبناء واجهات عرض ومقارنة المشاريع بـ Angular و Tailwind CSS.",
        en: "Optimized API requests with RxJS to eliminate loading delays and built project showcase and comparison views with Angular & Tailwind CSS.",
      },
      features: {
        ar: [
          "عرض الأعمال والمشاريع للمستثمرين بأسلوب E-commerce منظم",
          "أداة مقارنة تفصيلية بين المشاريع لاختيار أنسب فرصة استثمارية",
          "أداء سريع بفضل تحسين تدفقات RxJS ودعم اللغتين والوضع الداكن",
        ],
        en: [
          "E-commerce-style project listings tailored for investors",
          "Side-by-side project comparison to evaluate investment opportunities",
          "Fast RxJS API orchestration with bilingual RTL/LTR & dark mode",
        ],
      },
      tech: [
        "Angular",
        "RxJS",
        "Tailwind CSS",
        "REST APIs",
        "i18n",
        "Dark Mode",
      ],
      capabilities: ["i18n", "darkMode"],
      liveUrl: null,
      repoUrl: null,
      videos: [
        {
          src: "https://drive.google.com/file/d/1pvhTkDLl2-YE5u-ld3sHurbVOFX4j-bv/view?usp=sharing",
          label: { ar: "شاهد فيديو tlaqi", en: "Watch tlaqi Demo" },
        },
      ],
    },
    {
      id: "labexa",
      category: "work",
      gradient: "linear-gradient(135deg, #06b6d4 0%, #6366f1 100%)",
      image: "images/labexa.png",
      icon: "fa-solid fa-tooth",
      categoryLabel: { ar: " Labexa • Angular ", en: "Labexa  • Angular " },
      title: {
        ar: "Labexa — نظام إدارة معامل الأسنان المتكامل",
        en: "Labexa — Dental Laboratory Management SaaS",
      },
      shortDesc: {
        ar: "تطبيق ويب SaaS متكامل لإدارة معامل الأسنان مبني بـ Angular 19، يدير دورة العمل كاملة من استلام الحالات من العيادات وتتبع الإنتاج وحتى الفوترة والتسليم.",
        en: "End-to-end Dental Laboratory Management SaaS web application built with Angular 19, streamlining the entire dental case workflow from clinic intake and production tracking to invoicing and dispatch.",
      },
      learned: {
        ar: "بناء منصة SaaS متكاملة بـ Angular 19 و PrimeNG تضم مخططاً تفاعلياً لـ 32 سناً، محادثة فورية بالرسائل الصوتية (WaveSurfer.js)، خرائط مبيعات تفاعلية (ApexCharts)، وتوليد فواتير PDF تلقائياً (jsPDF).",
        en: "Architected a full-scale Angular 19 SaaS platform featuring an interactive 32-tooth dental chart, real-time chat with voice notes (WaveSurfer.js), analytics & regional sales maps (ApexCharts), and automated PDF generation (jsPDF).",
      },
      features: {
        ar: [
          "لوحة تحليلات فورية (Digital vs. Physical cases) وخريطة مبيعات إقليمية تفاعلية",
          "تتبع دورة الطلب بمخطط أسنان تفاعلي (32-tooth chart)، محادثة صوتية ومرفقات، وفواتير PDF تلقائية",
          "إدارة العيادات (CRM) وتصدير CSV/Excel وكتالوج المنتجات وقوائم الأسعار المتدرجة",
          "إدارة المهام والفرق والأقسام مع صلاحيات RBAC والإشعارات والبحث السريع الشامل",
        ],
        en: [
          "Analytics Dashboard: Real-time KPIs (Digital vs. Physical cases), top clinics & products, and interactive regional sales map",
          "Case & Order Management: 32-tooth dental chart, timeline, real-time chat with voice notes & attachments, and automated Lab Slip & Tax Invoice PDFs",
          "Clinics, Products & Price Lists: Clinic CRM with CSV/Excel export, product catalog with lead-time rules, and tiered price lists",
          "Tasks, Team & RBAC: Internal lab tasks, department & staff management, role-based access control, notifications, and global quick search",
        ],
      },
      tech: [
        "Angular 19",
        "TypeScript",
        "Tailwind CSS",
        "PrimeNG",
        "ApexCharts",
        "WaveSurfer.js",
        "jsPDF",
        "RxJS",
      ],
      liveUrl: null,
      repoUrl: null,
      videos: [
        {
          src: "https://drive.google.com/file/d/1tMO0JB85fs_ElyhimJIdLkc0GLOt0lFD/view?usp=sharing",
          label: { ar: "شاهد فيديو labexa", en: "Watch labexa Demo" },
        },
      ],
    },
    {
      id: "teleseha-web",
      category: "work",
      gradient: "linear-gradient(135deg, #0ea5e9 0%, #10b981 100%)",
      image: "images/teleSehaWeb.png",
      icon: "fa-solid fa-video",
      categoryLabel: {
        ar: "منصة طبية • موقع ويب",
        en: "Telemedicine • Website",
      },
      title: {
        ar: "teleSeha Web — موقع الكشف الطبي عن بُعد",
        en: "teleSeha Web — Patient Telemedicine Portal",
      },
      shortDesc: {
        ar: "موقع ويب طبي يتيح للمريض حجز موعد والكشف عند الدكتور عبر مكالمة فيديو (Video Call)، مع متابعة مسار الاستقبال لمعرفة تشخيصه الطبي.",
        en: "Patient-facing telemedicine website allowing patients to consult doctors via video calls and follow a reception flow to receive their medical diagnosis.",
      },
      learned: {
        ar: "بناء بوابة المريض بـ Angular وتكامل مسار الحجز ومكالمات الفيديو وعرض نتائج الاستقبال والتشخيص بسلاسة.",
        en: "Built the patient web portal in Angular connecting booking workflows, video consultation sessions, and diagnosis results.",
      },
      features: {
        ar: [
          "الكشف الطبي عن بُعد عبر مكالمات الفيديو المباشرة (Video Call)",
          "مسار استقبال واضح يتيح للمريض معرفة تشخيصه الطبي",
          "واجهة متجاوبة وسهلة الاستخدام لحجز المواعيد ومتابعة الاستشارة",
        ],
        en: [
          "Remote doctor consultations via live video calls",
          "Patient reception flow to view diagnosis and consultation outcomes",
          "Responsive booking & consultation experience for patients",
        ],
      },
      tech: ["Angular", "TypeScript", "RxJS", "Video Call", "RTL/LTR"],
      capabilities: ["i18n"],
      liveUrl: null,
      repoUrl: null,
      videos: [
        {
          src: "https://drive.google.com/file/d/1HgKqHmmUWhbctZoXzbujxwXb_VurTavO/view?usp=sharing",
          label: { ar: "شاهد فيديو موقع الويب", en: "Watch Website Demo" },
        },
      ],
    },
    {
      id: "teleseha-dashboard",
      category: "work",
      gradient: "linear-gradient(135deg, #0284c7 0%, #6366f1 100%)",
      image: "images/teleSehaDashboard.png",
      icon: "fa-solid fa-hospital-user",
      categoryLabel: {
        ar: "منصة طبية • لوحة تحكم",
        en: "Telemedicine • Dashboard",
      },
      title: {
        ar: "teleSeha Dashboard — لوحة تحكم العيادات والاستقبال",
        en: "teleSeha Dashboard — Medical Operations Panel",
      },
      shortDesc: {
        ar: "لوحة تحكم شاملة للأطباء وطاقم الاستقبال لإدارة الكشوفات بالفيديو كول، متابعة مسار استقبال المرضى، وتسجيل التشخيص الطبي.",
        en: "Comprehensive medical dashboard for doctors and reception teams to manage video call consultations, patient reception workflows, and medical diagnoses.",
      },
      learned: {
        ar: "تصميم لوحة تحكم طبية متقدمة بـ Angular تدعم مسارات الاستقبال وإدارة الجلسات والتشخيصات بدقة عالية.",
        en: "Engineered a multi-role medical dashboard handling reception queues, doctor video appointments, and diagnosis records.",
      },
      features: {
        ar: [
          "إدارة جلسات الكشف الطبي عبر الفيديو كول للأطباء",
          "متابعة مسار استقبال المرضى وتسجيل التشخيصات الطبية",
          "جداول وإحصائيات تفاعلية لإدارة العيادة والمرضى",
        ],
        en: [
          "Doctor console for managing remote video call consultations",
          "Reception workflow management and medical diagnosis tracking",
          "Interactive schedules, patient queues, and clinic analytics",
        ],
      },
      tech: ["Angular", "TypeScript", "Dashboard UI", "REST APIs"],
      liveUrl: null,
      repoUrl: null,
      videos: [
        {
          src: "https://drive.google.com/file/d/164DQSnPekm_JKNXddDW5UAHXXrAZxHiW/view?usp=sharing",
          label: { ar: "شاهد فيديو لوحة التحكم", en: "Watch Dashboard Demo" },
        },
      ],
    },

    {
      id: "graduation-evoting",
      category: "personal",
      gradient: "linear-gradient(135deg, #6366f1 0%, #10b981 100%)",
      image: "images/vote.png",
      icon: "fa-solid fa-check-to-slot",
      categoryLabel: {
        ar: "مشروع التخرج • AI & كاميرا",
        en: "Graduation Project • AI",
      },
      title: {
        ar: "منصة الانتخابات الإلكترونية بالذكاء الاصطناعي",
        en: "AI-Verified Online E-Voting Platform",
      },
      shortDesc: {
        ar: "مشروع التخرج: نظام انتخابات أونلاين يتيح للمستخدم التسجيل برفع صورة البطاقة والتقاط صورة شخصية عبر الكاميرا، ثم التحقق من هويته بالذكاء الاصطناعي عند التصويت بمقارنة صورة الكاميرا المباشرة بصورة التسجيل وصورة البطاقة.",
        en: "Graduation project: Online voting system where users register with their national ID card and live camera selfie, and AI verifies voter identity before casting a vote by matching a live camera capture against both the registered selfie and ID photo.",
      },
      learned: {
        ar: "بناء تدفق التحقق البيومتري داخل المتصفح عبر فتح الكاميرا والتقاط الصور، وربطه بنموذج الذكاء الاصطناعي لمقارنة الوجه بالبطاقة والصورة المسجلة لمنع انتحال الهوية.",
        en: "Built in-browser camera capture workflows for registration and voting, integrating AI face comparison against both the stored selfie and national ID image to prevent impersonation.",
      },
      features: {
        ar: [
          "تسجيل الناخب عبر رفع صورة البطاقة والتقاط صورة شخصية بفتح الكاميرا",
          "التحقق الذكي بالـ AI عند التصويت بمقارنة الصورة المباشرة مع صورة التسجيل والبطاقة",
          "ضمان نزاهة التصويت ومنع التكرار أو انتحال الهوية",
        ],
        en: [
          "Voter registration with national ID upload and live camera selfie capture",
          "AI facial verification at voting time matching live capture to both registration & ID photos",
          "Tamper-resistant voting flow preventing impersonation and duplicate votes",
        ],
      },
      tech: [
        "Web Camera API",
        "AI Face Verification",
        "Front-end",
        "REST APIs",
      ],
      liveUrl: "https://morezk12.github.io/Project-Graduate",
      repoUrl: null,
    },
    {
      id: "travel-website",
      category: "personal",
      gradient: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)",
      image: "images/travel.png",
      icon: "fa-solid fa-plane-departure",
      categoryLabel: {
        ar: "مشروع شخصي • HTML/CSS/JS",
        en: "Personal • HTML/CSS/JS",
      },
      title: {
        ar: "Travel — موقع سياحة وسفر متجاوب",
        en: "Travel — Responsive Travel & Tourism Website",
      },
      shortDesc: {
        ar: "موقع سفر وسياحة بسيط وأنيق مبني بـ HTML و CSS و JavaScript لعرض الوجهات السياحية والعروض بتصميم متجاوب.",
        en: "Clean and responsive travel and tourism website built with HTML, CSS, and JavaScript showcasing destinations and travel offers.",
      },
      learned: {
        ar: "تطبيق أساسيات تصميم المواقع المتجاوبة وتنسيق الواجهات والتفاعلات البسيطة باستخدام HTML و CSS و Vanilla JavaScript.",
        en: "Applied core responsive web design principles, clean layout structuring, and interactive DOM behaviors using HTML, CSS, and Vanilla JS.",
      },
      features: {
        ar: [
          "تصميم جذاب ومتجاوب لعرض الوجهات والرحلات السياحية",
          "بناء كامل بدون مكتبات خارجية بـ HTML و CSS و JS",
          "تفاعلات سلسة وتجربة تصفح مريحة على الموبايل والكمبيوتر",
        ],
        en: [
          "Clean, responsive showcase for destinations and travel packages",
          "Built from scratch with pure HTML5, CSS3, and Vanilla JavaScript",
          "Smooth interactive UI adapted for mobile and desktop screens",
        ],
      },
      tech: ["HTML5", "CSS3", "JavaScript"],
      liveUrl: "https://morezk12.github.io/Travel",
      repoUrl: null,
    },
    {
      id: "angular-ecommerce",
      category: "personal",
      gradient: "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)",
      image: "images/ecommerce.png",
      icon: "fa-solid fa-cart-shopping",
      categoryLabel: { ar: "مشروع شخصي • Angular", en: "Personal • Angular" },
      title: {
        ar: "Angular E-commerce Storefront",
        en: "Angular E-commerce Storefront",
      },
      shortDesc: {
        ar: "متجر إلكتروني متكامل بـ Angular يعرض المنتجات مع الفلترة وسلة المشتريات وربط الـ API.",
        en: "Full Angular storefront featuring product listings, multi-criteria filtering, shopping cart, and REST API integration.",
      },
      learned: {
        ar: "بناء حالة سلة التسوق وإدارة الفلاتر والربط الفعلي مع واجهات برمجة المنتجات.",
        en: "Built interactive cart state, dynamic product filtering, and responsive storefront layouts with Bootstrap.",
      },
      features: {
        ar: [
          "عرض المنتجات وتفاصيلها مع البحث والفلترة",
          "سلة مشتريات تفاعلية مع تحديث الكميات والإجمالي",
          "تصميم متجاوب بالكامل باستخدام Bootstrap",
        ],
        en: [
          "Product catalog with live search and category filtering",
          "Interactive cart management with real-time totals",
          "Responsive Bootstrap layout integrated with REST APIs",
        ],
      },
      tech: ["Angular", "TypeScript", "Bootstrap", "REST APIs"],
      liveUrl: "https://morezk12.github.io/Angular-Ecommerce/#/home",
      repoUrl: null,
    },
    {
      id: "netflix-clone",
      category: "personal",
      gradient: "linear-gradient(135deg, #dc2626 0%, #7f1d1d 100%)",
      image: "images/netflix.png",
      icon: "fa-solid fa-film",
      categoryLabel: { ar: "مشروع شخصي • Angular", en: "Personal • Angular" },
      title: {
        ar: "Netflix Clone — منصة تصفح الأفلام",
        en: "Netflix Clone — Movie Browsing UI",
      },
      shortDesc: {
        ar: "واجهة تصفح أفلام وعروض بـ Angular و TypeScript مع جلب بيانات ديناميكي من API وخدمات Angular.",
        en: "Angular & TypeScript movie-browsing interface powered by dynamic API data, Angular services, and responsive Bootstrap grids.",
      },
      learned: {
        ar: "تنظيم جلب البيانات عبر Angular Services وبناء واجهات عرض وسائط جذابة ومتجاوبة.",
        en: "Structured data fetching with reusable Angular services and responsive Bootstrap media carousels.",
      },
      features: {
        ar: [
          "جلب ديناميكي للأفلام والتصنيفات عبر API",
          "معمارية نظيفة تعتمد على Angular Services",
          "تخطيط متجاوب ومستوحى من تجربة Netflix",
        ],
        en: [
          "Dynamic movie & genre fetching via external APIs",
          "Clean separation of concerns with Angular services",
          "Responsive Bootstrap showcase layouts",
        ],
      },
      tech: ["Angular", "TypeScript", "Services", "Bootstrap"],
      liveUrl: "https://morezk12.github.io/NetFlix-Videos/",
      repoUrl: null,
    },
    {
      id: "accelon",
      category: "personal",
      gradient: "linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)",
      image: "images/accelonHelth.png",
      icon: "fa-solid fa-wand-magic-sparkles",
      categoryLabel: { ar: "مشروع شخصي • Angular", en: "Personal • Angular" },
      title: {
        ar: "Accelon Health Website",
        en: "Accelon Health Website",
      },
      shortDesc: {
        ar: "تطبيق Angular متجاوب مبني بـ Tailwind CSS مع حركات تفاعلية (Animations) وعناصر واجهة عصرية.",
        en: "Responsive Angular application built with Tailwind CSS, smooth animations, and interactive UI elements.",
      },
      learned: {
        ar: "دمج حركات الواجهة الدقيقة مع أداء عالٍ وتصميم متجاوب بـ Tailwind CSS داخل Angular.",
        en: "Crafted fluid animations and interactive UI components using Angular and Tailwind CSS.",
      },
      features: {
        ar: [
          "تصميم عصري متجاوب على جميع الشاشات",
          "حركات وتفاعلات جذابة لتحسين تجربة المستخدم",
          "هيكلة مكونات نظيفة وقابلة لإعادة الاستخدام",
        ],
        en: [
          "Fully responsive modern layout across viewports",
          "Engaging micro-animations and interactive elements",
          "Reusable Angular component architecture",
        ],
      },
      tech: ["Angular", "Tailwind CSS", "Animations", "TypeScript"],
      liveUrl: "https://accelonhealth.vercel.app/home",
      repoUrl: null,
    },
    {
      id: "vision-academy",
      category: "personal",
      gradient: "linear-gradient(135deg, #14b8a6 0%, #3b82f6 100%)",
      image: "images/visionAcademy.png",
      icon: "fa-solid fa-book-open-reader",
      categoryLabel: {
        ar: "مشروع شخصي • موقع تعليمي",
        en: "Personal • Educational",
      },
      title: {
        ar: "Vision Academy Website",
        en: "Vision Academy Website",
      },
      shortDesc: {
        ar: "موقع تعليمي متجاوب لتقديم الدورات والمحتوى التعليمي باستخدام HTML و CSS و JavaScript و Bootstrap.",
        en: "Responsive educational website presenting courses and learning tracks built with HTML, CSS, JavaScript, and Bootstrap.",
      },
      learned: {
        ar: "ترسيخ أساسيات تطوير الواجهات وبناء صفحات تعليمية متناسقة وسهلة التصفح.",
        en: "Strengthened core front-end layout structure and interactive vanilla JS components.",
      },
      features: {
        ar: [
          "عرض واضح للدورات والمسارات التعليمية",
          "تفاعلات سلسة باستخدام JavaScript",
          "تصميم متجاوب يعمل بكفاءة على الموبايل والكمبيوتر",
        ],
        en: [
          "Structured course catalog and educational sections",
          "Interactive UI behaviors with Vanilla JavaScript",
          "Mobile-friendly Bootstrap grid layout",
        ],
      },
      tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
      liveUrl: "https://morezk12.github.io/VISION-ACADEMYS",
      repoUrl: null,
    },
  ],
};

// State
let currentLang = document.documentElement.getAttribute("lang") || "ar";
let currentTheme =
  document.documentElement.getAttribute("data-theme") || "dark";
let activeSkillFilter = "all";
let activeProjectFilter = "all";
let typingTimer = null;
let statsAnimated = false;

// DOM Elements
const htmlEl = document.documentElement;
const headerEl = document.getElementById("siteHeader");
const scrollProgressEl = document.getElementById("scrollProgress");
const langToggleBtn = document.getElementById("langToggle");
const langLabelEl = document.getElementById("langLabel");
const themeToggleBtn = document.getElementById("themeToggle");
const mobileMenuBtn = document.getElementById("mobileMenuToggle");
const mobileDrawer = document.getElementById("mobileDrawer");
const typingTextEl = document.getElementById("typingText");
const timelineContainer = document.getElementById("timelineContainer");
const eduGrid = document.getElementById("eduGrid");
const skillsGrid = document.getElementById("skillsGrid");
const projectsGrid = document.getElementById("projectsGrid");
const projectModal = document.getElementById("projectModal");
const modalBody = document.getElementById("modalBody");
const modalCloseBtn = document.getElementById("modalClose");
const videoModal = document.getElementById("videoModal");
const videoModalCloseBtn = document.getElementById("videoModalClose");
const videoModalBadge = document.getElementById("videoModalBadge");
const videoModalTitle = document.getElementById("videoModalTitle");
const videoModalTabs = document.getElementById("videoModalTabs");
const projectVideoPlayer = document.getElementById("projectVideoPlayer");
const projectVideoIframe = document.getElementById("projectVideoIframe");
const videoLoader = document.getElementById("videoLoader");
const toastEl = document.getElementById("toast");
const copyEmailBtn = document.getElementById("copyEmailBtn");
const contactForm = document.getElementById("contactForm");
const backToTopBtn = document.getElementById("backToTop");
const currentYearEl = document.getElementById("currentYear");

/* ==========================================================================
   Toast Notification
   ========================================================================== */
let toastTimeout = null;
function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2800);
}

/* ==========================================================================
   Theme Management (Dark & Light Mode)
   ========================================================================== */
function applyTheme(theme, announce = false) {
  currentTheme = theme;
  htmlEl.setAttribute("data-theme", theme);
  localStorage.setItem("portfolio_theme", theme);
  if (announce) {
    const msgKey = theme === "dark" ? "toast.themeDark" : "toast.themeLight";
    showToast(TRANSLATIONS[currentLang][msgKey]);
  }
}

themeToggleBtn?.addEventListener("click", () => {
  applyTheme(currentTheme === "dark" ? "light" : "dark", true);
});

/* ==========================================================================
   Internationalization (AR / EN + RTL / LTR)
   ========================================================================== */
function t(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || key;
}

function applyLanguage(lang) {
  currentLang = lang;
  htmlEl.setAttribute("lang", lang);
  htmlEl.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  localStorage.setItem("portfolio_lang", lang);

  document.title = t("pageTitle");
  if (langLabelEl) {
    langLabelEl.textContent = lang === "ar" ? "EN" : "عربي";
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (TRANSLATIONS[lang][key]) {
      el.textContent = TRANSLATIONS[lang][key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (TRANSLATIONS[lang][key]) {
      el.setAttribute("placeholder", TRANSLATIONS[lang][key]);
    }
  });

  renderTimeline();
  renderEducation();
  renderSkills();
  renderProjects();
  startTypingEffect();
  observeReveals();
}

langToggleBtn?.addEventListener("click", () => {
  applyLanguage(currentLang === "ar" ? "en" : "ar");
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

  typingTextEl.textContent = "";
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
          ${item.tags.map((tag) => `<span class="tag-chip">${tag}</span>`).join("")}
        </div>
      </article>
    `,
    )
    .join("");
}

function renderEducation() {
  if (!eduGrid) return;
  eduGrid.innerHTML = PORTFOLIO_DATA.education
    .map(
      (edu, idx) => `
      <article class="edu-card">
        ${
          edu.image
            ? `<button type="button" class="edu-media" data-edu-index="${idx}" aria-label="${edu.title[currentLang]}">
                <img src="${encodeURI(edu.image)}" alt="${edu.title[currentLang]}" loading="lazy" />
                <span class="edu-zoom-badge" aria-hidden="true"><i class="fa-solid fa-expand"></i></span>
              </button>`
            : ""
        }
        <div class="edu-head">
          <div class="edu-icon"><i class="${edu.icon}"></i></div>
          <div>
            <span class="edu-period">${edu.period}</span>
            <h3 class="edu-title">${edu.title[currentLang]}</h3>
            <p class="edu-place">${edu.place[currentLang]}</p>
          </div>
        </div>
      </article>
    `,
    )
    .join("");
}

function openEduImageModal(index) {
  const edu = PORTFOLIO_DATA.education[index];
  if (!edu?.image || !projectModal || !modalBody) return;

  modalBody.innerHTML = `
    <div class="edu-head">
      <div class="edu-icon"><i class="${edu.icon}"></i></div>
      <div>
        <span class="edu-period">${edu.period}</span>
        <h3 class="modal-title" id="modalTitle">${edu.title[currentLang]}</h3>
        <p class="edu-place">${edu.place[currentLang]}</p>
      </div>
    </div>
    <img class="edu-lightbox-img" src="${encodeURI(edu.image)}" alt="${edu.title[currentLang]}" />
  `;

  projectModal.classList.add("open");
  projectModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function renderSkills() {
  if (!skillsGrid) return;
  const filtered =
    activeSkillFilter === "all"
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
    `,
    )
    .join("");

  requestAnimationFrame(() => {
    skillsGrid.querySelectorAll(".skill-bar-fill").forEach((bar) => {
      bar.style.width = bar.getAttribute("data-level") + "%";
    });
  });
}

function renderCapabilities(capabilities) {
  if (!capabilities || !capabilities.length) return "";
  return `
    <div class="project-highlights">
      ${
        capabilities.includes("i18n")
          ? `<span class="cap-badge cap-i18n"><i class="fa-solid fa-language"></i><span>${t("projects.capI18n")}</span></span>`
          : ""
      }
      ${
        capabilities.includes("darkMode")
          ? `<span class="cap-badge cap-dark"><i class="fa-solid fa-circle-half-stroke"></i><span>${t("projects.capDark")}</span></span>`
          : ""
      }
    </div>
  `;
}

function renderProjects() {
  if (!projectsGrid) return;
  const filtered =
    activeProjectFilter === "all"
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter(
          (p) => p.category === activeProjectFilter,
        );

  projectsGrid.innerHTML = filtered
    .map(
      (project, idx) => `
      <article class="project-card" style="animation-delay: ${idx * 60}ms">
        <div class="project-preview ${project.image ? "has-image" : ""}" style="background: ${project.gradient}">
          ${
            project.image
              ? `<img class="project-preview-img" src="${encodeURI(project.image)}" alt="${project.title[currentLang]}" loading="lazy" />`
              : `<div class="preview-pattern" aria-hidden="true"></div>`
          }
          <div class="project-preview-top">
            <span class="project-cat-badge">${project.categoryLabel[currentLang]}</span>
            ${
              project.videos && project.videos.length
                ? `<button type="button" class="preview-play-fab" data-video-project="${project.id}" aria-label="${t("projects.watchVideo")}" title="${t("projects.watchVideo")}">
                    <i class="fa-solid fa-play"></i>
                  </button>`
                : ""
            }
          </div>
          ${
            project.image
              ? ""
              : `<div class="project-preview-icon"><i class="${project.icon}"></i></div>`
          }
        </div>
        <div class="project-body">
          <h3 class="project-title">${project.title[currentLang]}</h3>
          <p class="project-desc">${project.shortDesc[currentLang]}</p>
          ${renderCapabilities(project.capabilities)}
          <div class="project-tech">
            ${project.tech.map((tech) => `<span class="tag-chip">${tech}</span>`).join("")}
          </div>
          <div class="project-footer">
            <button type="button" class="project-details-btn" data-project-id="${project.id}">
              <span>${t("projects.viewDetails")}</span>
              <i class="fa-solid fa-arrow-left rtl-flip"></i>
            </button>
            <div class="project-links">
              ${
                project.videos && project.videos.length
                  ? `<button type="button" class="project-video-btn" data-video-project="${project.id}">
                      <i class="fa-solid fa-play"></i>
                      <span>${project.videos.length > 1 ? t("projects.watchVideos") : t("projects.watchVideo")}</span>
                    </button>`
                  : ""
              }
              ${
                project.liveUrl
                  ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="icon-link" aria-label="${t("projects.liveDemo")}" title="${t("projects.liveDemo")}">
                      <i class="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>`
                  : ""
              }
              ${
                project.repoUrl
                  ? `<a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="icon-link" aria-label="${t("projects.sourceCode")}" title="${t("projects.sourceCode")}">
                      <i class="fa-brands fa-github"></i>
                    </a>`
                  : ""
              }
            </div>
          </div>
        </div>
      </article>
    `,
    )
    .join("");
}

/* ==========================================================================
   Filters (Skills & Projects)
   ========================================================================== */
document.getElementById("skillTabs")?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-skill-filter]");
  if (!btn) return;
  activeSkillFilter = btn.getAttribute("data-skill-filter");
  document
    .querySelectorAll("[data-skill-filter]")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderSkills();
});

document.getElementById("projectTabs")?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-project-filter]");
  if (!btn) return;
  activeProjectFilter = btn.getAttribute("data-project-filter");
  document
    .querySelectorAll("[data-project-filter]")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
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

    ${
      project.image
        ? `<div class="modal-shot"><img src="${encodeURI(project.image)}" alt="${project.title[currentLang]}" /></div>`
        : ""
    }

    <div class="modal-section">
      <p>${project.shortDesc[currentLang]}</p>
      ${renderCapabilities(project.capabilities)}
    </div>

    <div class="modal-section">
      <h4><i class="fa-solid fa-lightbulb"></i> ${t("projects.learnedTitle")}</h4>
      <p>${project.learned[currentLang]}</p>
    </div>

    <div class="modal-section">
      <h4><i class="fa-solid fa-check-double"></i> ${t("projects.featuresTitle")}</h4>
      <ul class="modal-features">
        ${project.features[currentLang]
          .map(
            (feat) =>
              `<li><i class="fa-solid fa-circle-check"></i><span>${feat}</span></li>`,
          )
          .join("")}
      </ul>
    </div>

    <div class="modal-section">
      <h4><i class="fa-solid fa-microchip"></i> ${t("projects.techTitle")}</h4>
      <div class="timeline-tags">
        ${project.tech.map((tech) => `<span class="tag-chip">${tech}</span>`).join("")}
      </div>
    </div>

    <div class="modal-actions">
      ${
        project.videos && project.videos.length
          ? project.videos
              .map(
                (vid, idx) => `
          <button type="button" class="btn btn-primary" data-open-video="${project.id}" data-video-index="${idx}">
            <i class="fa-solid fa-circle-play"></i>
            <span>${vid.label[currentLang]}</span>
          </button>`,
              )
              .join("")
          : ""
      }
      ${
        project.liveUrl
          ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
              <i class="fa-solid fa-arrow-up-right-from-square"></i>
              <span>${t("projects.liveDemo")}</span>
            </a>`
          : ""
      }
      ${
        project.repoUrl
          ? `<a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
              <i class="fa-brands fa-github"></i>
              <span>${t("projects.sourceCode")}</span>
            </a>`
          : ""
      }
    </div>
  `;

  projectModal.classList.add("open");
  projectModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  if (!projectModal) return;
  projectModal.classList.remove("open");
  projectModal.setAttribute("aria-hidden", "true");
  if (!videoModal?.classList.contains("open")) {
    document.body.style.overflow = "";
  }
}

/* ==========================================================================
   Video Preview Popup Modal
   ========================================================================== */
function getGoogleDriveEmbedUrl(url) {
  const match = String(url || "").match(
    /drive\.google\.com\/file\/d\/([^/?#]+)/i,
  );
  return match ? `https://drive.google.com/file/d/${match[1]}/preview` : null;
}

let videoLoaderTimer = null;
function setVideoLoading(isLoading) {
  clearTimeout(videoLoaderTimer);
  if (!videoLoader) return;
  videoLoader.classList.toggle("hidden", !isLoading);
}

projectVideoPlayer?.addEventListener("loadstart", () => {
  if (!projectVideoPlayer.hidden && projectVideoPlayer.getAttribute("src")) {
    setVideoLoading(true);
  }
});
projectVideoPlayer?.addEventListener("waiting", () => {
  if (!projectVideoPlayer.hidden && projectVideoPlayer.getAttribute("src")) {
    setVideoLoading(true);
  }
});
["loadeddata", "canplay", "playing", "error"].forEach((evt) => {
  projectVideoPlayer?.addEventListener(evt, () => setVideoLoading(false));
});

projectVideoIframe?.addEventListener("load", () => {
  if (
    videoModal?.classList.contains("open") &&
    !projectVideoIframe.hidden &&
    projectVideoIframe.getAttribute("src") &&
    projectVideoIframe.getAttribute("src") !== "about:blank"
  ) {
    setVideoLoading(false);
  }
});

function loadVideoAtIndex(project, index) {
  if (!project?.videos?.length) return;
  const safeIndex = Math.max(0, Math.min(index, project.videos.length - 1));
  const video = project.videos[safeIndex];

  videoModalTabs?.querySelectorAll(".video-tab-btn").forEach((btn, idx) => {
    btn.classList.toggle("active", idx === safeIndex);
  });

  setVideoLoading(true);

  const driveEmbed = getGoogleDriveEmbedUrl(video.src);
  if (driveEmbed && projectVideoIframe) {
    if (projectVideoPlayer) {
      projectVideoPlayer.pause();
      projectVideoPlayer.removeAttribute("src");
      projectVideoPlayer.load();
      projectVideoPlayer.hidden = true;
    }
    projectVideoIframe.hidden = false;
    projectVideoIframe.src = driveEmbed;
    videoLoaderTimer = setTimeout(() => setVideoLoading(false), 12000);
    return;
  }

  if (projectVideoIframe) {
    projectVideoIframe.src = "about:blank";
    projectVideoIframe.hidden = true;
  }

  if (projectVideoPlayer) {
    projectVideoPlayer.hidden = false;
    projectVideoPlayer.pause();
    projectVideoPlayer.muted = true;
    projectVideoPlayer.defaultMuted = true;
    projectVideoPlayer.src = encodeURI(video.src);
    projectVideoPlayer.load();
    const playPromise = projectVideoPlayer.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
  }
}

function openVideoModal(projectId, initialIndex = 0) {
  const project = PORTFOLIO_DATA.projects.find((p) => p.id === projectId);
  if (!project?.videos?.length || !videoModal) return;

  if (videoModalBadge) {
    videoModalBadge.textContent = project.categoryLabel[currentLang];
  }
  if (videoModalTitle) {
    videoModalTitle.textContent = project.title[currentLang];
  }

  if (videoModalTabs) {
    if (project.videos.length > 1) {
      videoModalTabs.hidden = false;
      videoModalTabs.innerHTML = project.videos
        .map(
          (vid, idx) => `
          <button type="button" class="video-tab-btn ${idx === initialIndex ? "active" : ""}" data-video-tab="${idx}">
            <i class="fa-solid fa-play"></i>
            <span>${vid.label[currentLang]}</span>
          </button>
        `,
        )
        .join("");
    } else {
      videoModalTabs.hidden = true;
      videoModalTabs.innerHTML = "";
    }
  }

  videoModal.dataset.activeProject = projectId;
  loadVideoAtIndex(project, initialIndex);

  videoModal.classList.add("open");
  videoModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeVideoModal() {
  if (!videoModal) return;
  setVideoLoading(false);
  if (projectVideoPlayer) {
    projectVideoPlayer.pause();
    projectVideoPlayer.removeAttribute("src");
    projectVideoPlayer.load();
    projectVideoPlayer.hidden = false;
  }
  if (projectVideoIframe) {
    projectVideoIframe.src = "about:blank";
    projectVideoIframe.hidden = true;
  }
  videoModal.classList.remove("open");
  videoModal.setAttribute("aria-hidden", "true");
  delete videoModal.dataset.activeProject;
  if (!projectModal?.classList.contains("open")) {
    document.body.style.overflow = "";
  }
}

eduGrid?.addEventListener("click", (e) => {
  const eduBtn = e.target.closest("[data-edu-index]");
  if (eduBtn) {
    openEduImageModal(Number(eduBtn.getAttribute("data-edu-index")));
  }
});

projectsGrid?.addEventListener("click", (e) => {
  const videoBtn = e.target.closest("[data-video-project]");
  if (videoBtn) {
    openVideoModal(videoBtn.getAttribute("data-video-project"), 0);
    return;
  }
  const btn = e.target.closest("[data-project-id]");
  if (btn) {
    openProjectModal(btn.getAttribute("data-project-id"));
  }
});

modalBody?.addEventListener("click", (e) => {
  const vidBtn = e.target.closest("[data-open-video]");
  if (vidBtn) {
    const projectId = vidBtn.getAttribute("data-open-video");
    const vidIdx = Number(vidBtn.getAttribute("data-video-index") || 0);
    openVideoModal(projectId, vidIdx);
  }
});

videoModalTabs?.addEventListener("click", (e) => {
  const tabBtn = e.target.closest("[data-video-tab]");
  if (!tabBtn || !videoModal) return;
  const project = PORTFOLIO_DATA.projects.find(
    (p) => p.id === videoModal.dataset.activeProject,
  );
  if (project) {
    loadVideoAtIndex(project, Number(tabBtn.getAttribute("data-video-tab")));
  }
});

modalCloseBtn?.addEventListener("click", closeProjectModal);
projectModal?.addEventListener("click", (e) => {
  if (e.target === projectModal) closeProjectModal();
});
videoModalCloseBtn?.addEventListener("click", closeVideoModal);
videoModal?.addEventListener("click", (e) => {
  if (e.target === videoModal) closeVideoModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (videoModal?.classList.contains("open")) {
      closeVideoModal();
    } else if (projectModal?.classList.contains("open")) {
      closeProjectModal();
    }
  }
});

/* ==========================================================================
   Scroll Animations, Counters & Navigation Spy
   ========================================================================== */
function observeReveals() {
  const revealEls = document.querySelectorAll(".reveal:not(.visible)");
  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = Number(entry.target.getAttribute("data-delay") || 0);
          setTimeout(() => {
            entry.target.classList.add("visible");
          }, delay);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealEls.forEach((el) => observer.observe(el));
}

function animateCounters() {
  if (statsAnimated) return;
  const counters = document.querySelectorAll(".stat-value[data-count]");
  if (!counters.length) return;
  statsAnimated = true;

  counters.forEach((el) => {
    const target = Number(el.getAttribute("data-count"));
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
    headerEl.classList.toggle("scrolled", scrollTop > 20);
  }

  const sections = document.querySelectorAll("main section[id]");
  let currentId = "home";
  sections.forEach((sec) => {
    if (scrollTop >= sec.offsetTop - 160) {
      currentId = sec.id;
    }
  });

  document.querySelectorAll(".nav-link, .mobile-nav-link").forEach((link) => {
    const href = link.getAttribute("href");
    link.classList.toggle("active", href === `#${currentId}`);
  });
}

window.addEventListener("scroll", handleScroll, { passive: true });

/* ==========================================================================
   3D Card Tilt & Magnetic Buttons (Desktop Pointer Only)
   ========================================================================== */
function initInteractiveMotion() {
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  if (prefersReduced || !finePointer) return;

  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width / 2) * 0.16;
      const dy = (e.clientY - rect.top - rect.height / 2) * 0.16;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
}

/* ==========================================================================
   Mobile Menu, Copy Email, Contact Form, Back To Top
   ========================================================================== */
mobileMenuBtn?.addEventListener("click", () => {
  const isOpen = mobileDrawer.classList.toggle("open");
  mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
});

mobileDrawer?.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    mobileDrawer.classList.remove("open");
    mobileMenuBtn?.setAttribute("aria-expanded", "false");
    mobileDrawer.setAttribute("aria-hidden", "true");
  }
});

copyEmailBtn?.addEventListener("click", async () => {
  const email =
    document.getElementById("emailText")?.textContent?.trim() ||
    "mohamedrazk54@gmail.com";
  try {
    await navigator.clipboard.writeText(email);
    showToast(t("toast.copied"));
  } catch {
    showToast(email);
  }
});

const TARGET_EMAIL = "mohamedrazk54@gmail.com";
const WEB3FORMS_ACCESS_KEY = "055b5cfa-9435-41da-9dd3-40cd413af050";

contactForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("senderName")?.value.trim();
  const email = document.getElementById("senderEmail")?.value.trim();
  const phone = document.getElementById("senderPhone")?.value.trim();
  const message = document.getElementById("senderMessage")?.value.trim();
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || "");
  const phoneValid = /^[+\d\s()-]{7,20}$/.test(phone || "");

  if (!name || !emailValid || !phoneValid || !message) {
    showToast(t("toast.formError"));
    return;
  }

  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const submitLabel = submitBtn?.querySelector("span");
  const submitIcon = submitBtn?.querySelector("i");

  if (submitBtn) submitBtn.disabled = true;
  if (submitLabel) submitLabel.textContent = t("contact.formSending");
  if (submitIcon) submitIcon.className = "fa-solid fa-spinner fa-spin";

  try {
    if (WEB3FORMS_ACCESS_KEY) {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name,
          email,
          phone,
          message,
          // subject: `New Portfolio Message from ${name}`,
          subject: 'portfolio', // ده عنوان الرسالة اللي هيوصلك على الإيميل
          from_name: name // (اختياري) اسم المُرسِل اللي يظهرلك
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success) {
        throw new Error(data.message || "Web3Forms request failed");
      }
    } else {
      if (window.location.protocol === "file:") {
        throw new Error("FormSubmit requires http(s) origin");
      }

      const response = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          _replyto: email,
          message,
          _subject: `New Portfolio Message from ${name}`,
          _template: "table",
          _captcha: "false",
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || (data.success !== "true" && data.success !== true)) {
        console.warn("FormSubmit response:", data);
        throw new Error(
          data.message || "FormSubmit requires live domain or email activation",
        );
      }
    }

    showToast(t("toast.formSuccess"));
    contactForm.reset();
  } catch (err) {
    console.warn("Direct email send error:", err?.message || err);
    showToast(t("toast.formSendFail"));
  } finally {
    if (submitBtn) submitBtn.disabled = false;
    if (submitLabel) submitLabel.textContent = t("contact.formSubmit");
    if (submitIcon) submitIcon.className = "fa-solid fa-paper-plane";
  }
});

backToTopBtn?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ==========================================================================
   Initialize
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }
  applyTheme(currentTheme, false);
  applyLanguage(currentLang);
  animateCounters();
  initInteractiveMotion();
  handleScroll();
});
