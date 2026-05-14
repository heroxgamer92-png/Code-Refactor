export interface ArticleEntry {
  slug: string;
  path: string;
  category: { en: string; ar: string };
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  readMin: number;
  tags: string[];
  keywords: string[];
  available: boolean;
}

export const ARTICLE_INDEX: ArticleEntry[] = [
  {
    slug: "notebooklm-guide",
    path: "/notebooklm-guide",
    category: { en: "AI for Medicine", ar: "ذكاء اصطناعي للطب" },
    title: {
      en: "The Complete NotebookLM Guide for Medical Students 2026",
      ar: "الدليل الشامل لاستخدام NotebookLM لطلاب الطب 2026",
    },
    description: {
      en: "Master NotebookLM: organize lectures, generate flashcards, create MCQ quizzes, and convert any source into a podcast — step by step.",
      ar: "أتقن NotebookLM: نظّم المحاضرات، أنشئ Flashcards، اختبارات MCQ، وبودكاست — خطوة بخطوة.",
    },
    readMin: 12,
    tags: ["notebooklm", "google", "ai", "flashcards", "mcq", "podcast", "mind map", "summary"],
    keywords: [
      "notebooklm", "notebook lm", "google ai", "medical ai", "study tool",
      "flashcards", "mcq", "quiz", "podcast", "mind map", "summary", "lecture",
      "pdf", "anatomy", "pharmacology", "pathology", "revision",
      "ذكاء اصطناعي", "طالب طب", "ملخص", "بودكاست", "مذاكرة", "اختبار",
    ],
    available: true,
  },
  {
    slug: "medical-summaries",
    path: "/medical-summaries",
    category: { en: "Summaries", ar: "ملخصات" },
    title: {
      en: "High-Yield Medical Summaries",
      ar: "ملخصات طبية مركّزة",
    },
    description: {
      en: "Concise, accurate summaries of the highest-yield topics across the entire medical curriculum.",
      ar: "ملخصات دقيقة ومركّزة لأهم المواضيع الطبية عبر المنهج الكامل.",
    },
    readMin: 8,
    tags: ["summaries", "high yield", "anatomy", "physiology", "pharmacology", "pathology"],
    keywords: [
      "summary", "summaries", "high yield", "anatomy", "physiology",
      "pharmacology", "pathology", "microbiology", "clinical", "notes",
      "ملخص", "ملخصات", "تشريح", "فسيولوجيا", "دوائية",
    ],
    available: false,
  },
  {
    slug: "ai-tools-medicine",
    path: "/ai-tools-medicine",
    category: { en: "AI Tools", ar: "أدوات AI" },
    title: {
      en: "Best AI Tools for Medical Students in 2026",
      ar: "أفضل أدوات AI لطلاب الطب في 2026",
    },
    description: {
      en: "A curated library of the top AI tools for medical research, clinical reasoning, and study optimization.",
      ar: "مكتبة منتقاة بأفضل أدوات AI للبحث الطبي والاستدلال السريري وتحسين الدراسة.",
    },
    readMin: 10,
    tags: ["ai tools", "chatgpt", "gemini", "perplexity", "clinical", "research"],
    keywords: [
      "ai tools", "chatgpt", "gemini", "perplexity", "claude", "copilot",
      "medical research", "clinical reasoning", "usmle", "step 1", "step 2",
      "أدوات ذكاء اصطناعي", "بحث طبي", "دراسة",
    ],
    available: false,
  },
  {
    slug: "study-techniques",
    path: "/study-techniques",
    category: { en: "Study Guides", ar: "أدلة المذاكرة" },
    title: {
      en: "Evidence-Based Study Techniques for Medical Students",
      ar: "تقنيات المذاكرة المبنية على الأدلة لطلاب الطب",
    },
    description: {
      en: "Active Recall, Spaced Repetition, Pomodoro, and the Feynman Technique — applied to medical school.",
      ar: "Active Recall، Spaced Repetition، بومودورو وتقنية فاينمان — مطبّقة على دراسة الطب.",
    },
    readMin: 9,
    tags: ["active recall", "spaced repetition", "anki", "pomodoro", "feynman", "study"],
    keywords: [
      "active recall", "spaced repetition", "anki", "pomodoro", "feynman",
      "study technique", "memorization", "retention", "exam", "usmle",
      "استرجاع نشط", "تكرار متباعد", "مذاكرة", "حفظ", "امتحان",
    ],
    available: false,
  },
];

/** Simple search: returns scored results */
export function searchArticles(query: string, locale: "en" | "ar"): ArticleEntry[] {
  if (!query.trim()) return [];
  const q = query.toLowerCase().trim();

  return ARTICLE_INDEX
    .map((a) => {
      const title = (locale === "ar" ? a.title.ar : a.title.en).toLowerCase();
      const desc = (locale === "ar" ? a.description.ar : a.description.en).toLowerCase();
      const tags = a.tags.join(" ").toLowerCase();
      const keys = a.keywords.join(" ").toLowerCase();
      const cat = (locale === "ar" ? a.category.ar : a.category.en).toLowerCase();

      let score = 0;
      if (title.includes(q)) score += 10;
      if (cat.includes(q)) score += 6;
      if (tags.includes(q)) score += 5;
      if (desc.includes(q)) score += 4;
      if (keys.includes(q)) score += 3;

      // Partial word matching
      const words = q.split(/\s+/);
      for (const w of words) {
        if (w.length < 2) continue;
        if (title.includes(w)) score += 3;
        if (keys.includes(w)) score += 1;
      }

      return { entry: a, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.entry);
}
