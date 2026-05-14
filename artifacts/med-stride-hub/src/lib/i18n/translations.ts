export type Locale = "en" | "ar";

export const translations = {
  en: {
    locale: "en",
    dir: "ltr",
    siteName: "zIAd's MED",
    tagline: "Premium Medical Learning",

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
      copy: "© 2026 zIAd's MED. All rights reserved.",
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
  },

  ar: {
    locale: "ar",
    dir: "rtl",
    siteName: "zIAd's MED",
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
      copy: "© 2026 zIAd's MED. جميع الحقوق محفوظة.",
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
  },
};

export type Translations = (typeof translations)["en"];
