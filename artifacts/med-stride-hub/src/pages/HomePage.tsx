import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Hero } from "@/components/Hero";
import { ReadingProgress } from "@/components/ReadingProgress";
import { TableOfContents } from "@/components/TableOfContents";
import { AdSlot } from "@/components/AdSlot";
import { RelatedArticles } from "@/components/RelatedArticles";
import { Newsletter } from "@/components/Newsletter";
import { BackToTop } from "@/components/BackToTop";
import { ShareButtons } from "@/components/ShareButtons";
import { ArticleMeta } from "@/components/ArticleMeta";
import { AuthorCard } from "@/components/AuthorCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import {
  SectionTitle, TipBox, NumberedList, FeatureList, PullQuote, FeatureCard,
} from "@/components/ContentBlocks";
import { ECGLine } from "@/components/MedicalDecor";
import { GoldBackdrop } from "@/components/GoldBackdrop";
import { NavigationCards } from "@/components/NavigationCards";
import { AboutSection } from "@/components/AboutSection";
import { CreatorSection } from "@/components/CreatorSection";
import { useI18n } from "@/lib/i18n/I18nProvider";

import studyImg from "@/assets/study.jpg";
import interfaceImg from "@/assets/interface.jpg";
import flashcardsImg from "@/assets/flashcards.jpg";
import podcastImg from "@/assets/podcast.jpg";
import mindmapImg from "@/assets/mindmap.jpg";
import presentationImg from "@/assets/presentation.jpg";
import summarizeImg from "@/assets/summarize.jpg";

const sectionsAr = [
  { id: "intro", title: "المقدمة" },
  { id: "what-is", title: "ما هو NotebookLM؟" },
  { id: "why-medical", title: "لماذا هو مثالي لطلاب الطب؟" },
  { id: "getting-started", title: "كيف تبدأ؟" },
  { id: "interface", title: "فهم واجهة الأداة" },
  { id: "upload", title: "رفع المحاضرات والملفات" },
  { id: "features", title: "أهم المميزات لطالب الطب" },
  { id: "different", title: "ما الذي يميّزه عن غيره؟" },
  { id: "conclusion", title: "الخلاصة" },
];

const sectionsEn = [
  { id: "intro", title: "Introduction" },
  { id: "what-is", title: "What is NotebookLM?" },
  { id: "why-medical", title: "Why it's ideal for med students" },
  { id: "getting-started", title: "Getting started" },
  { id: "interface", title: "Understanding the interface" },
  { id: "upload", title: "Uploading lecture files" },
  { id: "features", title: "Key features for med students" },
  { id: "different", title: "What makes it different?" },
  { id: "conclusion", title: "Conclusion" },
];

