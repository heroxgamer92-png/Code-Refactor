export const learning = {
  en: {
    studyProfile: {
      eyebrow: "Learning Analytics",
      title: "Study Profile",
      subtitle:
        "Track your sessions, quiz performance, and topic mastery — all in one premium dashboard.",
      loading: "Loading your study profile…",
      errLoad: "Couldn't load your study profile.",
      errConn: "Connection error. Please try again.",

      // Locked / upgrade state
      lockedBadge: "Premium Feature",
      lockedTitle: "Unlock your Study Profile",
      lockedBody:
        "See deep analytics on your learning — sessions completed, files uploaded, quiz accuracy, and your progress over time. Available for Premium members.",
      lockedCta: "View Premium Plans",
      lockedBackToDashboard: "Back to Dashboard",
      lockedFeatures: [
        "Sessions completed & total study time",
        "Quiz performance with accuracy trends",
        "Topic mastery breakdown",
        "30-day progress charts",
      ],

      // Stat cards
      statSessions: "Sessions Completed",
      statSessionsSub: "study sessions",
      statMinutes: "Study Minutes",
      statMinutesSub: "total time studied",
      statFiles: "Files Uploaded",
      statFilesSub: "study materials",
      statQuizzes: "Quizzes Taken",
      statQuizzesSub: "completed quizzes",

      // Quiz performance
      quizPerfTitle: "Quiz Performance",
      avgScore: "Average Score",
      bestScore: "Best Score",
      questionsAnswered: "Questions Answered",
      accuracy: "Overall Accuracy",

      // Mastery
      masteryTitle: "Mastery by Topic",
      masterySub: "Cumulative accuracy across all attempts",
      masteryEmpty:
        "Take a quiz or complete a study session to start tracking topic mastery.",
      masteryQuestions: (n: number) => `${n} questions`,

      // Timeline
      progressTitle: "Progress Over Time",
      progressSub: "Last 30 days",
      progressEmpty:
        "No activity yet — your daily study activity will appear here.",
      metricMinutes: "Study minutes",
      metricQuestions: "Questions answered",

      // Recent quizzes
      recentTitle: "Recent Quizzes",
      recentEmpty: "No quizzes recorded yet.",
      recentScore: (n: number) => `${n}%`,
      recentRatio: (correct: number, total: number) => `${correct}/${total} correct`,
      generalTopic: "General",

      // Empty overall
      emptyTitle: "No study data yet",
      emptyBody:
        "Start a quiz or study session and your analytics will appear here.",
      emptyCta: "Explore Tools",
    },
  },

  ar: {
    studyProfile: {
      eyebrow: "تحليلات التعلّم",
      title: "ملف المذاكرة",
      subtitle:
        "تابع جلساتك وأداءك في الاختبارات وإتقانك للمواضيع — كل ذلك في لوحة تحكم مميّزة.",
      loading: "جارٍ تحميل ملف المذاكرة…",
      errLoad: "تعذّر تحميل ملف المذاكرة.",
      errConn: "خطأ في الاتصال. يرجى المحاولة مجددًا.",

      // Locked / upgrade state
      lockedBadge: "ميزة مميّزة",
      lockedTitle: "افتح ملف المذاكرة الخاص بك",
      lockedBody:
        "شاهد تحليلات عميقة لتعلّمك — الجلسات المكتملة، الملفات المرفوعة، دقة الاختبارات، وتقدّمك عبر الزمن. متاح لأعضاء النسخة المميّزة.",
      lockedCta: "عرض الخطط المميّزة",
      lockedBackToDashboard: "العودة إلى لوحة التحكم",
      lockedFeatures: [
        "الجلسات المكتملة وإجمالي وقت المذاكرة",
        "أداء الاختبارات مع اتجاهات الدقة",
        "تفصيل إتقان المواضيع",
        "رسوم بيانية لتقدّم 30 يومًا",
      ],

      // Stat cards
      statSessions: "الجلسات المكتملة",
      statSessionsSub: "جلسة مذاكرة",
      statMinutes: "دقائق المذاكرة",
      statMinutesSub: "إجمالي وقت المذاكرة",
      statFiles: "الملفات المرفوعة",
      statFilesSub: "مواد دراسية",
      statQuizzes: "الاختبارات المُنجزة",
      statQuizzesSub: "اختبارات مكتملة",

      // Quiz performance
      quizPerfTitle: "أداء الاختبارات",
      avgScore: "متوسط الدرجة",
      bestScore: "أفضل درجة",
      questionsAnswered: "الأسئلة المُجابة",
      accuracy: "الدقة الإجمالية",

      // Mastery
      masteryTitle: "الإتقان حسب الموضوع",
      masterySub: "الدقة التراكمية عبر جميع المحاولات",
      masteryEmpty:
        "ابدأ اختبارًا أو أكمل جلسة مذاكرة لبدء تتبّع إتقان المواضيع.",
      masteryQuestions: (n: number) => `${n} سؤالًا`,

      // Timeline
      progressTitle: "التقدّم عبر الزمن",
      progressSub: "آخر 30 يومًا",
      progressEmpty:
        "لا يوجد نشاط بعد — سيظهر نشاطك اليومي هنا.",
      metricMinutes: "دقائق المذاكرة",
      metricQuestions: "الأسئلة المُجابة",

      // Recent quizzes
      recentTitle: "أحدث الاختبارات",
      recentEmpty: "لا توجد اختبارات مسجّلة بعد.",
      recentScore: (n: number) => `${n}%`,
      recentRatio: (correct: number, total: number) => `${correct}/${total} صحيحة`,
      generalTopic: "عام",

      // Empty overall
      emptyTitle: "لا توجد بيانات مذاكرة بعد",
      emptyBody:
        "ابدأ اختبارًا أو جلسة مذاكرة وستظهر تحليلاتك هنا.",
      emptyCta: "استكشف الأدوات",
    },
  },
};
