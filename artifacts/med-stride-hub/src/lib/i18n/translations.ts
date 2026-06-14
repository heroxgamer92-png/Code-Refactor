import { account } from "./modules/account";
import { access } from "./modules/access";
import { study } from "./modules/study";
import { toolset } from "./modules/toolset";
import { community } from "./modules/community";
import { learning } from "./modules/learning";

export type Locale = "en" | "ar";

export const translations = {
  en: {
    locale: "en",
    dir: "ltr",
    siteName: "Easy A⁺",
    tagline: "AI Study Platform",

    nav: {
      home: "Home",
      hub: "Explore",
      guide: "NotebookLM Guide",
      about: "About",
      contact: "Contact",
      readCta: "Start Reading",
      langLabel: "Language",
    },

    hero: {
      eyebrow: "Premium AI · For Medical Students · 2026",
      title1: "AI Tools for",
      title2: "Medical Students",
      title3: "Crafted with care.",
      subtitle:
        "A calm, premium learning hub designed for medical students. Master modern AI tools, organize your sources, and revise smarter — without the noise.",
      primary: "Explore the Platform",
      secondary: "Read the NotebookLM Guide",
      stat1: "12+",
      stat1l: "Curated guides",
      stat2: "8",
      stat2l: "Min average read",
      stat3: "2026",
      stat3l: "Last updated",
    },

    hub: {
      eyebrow: "The Platform",
      title: "Your Medical Learning Ecosystem",
      subtitle:
        "Hand-picked sections to help you learn deeper, study calmer, and revise faster.",
      cards: {
        notebooklm: {
          title: "NotebookLM Guide",
          desc: "The complete 2026 guide for medical students — organize lectures, summarize, build flashcards & MCQs.",
          tag: "Featured",
        },
        summaries: {
          title: "Medical Summaries",
          desc: "Concise, accurate summaries of high-yield topics across the medical curriculum.",
          tag: "Coming soon",
        },
        ai: {
          title: "AI Tools for Medical Students",
          desc: "A curated library of the best AI tools for studying, research, and clinical reasoning.",
          tag: "Coming soon",
        },
        study: {
          title: "Study Guides",
          desc: "Proven frameworks: Active Recall, Spaced Repetition, Pomodoro & exam strategy.",
          tag: "Coming soon",
        },
        productivity: {
          title: "Productivity Resources",
          desc: "Apps, templates, and workflows to keep you focused through every block.",
          tag: "Coming soon",
        },
        future: {
          title: "More to Come",
          desc: "We're crafting more sections — clinical cases, USMLE prep, research workflows.",
          tag: "Soon",
        },
      },
      explore: "Explore",
      open: "Open guide",
    },

    footer: {
      blurb:
        "A premium learning platform for medical students — combining elegant design with the best of modern AI.",
      sections: "Sections",
      legal: "Legal",
      copy: "© 2026 Easy A⁺. All rights reserved.",
      crafted: "Crafted with care for medical students worldwide.",
    },

    contact: {
      title: "Get in Touch",
      intro:
        "We'd love to hear your questions, feedback, or collaboration ideas. We typically reply within 1–2 days.",
      name: "Full name",
      email: "Email address",
      subject: "Subject",
      message: "Your message",
      send: "Send message",
      sending: "Sending…",
      success: "Your message has been sent ✓ We'll get back to you soon.",
      error: "Something went wrong. Please try again.",
      eName: "Name must be 2–100 characters.",
      eEmail: "Please enter a valid email address.",
      eSubject: "Subject must be 2–200 characters.",
      eMessage: "Message must be 10–5000 characters.",
      privacy: "We respect your privacy — your data is never shared with third parties.",
    },

    about: {
      title: "About",
      lead: "A premium medical learning platform built with care.",
      p1: "zIAd's MED is an editorial platform for medical students. We translate the noise of modern AI into calm, focused, exam-ready learning experiences.",
      p2: "We believe studying medicine shouldn't feel chaotic. With the right tools and the right design, every student can build a system that respects their time and their attention.",
      mission: "Our Mission",
      missionBody:
        "To deliver accurate, beautifully designed guides that help medical students learn deeply and revise faster.",
      values: "Our Values",
      v1: "Scientific accuracy and trusted sources.",
      v2: "Clarity without oversimplification.",
      v3: "Respect for the reader's time and attention.",
      v4: "Continuous updates as tools evolve.",
    },

    privacy: {
      title: "Privacy Policy",
      intro:
        "Your privacy matters. This policy explains what we collect, how we use it, and your choices.",
    },
    terms: {
      title: "Terms of Service",
      intro:
        "By using zIAd's MED you agree to these terms. Please read them carefully.",
    },

    breadcrumb: { home: "Home" },
    related: {
      eyebrow: "Knowledge Library",
      title: "Curated Articles & Resources",
      subtitle:
        "A hand-picked selection of trusted sources in medicine, education, and AI.",
      read: "Read article",
    },
    newsletter: {
      eyebrow: "Newsletter",
      title: "Subscribe to",
      body: "Curated articles and lessons to help you study smarter — once a week, no noise.",
      placeholder: "Your email",
      cta: "Subscribe",
      done: "Thank you ✓",
      privacy: "We respect your privacy — unsubscribe anytime.",
    },
    article: {
      readMin: (n: number) => `${n} min read`,
      updated: "Last updated",
      author: "Dr. Ziad",
      category: "AI for Medicine",
    },
    ad: { label: "Sponsored", labelMid: "Sponsored — mid read" },

    header: {
      home: "Home",
      tools: "Tools",
      premium: "Premium",
      about: "About",
      contact: "Contact",
      signIn: "Sign in",
      getStarted: "Get started free",
      tagline: "AI Study Platform",
      myTools: "My Tools",
      short: {
        dashboard: "Dashboard",
        aiFlow: "AI Flow",
        planner: "Planner",
        twin: "Twin",
        panic: "Panic",
        forum: "Forum",
      },
      menu: {
        dashboard: "Dashboard",
        studyFlow: "AI Study Flow",
        planner: "Smart Planner",
        twin: "Study Twin",
        panic: "Exam Panic Mode",
        flashcards: "Flashcards",
        aiAssistant: "AI Assistant",
        focus: "Focus Mode",
        forum: "Community Forum",
        profile: "My Profile",
      },
    },

    foot: {
      blurb:
        "An AI-powered academic platform helping Medical and Engineering students study smarter, stay organized, and achieve the grades they deserve.",
      platform: "Platform",
      tools: "Tools",
      home: "Home",
      premium: "Premium",
      about: "About",
      contact: "Contact",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      studyFlow: "AI Study Flow",
      planner: "Smart Planner",
      twin: "Study Twin",
      panic: "Exam Panic Mode",
      flashcards: "Flashcards",
      forum: "Community Forum",
      rights: "All rights reserved.",
      builtFor: "Built for Medical & Engineering students worldwide.",
    },

    home: {
      hero: {
        badge: "AI-Powered Academic Excellence",
        title1: "Study Smarter.",
        title2: "Grade Higher.",
        subtitle:
          "Easy A⁺ is the AI-powered study platform built specifically for Medical and Engineering students — giving you the tools to learn efficiently, stay organized, and walk into every exam with confidence.",
        ctaDashboard: "Go to Dashboard",
        ctaStart: "Start for free",
        ctaPremium: "View Premium Plans",
        social: "Free plan available · No credit card required · Join thousands of students",
        cardFlow: "AI Study Flow",
        cardFlowSub: "Personalized learning paths",
        cardPlanner: "Smart Planner",
        cardPlannerSub: "Automated scheduling",
        cardTwin: "Study Twin",
        cardTwinSub: "AI study partner",
        cardPanic: "Exam Panic Mode",
        cardPanicSub: "Last-minute prep",
      },
      stats: {
        tools: "AI-Powered Tools",
        fields: "Student Fields",
        free: "Free to Start",
        availability: "AI Availability",
      },
      features: {
        eyebrow: "The Toolkit",
        title1: "Four tools. Infinite",
        title2: "potential.",
        subtitle:
          "Every tool is purpose-built for the unique challenges Medical and Engineering students face every day.",
        explore: "Explore tool",
        flowTitle: "AI Study Flow",
        flowDesc:
          "An intelligent study companion that adapts to your learning style. Upload your material and let AI create personalized study paths, summaries, and quizzes.",
        flowBadge: "Most Popular",
        plannerTitle: "Smart Study Planner",
        plannerDesc:
          "AI-powered scheduling that balances your curriculum, deadlines, and energy levels. Never miss a revision session or feel overwhelmed before exams.",
        twinTitle: "Study Twin",
        twinDesc:
          "Your AI study partner that debates, quizzes, and reinforces concepts. Practice clinical cases, solve engineering problems, and get instant feedback.",
        panicTitle: "Exam Panic Mode",
        panicDesc:
          "Last-minute exam preparation done right. Drop any topic and get a rapid-fire high-yield summary, key formulas, common pitfalls, and mnemonics.",
        panicBadge: "Fan Favorite",
      },
      why: {
        eyebrow: "Why Easy A⁺",
        title1: "Built differently.",
        title2: "Designed for you.",
        body:
          "Most study tools are built for the average student. Easy A⁺ is built for the ambitious ones — the ones who want to understand deeply, perform consistently, and build a real academic edge.",
        cta: "Create your free account",
        item1Title: "Built for Med & Engineering",
        item1Desc:
          "Tailored for the specific demands of medical and engineering curricula — not generic study apps.",
        item2Title: "AI-First Design",
        item2Desc:
          "Every tool is built around AI from the ground up, not bolted on as an afterthought.",
        item3Title: "Proven Study Methods",
        item3Desc:
          "Backed by spaced repetition, active recall, and evidence-based learning techniques.",
        item4Title: "Private & Secure",
        item4Desc: "Your study data stays yours. No selling your information, no ads, ever.",
      },
      roadmap: {
        eyebrow: "The Roadmap",
        title1: "Our vision for",
        title2: "academic excellence.",
        body: "Easy A⁺ is constantly evolving. Here's where we're heading — and where we already are.",
        nowLive: "Now Live",
        phase2: "Phase 2",
        phase3: "Phase 3",
        labelLive: "Phase 1",
        labelDev: "In Development",
        labelSoon: "Coming Soon",
        live1: "Authentication & Profiles",
        live2: "Flashcard System",
        live3: "AI Chat Assistant",
        live4: "Community Forum",
        live5: "Focus Mode (Pomodoro)",
        dev1: "AI Study Flow",
        dev2: "Smart Study Planner",
        dev3: "Study Twin",
        dev4: "Exam Panic Mode",
        dev5: "Progress Analytics",
        soon1: "Mobile App (iOS & Android)",
        soon2: "Collaborative Study Rooms",
        soon3: "Professor-side Tools",
        soon4: "Exam Simulation Engine",
        soon5: "Certificate Tracks",
      },
      cta: {
        title1: "Ready to upgrade your",
        title2: "academic game?",
        body:
          "Join thousands of medical and engineering students already using Easy A⁺ to study smarter and achieve better results.",
        primaryDashboard: "Open Dashboard",
        primaryGuest: "Create free account",
        secondary: "View Premium →",
      },
    },

    aboutPage: {
      eyebrow: "About",
      title: "About",
      lead:
        "Easy A⁺ is an AI-powered academic platform built specifically for Medical and Engineering students — designed to make deep learning more accessible, efficient, and effective.",
      p2:
        "We believe studying shouldn't feel overwhelming. With the right tools and the right guidance, every student can build a study system that actually works — one that saves time, builds real understanding, and walks you into every exam with confidence.",
      missionTitle: "Our Mission",
      missionBody:
        "To give every Medical and Engineering student access to intelligent study tools that rival what the world's top students use — at a price that makes sense for students.",
      buildingTitle: "What We're Building",
      buildingBody:
        "Easy A⁺ is more than a study app. It's a platform that grows with you — from your first semester to your final exams. We're building AI Study Flow, Smart Study Planner, Study Twin, and Exam Panic Mode to give you a complete academic edge.",
      valuesTitle: "Our Values",
      v1Title: "Scientific accuracy",
      v1Desc:
        "Every piece of content and every AI output is held to the standard of being genuinely useful for a student's academic success.",
      v2Title: "Student-first pricing",
      v2Desc:
        "Premium tools shouldn't cost a fortune. We've priced Easy A⁺ to be accessible to students worldwide.",
      v3Title: "Privacy by design",
      v3Desc: "Your study data is yours. We never sell it, never share it, and you can delete it anytime.",
      v4Title: "Continuous improvement",
      v4Desc: "Easy A⁺ evolves alongside the tools, techniques, and curricula our students use.",
      footerLine: "Easy A⁺ — Built for students who want more than average results.",
    },

    ...account.en,
    ...access.en,
    ...study.en,
    ...toolset.en,
    ...community.en,
    ...learning.en,
  },

  ar: {
    locale: "ar",
    dir: "rtl",
    siteName: "Easy A⁺",
    tagline: "تعليم طبي فاخر",

    nav: {
      home: "الرئيسية",
      hub: "استكشف",
      guide: "دليل NotebookLM",
      about: "عن المنصة",
      contact: "تواصل",
      readCta: "ابدأ القراءة",
      langLabel: "اللغة",
    },

    hero: {
      eyebrow: "ذكاء اصطناعي فاخر · لطلاب الطب · 2026",
      title1: "أدوات الذكاء الاصطناعي",
      title2: "لطلاب الطب",
      title3: "بصياغة احترافية.",
      subtitle:
        "منصة هادئة وفاخرة لطلاب الطب. أتقن أدوات الذكاء الاصطناعي الحديثة، ونظّم مصادرك، وراجع بذكاء أكبر — بدون تشتيت.",
      primary: "استكشف المنصة",
      secondary: "اقرأ دليل NotebookLM",
      stat1: "+12",
      stat1l: "دليل مختار",
      stat2: "8",
      stat2l: "دقائق قراءة",
      stat3: "2026",
      stat3l: "آخر تحديث",
    },

    hub: {
      eyebrow: "المنصة",
      title: "نظامك التعليمي الطبي المتكامل",
      subtitle:
        "أقسام مختارة بعناية لمساعدتك على الفهم العميق، الدراسة الهادئة، والمراجعة السريعة.",
      cards: {
        notebooklm: {
          title: "دليل NotebookLM",
          desc: "الدليل الشامل لعام 2026 لطلاب الطب — تنظيم المحاضرات، التلخيص، Flashcards واختبارات MCQ.",
          tag: "مميّز",
        },
        summaries: {
          title: "ملخصات طبية",
          desc: "ملخصات دقيقة ومركّزة لأهم المواضيع عبر المنهج الطبي.",
          tag: "قريبًا",
        },
        ai: {
          title: "أدوات AI لطلاب الطب",
          desc: "مكتبة منتقاة لأفضل أدوات الذكاء الاصطناعي للدراسة والبحث والاستدلال السريري.",
          tag: "قريبًا",
        },
        study: {
          title: "أدلة المذاكرة",
          desc: "أساليب مثبتة: Active Recall، Spaced Repetition، Pomodoro، واستراتيجيات الامتحانات.",
          tag: "قريبًا",
        },
        productivity: {
          title: "موارد الإنتاجية",
          desc: "تطبيقات وقوالب وسير عمل تساعدك على التركيز خلال كل بلوك دراسي.",
          tag: "قريبًا",
        },
        future: {
          title: "المزيد قادم",
          desc: "نعمل على أقسام جديدة — حالات سريرية، تحضير USMLE، وسير عمل بحثي.",
          tag: "قريبًا",
        },
      },
      explore: "استكشف",
      open: "افتح الدليل",
    },

    footer: {
      blurb:
        "منصة تعليم طبي فاخرة — تجمع التصميم الأنيق مع أفضل ما في الذكاء الاصطناعي الحديث.",
      sections: "الأقسام",
      legal: "قانوني",
      copy: "© 2026 Easy A⁺. جميع الحقوق محفوظة.",
      crafted: "صُمّم بعناية لطلاب الطب حول العالم.",
    },

    contact: {
      title: "تواصل معنا",
      intro:
        "سعداء بسماع أسئلتك أو اقتراحاتك. عادةً ما نرد خلال يوم إلى يومين.",
      name: "الاسم الكامل",
      email: "البريد الإلكتروني",
      subject: "الموضوع",
      message: "رسالتك",
      send: "إرسال الرسالة",
      sending: "جارٍ الإرسال…",
      success: "تم إرسال رسالتك بنجاح ✓ سنرد عليك قريبًا.",
      error: "حدث خطأ ما. يرجى المحاولة مجددًا.",
      eName: "الاسم يجب أن يكون بين 2 و 100 حرف.",
      eEmail: "البريد الإلكتروني غير صحيح.",
      eSubject: "الموضوع يجب أن يكون بين 2 و 200 حرف.",
      eMessage: "الرسالة يجب أن تكون بين 10 و 5000 حرف.",
      privacy: "نحترم خصوصيتك — لن يتم مشاركة بياناتك مع أي طرف ثالث.",
    },

    about: {
      title: "عن المنصة",
      lead: "منصة تعليم طبي فاخرة مصممة بعناية.",
      p1: "zIAd's MED منصة تحريرية لطلاب الطب. نحوّل ضوضاء الذكاء الاصطناعي الحديث إلى تجارب تعلّم هادئة ومركّزة وجاهزة للامتحانات.",
      p2: "نؤمن أن دراسة الطب لا يجب أن تكون فوضوية. مع الأدوات والتصميم المناسبين، يستطيع كل طالب بناء نظام يحترم وقته وتركيزه.",
      mission: "رسالتنا",
      missionBody:
        "تقديم أدلة دقيقة ومصممة بأناقة تساعد طلاب الطب على الفهم العميق والمراجعة الأسرع.",
      values: "قيمنا",
      v1: "الدقة العلمية وموثوقية المصادر.",
      v2: "وضوح بدون تبسيط مخل.",
      v3: "احترام وقت القارئ وتركيزه.",
      v4: "تحديث مستمر مع تطوّر الأدوات.",
    },

    privacy: {
      title: "سياسة الخصوصية",
      intro:
        "خصوصيتك تهمنا. توضح هذه السياسة ما نجمعه وكيف نستخدمه وخياراتك المتاحة.",
    },
    terms: {
      title: "شروط الاستخدام",
      intro: "باستخدامك لـ zIAd's MED فإنك توافق على هذه الشروط. يرجى قراءتها بعناية.",
    },

    breadcrumb: { home: "الرئيسية" },
    related: {
      eyebrow: "مكتبة المعرفة",
      title: "مقالات ومصادر مختارة",
      subtitle: "مجموعة منتقاة من مصادر عالمية موثوقة في الطب والتعليم والذكاء الاصطناعي.",
      read: "اقرأ المقال",
    },
    newsletter: {
      eyebrow: "النشرة البريدية",
      title: "اشترك في",
      body: "مقالات ودروس مختارة بعناية لمساعدتك على الدراسة الذكية — مرة واحدة أسبوعيًا، بدون إزعاج.",
      placeholder: "بريدك الإلكتروني",
      cta: "اشترك الآن",
      done: "شكرًا لك ✓",
      privacy: "نحترم خصوصيتك — يمكنك إلغاء الاشتراك في أي وقت.",
    },
    article: {
      readMin: (n: number) => `${n} دقائق قراءة`,
      updated: "آخر تحديث",
      author: "د. زياد",
      category: "ذكاء اصطناعي للطب",
    },
    ad: { label: "إعلان", labelMid: "إعلان — منتصف القراءة" },

    header: {
      home: "الرئيسية",
      tools: "الأدوات",
      premium: "المميز",
      about: "عن المنصة",
      contact: "تواصل",
      signIn: "تسجيل الدخول",
      getStarted: "ابدأ مجانًا",
      tagline: "منصة مذاكرة بالذكاء الاصطناعي",
      myTools: "أدواتي",
      short: {
        dashboard: "لوحة التحكم",
        aiFlow: "التدفّق",
        planner: "المخطّط",
        twin: "التوأم",
        panic: "الطوارئ",
        forum: "المنتدى",
      },
      menu: {
        dashboard: "لوحة التحكم",
        studyFlow: "تدفّق المذاكرة الذكي",
        planner: "المخطّط الذكي",
        twin: "التوأم الدراسي",
        panic: "وضع الطوارئ للامتحان",
        flashcards: "البطاقات التعليمية",
        aiAssistant: "المساعد الذكي",
        focus: "وضع التركيز",
        forum: "منتدى المجتمع",
        profile: "ملفي الشخصي",
      },
    },

    foot: {
      blurb:
        "منصة أكاديمية مدعومة بالذكاء الاصطناعي تساعد طلاب الطب والهندسة على المذاكرة بذكاء، والبقاء منظمين، وتحقيق الدرجات التي يستحقونها.",
      platform: "المنصة",
      tools: "الأدوات",
      home: "الرئيسية",
      premium: "المميز",
      about: "عن المنصة",
      contact: "تواصل",
      privacy: "سياسة الخصوصية",
      terms: "شروط الاستخدام",
      studyFlow: "تدفّق المذاكرة الذكي",
      planner: "المخطّط الذكي",
      twin: "التوأم الدراسي",
      panic: "وضع الطوارئ للامتحان",
      flashcards: "البطاقات التعليمية",
      forum: "منتدى المجتمع",
      rights: "جميع الحقوق محفوظة.",
      builtFor: "مبني لطلاب الطب والهندسة حول العالم.",
    },

    home: {
      hero: {
        badge: "تميّز أكاديمي مدعوم بالذكاء الاصطناعي",
        title1: "ذاكر بذكاء.",
        title2: "حقّق درجات أعلى.",
        subtitle:
          "Easy A⁺ هي منصة المذاكرة المدعومة بالذكاء الاصطناعي والمصمّمة خصيصًا لطلاب الطب والهندسة — تمنحك الأدوات للتعلّم بكفاءة، والبقاء منظمًا، ودخول كل امتحان بثقة.",
        ctaDashboard: "اذهب إلى لوحة التحكم",
        ctaStart: "ابدأ مجانًا",
        ctaPremium: "اطّلع على الخطط المميزة",
        social: "خطة مجانية متاحة · بدون بطاقة ائتمان · انضم إلى آلاف الطلاب",
        cardFlow: "تدفّق المذاكرة الذكي",
        cardFlowSub: "مسارات تعلّم مخصصة",
        cardPlanner: "المخطّط الذكي",
        cardPlannerSub: "جدولة تلقائية",
        cardTwin: "التوأم الدراسي",
        cardTwinSub: "شريك مذاكرة بالذكاء الاصطناعي",
        cardPanic: "وضع الطوارئ للامتحان",
        cardPanicSub: "تحضير اللحظات الأخيرة",
      },
      stats: {
        tools: "أدوات بالذكاء الاصطناعي",
        fields: "تخصصات الطلاب",
        free: "مجاني للبدء",
        availability: "توفّر الذكاء الاصطناعي",
      },
      features: {
        eyebrow: "الأدوات",
        title1: "أربع أدوات. إمكانات",
        title2: "لا محدودة.",
        subtitle:
          "كل أداة مصمّمة خصيصًا للتحديات الفريدة التي يواجهها طلاب الطب والهندسة يوميًا.",
        explore: "استكشف الأداة",
        flowTitle: "تدفّق المذاكرة الذكي",
        flowDesc:
          "رفيق مذاكرة ذكي يتكيّف مع أسلوب تعلّمك. ارفع موادك ودع الذكاء الاصطناعي ينشئ مسارات مذاكرة وملخصات واختبارات مخصصة.",
        flowBadge: "الأكثر شيوعًا",
        plannerTitle: "المخطّط الدراسي الذكي",
        plannerDesc:
          "جدولة مدعومة بالذكاء الاصطناعي توازن بين منهجك ومواعيدك النهائية ومستوى طاقتك. لا تفوّت جلسة مراجعة ولا تشعر بالإرهاق قبل الامتحانات.",
        twinTitle: "التوأم الدراسي",
        twinDesc:
          "شريك مذاكرتك بالذكاء الاصطناعي الذي يناقش ويختبر ويرسّخ المفاهيم. تدرّب على الحالات السريرية، وحلّ مسائل الهندسة، واحصل على ملاحظات فورية.",
        panicTitle: "وضع الطوارئ للامتحان",
        panicDesc:
          "تحضير اللحظات الأخيرة للامتحان بالطريقة الصحيحة. أدخل أي موضوع واحصل على ملخص سريع عالي القيمة، وأهم المعادلات، والأخطاء الشائعة، ووسائل التذكّر.",
        panicBadge: "المفضّل لدى الطلاب",
      },
      why: {
        eyebrow: "لماذا Easy A⁺",
        title1: "مبني بشكل مختلف.",
        title2: "مصمّم لأجلك.",
        body:
          "معظم أدوات المذاكرة مصممة للطالب العادي. أما Easy A⁺ فمبني للطموحين — لمن يريدون الفهم العميق والأداء الثابت وبناء تفوّق أكاديمي حقيقي.",
        cta: "أنشئ حسابك المجاني",
        item1Title: "مصمّم لطب وهندسة",
        item1Desc:
          "مصمّم خصيصًا لمتطلبات مناهج الطب والهندسة — وليس تطبيق مذاكرة عام.",
        item2Title: "تصميم يعتمد الذكاء الاصطناعي أولًا",
        item2Desc: "كل أداة مبنية حول الذكاء الاصطناعي من الأساس، وليست مضافة لاحقًا.",
        item3Title: "أساليب مذاكرة مثبتة",
        item3Desc: "مدعومة بالتكرار المتباعد والاستذكار النشط وتقنيات التعلّم المبنية على الأدلة.",
        item4Title: "خصوصية وأمان",
        item4Desc: "بيانات مذاكرتك تبقى ملكك. لا نبيع معلوماتك، ولا إعلانات، أبدًا.",
      },
      roadmap: {
        eyebrow: "خارطة الطريق",
        title1: "رؤيتنا نحو",
        title2: "التميّز الأكاديمي.",
        body: "Easy A⁺ في تطوّر مستمر. إليك إلى أين نتجه — وأين وصلنا بالفعل.",
        nowLive: "متاح الآن",
        phase2: "المرحلة 2",
        phase3: "المرحلة 3",
        labelLive: "المرحلة 1",
        labelDev: "قيد التطوير",
        labelSoon: "قريبًا",
        live1: "المصادقة والملفات الشخصية",
        live2: "نظام البطاقات التعليمية",
        live3: "مساعد المحادثة بالذكاء الاصطناعي",
        live4: "منتدى المجتمع",
        live5: "وضع التركيز (بومودورو)",
        dev1: "تدفّق المذاكرة الذكي",
        dev2: "المخطّط الدراسي الذكي",
        dev3: "التوأم الدراسي",
        dev4: "وضع الطوارئ للامتحان",
        dev5: "تحليلات التقدّم",
        soon1: "تطبيق الجوال (iOS و Android)",
        soon2: "غرف مذاكرة تعاونية",
        soon3: "أدوات للأساتذة",
        soon4: "محرّك محاكاة الامتحانات",
        soon5: "مسارات الشهادات",
      },
      cta: {
        title1: "جاهز للارتقاء بمستواك",
        title2: "الأكاديمي؟",
        body:
          "انضم إلى آلاف طلاب الطب والهندسة الذين يستخدمون Easy A⁺ بالفعل للمذاكرة بذكاء وتحقيق نتائج أفضل.",
        primaryDashboard: "افتح لوحة التحكم",
        primaryGuest: "أنشئ حسابًا مجانيًا",
        secondary: "اطّلع على المميز →",
      },
    },

    aboutPage: {
      eyebrow: "عن المنصة",
      title: "عن",
      lead:
        "Easy A⁺ هي منصة أكاديمية مدعومة بالذكاء الاصطناعي ومصمّمة خصيصًا لطلاب الطب والهندسة — لجعل التعلّم العميق أكثر سهولة وكفاءة وفعالية.",
      p2:
        "نؤمن أن المذاكرة لا يجب أن تكون مرهقة. مع الأدوات والإرشاد المناسبين، يستطيع كل طالب بناء نظام مذاكرة فعّال — يوفّر الوقت، ويبني فهمًا حقيقيًا، ويدخلك كل امتحان بثقة.",
      missionTitle: "رسالتنا",
      missionBody:
        "أن نمنح كل طالب طب وهندسة إمكانية الوصول إلى أدوات مذاكرة ذكية تضاهي ما يستخدمه أفضل الطلاب في العالم — بسعر مناسب للطلاب.",
      buildingTitle: "ما الذي نبنيه",
      buildingBody:
        "Easy A⁺ أكثر من مجرد تطبيق مذاكرة. إنها منصة تنمو معك — من فصلك الأول إلى امتحاناتك النهائية. نبني تدفّق المذاكرة الذكي، والمخطّط الدراسي الذكي، والتوأم الدراسي، ووضع الطوارئ للامتحان لنمنحك تفوّقًا أكاديميًا متكاملًا.",
      valuesTitle: "قيمنا",
      v1Title: "الدقة العلمية",
      v1Desc:
        "كل محتوى وكل مخرَج من الذكاء الاصطناعي يخضع لمعيار أن يكون مفيدًا حقًا لنجاح الطالب الأكاديمي.",
      v2Title: "تسعير يراعي الطالب",
      v2Desc:
        "الأدوات المميزة لا يجب أن تكلّف الكثير. سعّرنا Easy A⁺ ليكون في متناول الطلاب حول العالم.",
      v3Title: "خصوصية بالتصميم",
      v3Desc: "بيانات مذاكرتك ملكك. لا نبيعها ولا نشاركها، ويمكنك حذفها في أي وقت.",
      v4Title: "تحسين مستمر",
      v4Desc: "Easy A⁺ يتطوّر جنبًا إلى جنب مع الأدوات والتقنيات والمناهج التي يستخدمها طلابنا.",
      footerLine: "Easy A⁺ — مبني للطلاب الذين يريدون أكثر من النتائج العادية.",
    },

    ...account.ar,
    ...access.ar,
    ...study.ar,
    ...toolset.ar,
    ...community.ar,
    ...learning.ar,
  },
};

export type Translations = (typeof translations)["en"];