export function HomePage() {
  const { locale } = useI18n();
  const isAr = locale === "ar";
  const sections = isAr ? sectionsAr : sectionsEn;
  const ARTICLE_TITLE = isAr
    ? "الدليل الشامل لاستخدام NotebookLM لطلاب الطب في 2026"
    : "The Complete Guide to NotebookLM for Medical Students 2026";

  return (
    <div className="min-h-screen bg-background">
      <GoldBackdrop />
      <ReadingProgress />
      <SiteHeader />

      <main>
        {/* ── Hero ── */}
        <Hero />

        {/* ── Navigation Cards (Forum hub) ── */}
        <NavigationCards />

        {/* ── About the Platform ── */}
        <AboutSection />

        {/* ── Creator / Owner intro ── */}
        <CreatorSection />

        {/* ── Ad slot ── */}
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <AdSlot label={isAr ? "إعلان" : "Sponsored"} variant="compact" />
        </div>

        {/* ── NotebookLM Article ── */}
        <article id="article" className="relative scroll-mt-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
            <div className="mb-10">
              <Breadcrumb
                items={[
                  { label: isAr ? "الرئيسية" : "Home", to: "/" },
                  { label: isAr ? "ذكاء اصطناعي للطب" : "AI for Medicine" },
                  { label: isAr ? "NotebookLM لطلاب الطب" : "NotebookLM for Med Students" },
                ]}
              />
            </div>

            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
              {/* Sticky TOC */}
              <aside className="hidden lg:block lg:col-span-3">
                <div className="sticky top-24">
                  <TableOfContents sections={sections} />
                  <div className="mt-10 pt-6 border-t border-border/60">
                    <ShareButtons title={ARTICLE_TITLE} />
                  </div>
                </div>
              </aside>

              {/* Article body */}
              <div className="lg:col-span-9 article-prose max-w-3xl">
                <ArticleMeta />

                {/* Section 01 */}
                <section id="intro" className="scroll-mt-24">
                  {isAr ? (
                    <>
                      <SectionTitle index="01" kicker="Introduction" title="عندما تتحوّل المعلومات إلى فوضى" />
                      <p>
                        كل طالب طب يعرف هذا الشعور جيدًا… تفتح محاضرة PDF، ثم تبحث عن شرح على يوتيوب،
                        وبعدها تحفظ مقالًا طبيًا، ثم تكتب ملاحظات سريعة على الهاتف، وفجأة تجد نفسك
                        محاصرًا بعشرات الملفات والمصادر بدون طريقة واضحة لتنظيمها أو مراجعتها بسهولة.
                      </p>
                      <p>
                        ومع ضغط الكلية وكثرة المعلومات، تصبح المشكلة الحقيقية ليست في الحصول على
                        المعلومات… بل في فهمها وتنظيمها واسترجاعها وقت الحاجة.
                      </p>
                      <PullQuote>
                        وهنا يأتي دور NotebookLM — مساحة دراسة ذكية تُحوّل ملفاتك الطبية إلى نظام مذاكرة متكامل.
                      </PullQuote>
                      <p>
                        NotebookLM من Google ليس مجرد أداة ذكاء اصطناعي عادية، بل هو مساعد دراسة
                        يعمل مباشرة على المصادر التي ترفعها أنت.
                      </p>
                      <FeatureList items={["محاضرات الكلية PDF","الكتب الطبية","الأبحاث والدراسات","فيديوهات يوتيوب التعليمية","الملاحظات الشخصية","ملفات Google Drive","التسجيلات الصوتية"]} />
                    </>
                  ) : (
                    <>
                      <SectionTitle index="01" kicker="Introduction" title="When information becomes chaos" />
                      <p>
                        Every medical student knows this feeling… you open a PDF lecture, then search for a YouTube explanation,
                        then save a research article, then jot quick notes on your phone — and suddenly you're drowning in
                        dozens of files with no clear way to organize or review them.
                      </p>
                      <p>
                        With academic pressure and information overload, the real challenge isn't finding information —
                        it's understanding, organizing, and retrieving it when you need it.
                      </p>
                      <PullQuote>
                        That's where NotebookLM comes in — an intelligent study space that transforms your medical files into a complete revision system.
                      </PullQuote>
                      <p>NotebookLM from Google isn't just another AI tool. It's a study assistant that works directly on the sources you upload:</p>
                      <FeatureList items={["Lecture PDFs","Medical textbooks","Research papers & studies","Educational YouTube videos","Personal notes","Google Drive files","Audio recordings"]} />
                    </>
                  )}
                </section>

                <AdSlot label={isAr ? "إعلان — منتصف القراءة" : "Sponsored — mid article"} />

                {/* Section 02 */}
                <section id="what-is" className="scroll-mt-24">
                  {isAr ? (
                    <>
                      <SectionTitle index="02" kicker="Definition" title="ما هو NotebookLM؟" />
                      <figure className="rounded-2xl overflow-hidden mb-8 card-shadow">
                        <img src={interfaceImg} alt="واجهة NotebookLM" loading="lazy" decoding="async" className="w-full h-auto" />
                      </figure>
                      <p>NotebookLM هو مساعد دراسة وبحث مدعوم بالذكاء الاصطناعي من Google. الفكرة بسيطة: ترفع مصادر دراستك، ثم يحلّلها الذكاء الاصطناعي ويساعدك على التعامل معها.</p>
                      <p>وهذا هو الفرق الحقيقي: معظم الأدوات تعطيك إجابات عامة من الإنترنت، أما NotebookLM فيعتمد على ملفاتك أنت.</p>
                      <TipBox title="مثال عملي" variant="tip">
                        ارفع محاضرة Anatomy + فصل من كتاب Physiology + فيديو يوتيوب، ثم اطلب: "لخّص المحاضرة، أنشئ أسئلة MCQ، وقارن بين مرضين" — وستحصل على إجابات مبنية على مصادرك.
                      </TipBox>
                    </>
                  ) : (
                    <>
                      <SectionTitle index="02" kicker="Definition" title="What is NotebookLM?" />
                      <figure className="rounded-2xl overflow-hidden mb-8 card-shadow">
                        <img src={interfaceImg} alt="NotebookLM interface" loading="lazy" decoding="async" className="w-full h-auto" />
                      </figure>
                      <p>NotebookLM is an AI-powered study and research assistant from Google. The idea is simple: upload your study sources, and the AI analyzes them and helps you work with them in powerful ways.</p>
                      <p>That's the real difference: most AI tools give you generic answers from the internet — NotebookLM works exclusively with your files.</p>
                      <TipBox title="Practical Example" variant="tip">
                        Upload an Anatomy lecture + a Physiology textbook chapter + a YouTube video, then ask: "Summarize the lecture, generate MCQ questions, and compare two diseases" — you'll get answers built entirely from your sources.
                      </TipBox>
                    </>
                  )}
                </section>

                {/* Section 03 */}
                <section id="why-medical" className="scroll-mt-24">
                  {isAr ? (
                    <>
                      <SectionTitle index="03" kicker="Why" title="لماذا هو مثالي لطلاب الطب؟" />
                      <figure className="rounded-2xl overflow-hidden mb-8 card-shadow">
                        <img src={studyImg} alt="طالبة طب" loading="lazy" decoding="async" className="w-full h-auto" />
                      </figure>
                      <p>دراسة الطب ليست مجرد حفظ معلومات. المشكلة الحقيقية دائمًا تكون في كثرة المصادر، تشعّب المواضيع، صعوبة التنظيم، وضغط الوقت قبل الامتحانات.</p>
                      <FeatureList items={["كثرة المصادر","تشعّب المواضيع","صعوبة التنظيم","ضغط الوقت قبل الامتحانات"]} />
                      <p>NotebookLM يحل هذه المشكلة بجمع كل شيء داخل مساحة واحدة ذكية.</p>
                    </>
                  ) : (
                    <>
                      <SectionTitle index="03" kicker="Why" title="Why it's ideal for medical students" />
                      <figure className="rounded-2xl overflow-hidden mb-8 card-shadow">
                        <img src={studyImg} alt="Medical student studying" loading="lazy" decoding="async" className="w-full h-auto" />
                      </figure>
                      <p>Medical school isn't just about memorizing facts. The real challenges are always:</p>
                      <FeatureList items={["Too many sources","Interconnected, overlapping topics","Difficult to organize everything","Time pressure before exams"]} />
                      <p>NotebookLM solves this by bringing everything into one intelligent space — so instead of wasting time between files, you focus on actual understanding and revision.</p>
                    </>
                  )}
                </section>

                <AdSlot label={isAr ? "إعلان داخلي" : "Sponsored"} />

                {/* Section 04 */}
                <section id="getting-started" className="scroll-mt-24">
                  {isAr ? (
                    <>
                      <SectionTitle index="04" kicker="Setup" title="كيف تبدأ باستخدام NotebookLM؟" />
                      <p>عند فتح NotebookLM لأول مرة، ستلاحظ أن الأداة تعتمد على نظام الدفاتر <strong>Notebooks</strong>. كل دفتر يمثّل مادة دراسية أو بلوكًا أو مشروع بحث.</p>
                      <NumberedList items={["افتح NotebookLM من حسابك في Google","اضغط على زر Create New لإنشاء دفتر جديد","اختر اسمًا واضحًا للدفتر مثل: Anatomy أو Pharmacology","ابدأ برفع مصادرك الأولى — محاضرة واحدة تكفي للبداية"]} />
                      <TipBox title="نصيحة احترافية" variant="hack">
                        قسّم دفاترك حسب المواد الدراسية، لا حسب الأسابيع. هذا يجعل المراجعة قبل الامتحانات أسرع بكثير.
                      </TipBox>
                    </>
                  ) : (
                    <>
                      <SectionTitle index="04" kicker="Setup" title="How to get started with NotebookLM" />
                      <p>When you first open NotebookLM, you'll notice it's organized around <strong>Notebooks</strong>. Each notebook can represent a subject, a clinical block, or a research project.</p>
                      <NumberedList items={["Open NotebookLM from your Google account","Click Create New to start a fresh notebook","Choose a clear name — like 'Anatomy' or 'Pharmacology'","Start uploading your first sources — even one lecture is enough"]} />
                      <TipBox title="Pro Tip" variant="hack">
                        Organize notebooks by subject, not by week. This makes pre-exam revision much faster since all sources for a topic are in one place.
                      </TipBox>
                    </>
                  )}
                </section>

                {/* Section 05 */}
                <section id="interface" className="scroll-mt-24">
                  {isAr ? (
                    <>
                      <SectionTitle index="05" kicker="Interface" title="فهم واجهة NotebookLM" />
                      <p>واجهة NotebookLM مقسمة إلى ثلاثة أقسام رئيسية:</p>
                      <div className="grid md:grid-cols-3 gap-5 my-8">
                        {[
                          { n: "01", t: "Sources — المصادر", d: "ترفع هنا كل ملفاتك: PDF، كتب، روابط، فيديوهات يوتيوب، ملفات صوتية وملاحظات." },
                          { n: "02", t: "Chat — المحادثة", d: "تتحدّث مع ملفاتك مباشرة وتطرح أي سؤال — كأن لديك Tutor قرأ كل المصادر مسبقًا." },
                          { n: "03", t: "Studio — الأدوات", d: "تحوّل ملفاتك إلى بودكاست، Flashcards، اختبارات، Mind Maps وعروض تقديمية." },
                        ].map((c) => (
                          <div key={c.n} className="rounded-2xl bg-card border border-border/60 p-6 soft-shadow hover:card-shadow hover:-translate-y-0.5 transition-all">
                            <span className="text-xs font-semibold tracking-[0.25em] text-[var(--gold-deep)]">{c.n}</span>
                            <h3 className="mt-2 text-lg font-bold text-ink">{c.t}</h3>
                            <p className="mt-2 text-sm text-foreground/70 leading-relaxed">{c.d}</p>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      <SectionTitle index="05" kicker="Interface" title="Understanding the NotebookLM interface" />
                      <p>The interface is split into three main panels — understanding them makes everything click:</p>
                      <div className="grid md:grid-cols-3 gap-5 my-8">
                        {[
                          { n: "01", t: "Sources", d: "Upload all your files here: PDFs, books, YouTube links, audio files, and personal notes." },
                          { n: "02", t: "Chat", d: "Talk directly with your files and ask any question — like a tutor who's already read everything." },
                          { n: "03", t: "Studio", d: "Transform your files into podcasts, Flashcards, quizzes, Mind Maps, and presentations." },
                        ].map((c) => (
                          <div key={c.n} className="rounded-2xl bg-card border border-border/60 p-6 soft-shadow hover:card-shadow hover:-translate-y-0.5 transition-all">
                            <span className="text-xs font-semibold tracking-[0.25em] text-[var(--gold-deep)]">{c.n}</span>
                            <h3 className="mt-2 text-lg font-bold text-ink">{c.t}</h3>
                            <p className="mt-2 text-sm text-foreground/70 leading-relaxed">{c.d}</p>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </section>

                {/* Section 06 */}
                <section id="upload" className="scroll-mt-24">
                  {isAr ? (
                    <>
                      <SectionTitle index="06" kicker="Sources" title="رفع محاضرات وملفات الطب" />
                      <p>تصبح الأداة قوية فعلًا عندما تضيف مصادر جيدة ومنظمة: محاضرات الجامعة، كتب طبية، Clinical Guidelines، أبحاث علمية، فيديوهات تعليمية، وملاحظاتك الشخصية.</p>
                      <PullQuote>كلما كانت مصادرك أدق، كانت إجابات NotebookLM أعمق وأكثر موثوقية.</PullQuote>
                    </>
                  ) : (
                    <>
                      <SectionTitle index="06" kicker="Sources" title="Uploading medical lectures and files" />
                      <p>The tool becomes genuinely powerful when you add quality, organized sources: university lectures, medical textbooks, Clinical Guidelines, research papers, educational videos, and your personal notes.</p>
                      <PullQuote>The more precise your sources, the deeper and more reliable NotebookLM's answers become.</PullQuote>
                    </>
                  )}
                </section>

                <AdSlot label={isAr ? "إعلان قبل قسم المميزات" : "Sponsored"} />

                {/* Section 07 */}
                <section id="features" className="scroll-mt-24">
                  {isAr ? (
                    <>
                      <SectionTitle index="07" kicker="Power Features" title="أهم المميزات لطالب الطب" />
                      <div className="grid md:grid-cols-2 gap-6 my-8">
                        <FeatureCard number="01" title="تلخيص المحاضرات الطويلة" image={summarizeImg} description="بدل قراءة 100 شريحة من جديد، يحوّل NotebookLM المحاضرة إلى نقاط مرتبة وملخص سريع." />
                        <FeatureCard number="02" title="إنشاء Flashcards تلقائيًا" image={flashcardsImg} description="تحويل المعلومات إلى أسئلة وأجوبة سريعة لتطبيق Active Recall." />
                        <FeatureCard number="03" title="إنشاء اختبارات MCQ" image={interfaceImg} description="أسئلة اختيار من متعدد تختبر فهمك الحقيقي بدلًا من القراءة السلبية." />
                        <FeatureCard number="04" title="تحويل المحاضرات إلى Podcast" image={podcastImg} description="استمع لملخص صوتي احترافي أثناء المشي، الجيم، أو المواصلات." />
                        <FeatureCard number="05" title="الخرائط الذهنية Mind Maps" image={mindmapImg} description="مفيدة جدًا لفهم Pathways و Disease Mechanisms و Differential Diagnosis." />
                        <FeatureCard number="06" title="عروض تقديمية تلقائية" image={presentationImg} description="يولّد لك Slides جاهزة لـ Case Discussions أو presentations الجامعة." />
                      </div>
                      <TipBox title="Study Hack — قبل الامتحان بأسبوع" variant="hack">
                        أنشئ دفترًا باسم "Final Revision"، ارفع فيه ملخصاتك وأهم المحاضرات، ثم اطلب: بودكاست شامل + 50 سؤال MCQ + Mind Map للمواضيع المترابطة.
                      </TipBox>
                    </>
                  ) : (
                    <>
                      <SectionTitle index="07" kicker="Power Features" title="Key features for medical students" />
                      <div className="grid md:grid-cols-2 gap-6 my-8">
                        <FeatureCard number="01" title="Summarize long lectures" image={summarizeImg} description="Instead of re-reading 100 slides, NotebookLM converts lectures into organized bullet points and quick summaries." />
                        <FeatureCard number="02" title="Auto-generate Flashcards" image={flashcardsImg} description="Converts information into quick Q&A pairs for Active Recall — great for Anatomy, Pharmacology, Microbiology, and Pathology." />
                        <FeatureCard number="03" title="Create MCQ quizzes" image={interfaceImg} description="Multiple-choice questions, true/false, and short answers that test your actual understanding rather than passive reading." />
                        <FeatureCard number="04" title="Lecture-to-Podcast conversion" image={podcastImg} description="Listen to a professional audio summary while walking, at the gym, or commuting — revision without a screen." />
                        <FeatureCard number="05" title="Mind Maps" image={mindmapImg} description="Excellent for understanding Pathways, Disease Mechanisms, Differential Diagnosis, and Treatment Plans visually." />
                        <FeatureCard number="06" title="Auto-generated presentations" image={presentationImg} description="Generates ready-made slides for case discussions or university presentations with professional structure." />
                      </div>
                      <TipBox title="Study Hack — one week before exams" variant="hack">
                        Create a notebook called "Final Revision", upload your summaries and key lectures, then ask for: a comprehensive podcast + 50 MCQ questions + a Mind Map of connected topics. Complete revision plan in under 10 minutes.
                      </TipBox>
                    </>
                  )}
                </section>

                <AdSlot label={isAr ? "إعلان قبل الخاتمة" : "Sponsored"} />

                {/* Section 08 */}
                <section id="different" className="scroll-mt-24">
                  {isAr ? (
                    <>
                      <SectionTitle index="08" kicker="The Difference" title="ما الذي يميّز NotebookLM؟" />
                      <p>الفرق الحقيقي أن NotebookLM يعتمد على ملفاتك أنت، وهذا مهم جدًا في الطب لأن:</p>
                      <FeatureList items={["الدقة ضرورية في المعلومات الطبية","المعلومات الطبية تحتاج مصادر موثوقة","الفهم العميق أهم من الإجابة السريعة"]} />
                    </>
                  ) : (
                    <>
                      <SectionTitle index="08" kicker="The Difference" title="What sets NotebookLM apart?" />
                      <p>The real difference is that NotebookLM relies on your files, not the internet. This matters critically in medicine because:</p>
                      <FeatureList items={["Accuracy is non-negotiable in medical information","Medical knowledge requires trusted, verified sources","Deep understanding matters more than fast answers"]} />
                    </>
                  )}
                </section>

                {/* Section 09 */}
                <section id="conclusion" className="scroll-mt-24">
                  {isAr ? (
                    <>
                      <SectionTitle index="09" kicker="Wrap Up" title="الخلاصة" />
                      <p>NotebookLM ليس مجرد أداة AI عادية. بالنسبة لطلاب الطب، يمكن أن يتحوّل إلى نظام مذاكرة متكامل يساعدك على فهم المعلومات، تنظيم الملفات، تسريع المراجعة، تقليل التشتت، وتحويل الدراسة إلى تجربة أكثر ذكاءً وراحة.</p>
                      <TipBox title="ابدأ بخطوات بسيطة" variant="tip">
                        أنشئ Notebook جديد ← ارفع محاضرة واحدة ← جرّب المحادثة ← أنشئ Flashcards ← جرّب Quiz ← استكشف الأدوات تدريجيًا.
                      </TipBox>
                    </>
                  ) : (
                    <>
                      <SectionTitle index="09" kicker="Wrap Up" title="Conclusion" />
                      <p>NotebookLM isn't just another AI tool. For medical students, it can become a complete study system — helping you understand content, organize files, accelerate revision, reduce distraction, and make studying smarter and calmer.</p>
                      <TipBox title="Start with simple steps" variant="tip">
                        Create a Notebook → Upload one lecture → Try the chat → Generate Flashcards → Try a Quiz → Explore Studio tools gradually. Within a few days you'll notice a real difference in how you study.
                      </TipBox>
                    </>
                  )}
                  <div className="mt-10 flex justify-center">
                    <ECGLine className="w-40 h-8 text-[var(--gold)] opacity-70" />
                  </div>
                </section>

                {/* Mobile share */}
                <div className="mt-12 lg:hidden">
                  <ShareButtons title={ARTICLE_TITLE} />
                </div>

                <AuthorCard />
              </div>
            </div>
          </div>
        </article>

        {/* ── Related articles ── */}
        <RelatedArticles />

        {/* ── Newsletter ── */}
        <Newsletter />
      </main>

      <SiteFooter />
      <BackToTop />
    </div>
  );
}
