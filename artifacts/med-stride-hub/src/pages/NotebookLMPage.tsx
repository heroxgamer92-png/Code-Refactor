import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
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
import { useI18n } from "@/lib/i18n/I18nProvider";

import studyImg from "@/assets/study.jpg";
import interfaceImg from "@/assets/interface.jpg";
import flashcardsImg from "@/assets/flashcards.jpg";
import podcastImg from "@/assets/podcast.jpg";
import mindmapImg from "@/assets/mindmap.jpg";
import presentationImg from "@/assets/presentation.jpg";
import summarizeImg from "@/assets/summarize.jpg";

const tocEn = [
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

const tocAr = [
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

export function NotebookLMPage() {
  const { locale } = useI18n();
  const isAr = locale === "ar";
  const toc = isAr ? tocAr : tocEn;
  const articleTitle = isAr
    ? "الدليل الشامل لاستخدام NotebookLM لطلاب الطب 2026"
    : "The Complete NotebookLM Guide for Medical Students 2026";

  return (
    <div className="min-h-screen bg-background">
      <GoldBackdrop />
      <ReadingProgress />
      <SiteHeader />

      <article>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 lg:py-20">
          {/* Breadcrumb */}
          <Breadcrumb
            items={[
              { label: isAr ? "الرئيسية" : "Home", to: "/" },
              { label: isAr ? "ذكاء اصطناعي للطب" : "AI for Medicine" },
              { label: isAr ? "دليل NotebookLM" : "NotebookLM Guide" },
            ]}
          />

          {/* Article header */}
          <header className="mt-8 mb-12 max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--beige)] border border-[var(--gold-soft)]/40 text-xs tracking-wider text-[var(--gold-deep)] font-semibold mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)] pulse-gold" />
              {isAr ? "ذكاء اصطناعي للطب · 2026" : "AI for Medicine · 2026"}
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-[3.2rem] font-bold text-ink leading-[1.15] mb-6">
              {isAr ? (
                <>
                  الدليل الشامل لاستخدام{" "}
                  <span className="gold-text font-display italic">NotebookLM</span>
                  {" "}لطلاب الطب 2026
                </>
              ) : (
                <>
                  The Complete{" "}
                  <span className="gold-text font-display italic">NotebookLM</span>
                  {" "}Guide for Medical Students 2026
                </>
              )}
            </h1>
            <ECGLine className="w-40 h-7 text-[var(--gold)] opacity-70 mb-6" />
            <ArticleMeta />
          </header>

          {/* Two-column layout */}
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
            {/* TOC sidebar */}
            <aside className="hidden lg:block lg:col-span-3">
              <div className="sticky top-24">
                <TableOfContents sections={toc} />
                <div className="mt-8 pt-6 border-t border-border/60">
                  <ShareButtons title={articleTitle} />
                </div>
              </div>
            </aside>

            {/* Article body */}
            <div className="lg:col-span-9 article-prose max-w-3xl">

              {/* ── Section 01 ── */}
              <section id="intro" className="scroll-mt-24">
                {isAr ? (
                  <>
                    <SectionTitle index="01" kicker="Introduction" title="عندما تتحوّل المعلومات إلى فوضى" />
                    <p>كل طالب طب يعرف هذا الشعور جيدًا… تفتح محاضرة PDF، ثم تبحث عن شرح على يوتيوب، وبعدها تحفظ مقالًا طبيًا، ثم تكتب ملاحظات سريعة على الهاتف — وفجأة تجد نفسك محاصرًا بعشرات الملفات بدون طريقة واضحة لتنظيمها أو مراجعتها.</p>
                    <p>ومع ضغط الكلية وكثرة المعلومات، تصبح المشكلة الحقيقية ليست في الحصول على المعلومات… بل في فهمها وتنظيمها واسترجاعها وقت الحاجة.</p>
                    <PullQuote>وهنا يأتي دور NotebookLM — مساحة دراسة ذكية تُحوّل ملفاتك الطبية إلى نظام مذاكرة متكامل.</PullQuote>
                    <p>NotebookLM من Google ليس مجرد أداة ذكاء اصطناعي عادية، بل هو مساعد دراسة يعمل مباشرة على المصادر التي ترفعها أنت — محاضراتك، كتبك، أبحاثك، فيديوهاتك.</p>
                    <FeatureList items={["محاضرات الكلية PDF","الكتب الطبية","الأبحاث والدراسات العلمية","فيديوهات يوتيوب التعليمية","الملاحظات الشخصية","ملفات Google Drive","التسجيلات الصوتية"]} />
                  </>
                ) : (
                  <>
                    <SectionTitle index="01" kicker="Introduction" title="When information becomes chaos" />
                    <p>Every medical student knows this feeling… you open a PDF lecture, search YouTube for an explanation, save a research article, jot quick notes on your phone — and suddenly you're drowning in dozens of files with no clear system to organize or review them.</p>
                    <p>With the academic pressure and information overload of medical school, the real challenge isn't finding information — it's understanding, organizing, and retrieving it when you need it.</p>
                    <PullQuote>That's where NotebookLM comes in — an intelligent study space that transforms your medical files into a complete revision system.</PullQuote>
                    <p>NotebookLM from Google isn't just another AI tool. It's a study assistant that works directly on the sources you upload:</p>
                    <FeatureList items={["University lecture PDFs","Medical textbooks","Research papers & studies","Educational YouTube videos","Personal notes","Google Drive files","Audio recordings"]} />
                  </>
                )}
              </section>

              <AdSlot label={isAr ? "إعلان" : "Sponsored"} />

              {/* ── Section 02 ── */}
              <section id="what-is" className="scroll-mt-24">
                {isAr ? (
                  <>
                    <SectionTitle index="02" kicker="Definition" title="ما هو NotebookLM؟" />
                    <figure className="rounded-2xl overflow-hidden mb-8 card-shadow">
                      <img src={interfaceImg} alt="واجهة NotebookLM" loading="lazy" decoding="async" className="w-full h-auto" />
                    </figure>
                    <p>NotebookLM هو مساعد دراسة وبحث مدعوم بالذكاء الاصطناعي من Google. الفكرة بسيطة: ترفع مصادر دراستك، ثم يحلّلها الذكاء الاصطناعي ويساعدك على التعامل معها بطرق قوية.</p>
                    <p>وهذا هو الفرق الحقيقي: معظم الأدوات تعطيك إجابات عامة من الإنترنت، أما NotebookLM فيعتمد فقط على ملفاتك أنت — مما يعني إجابات أدق وأكثر صلة بمحتوى دراستك.</p>
                    <TipBox title="مثال عملي" variant="tip">
                      ارفع محاضرة Anatomy + فصل من كتاب Physiology + فيديو يوتيوب، ثم اطلب: "لخّص المحاضرة، أنشئ أسئلة MCQ، وقارن بين مرضين" — وستحصل على إجابات مبنية 100٪ على مصادرك.
                    </TipBox>
                  </>
                ) : (
                  <>
                    <SectionTitle index="02" kicker="Definition" title="What is NotebookLM?" />
                    <figure className="rounded-2xl overflow-hidden mb-8 card-shadow">
                      <img src={interfaceImg} alt="NotebookLM interface" loading="lazy" decoding="async" className="w-full h-auto" />
                    </figure>
                    <p>NotebookLM is an AI-powered study and research assistant from Google. The idea is elegantly simple: upload your study sources, and the AI analyzes them and helps you engage with that material in powerful ways.</p>
                    <p>That's the real difference: most AI tools give you generic internet answers — NotebookLM works exclusively with your files, meaning the answers are more accurate and directly relevant to your specific coursework.</p>
                    <TipBox title="Practical Example" variant="tip">
                      Upload an Anatomy lecture + a Physiology textbook chapter + a YouTube video, then ask: "Summarize the lecture, generate MCQ questions, and compare two diseases" — you'll get answers built 100% from your sources.
                    </TipBox>
                  </>
                )}
              </section>

              {/* ── Section 03 ── */}
              <section id="why-medical" className="scroll-mt-24">
                {isAr ? (
                  <>
                    <SectionTitle index="03" kicker="Why" title="لماذا هو مثالي لطلاب الطب؟" />
                    <figure className="rounded-2xl overflow-hidden mb-8 card-shadow">
                      <img src={studyImg} alt="طالب طب يدرس" loading="lazy" decoding="async" className="w-full h-auto" />
                    </figure>
                    <p>دراسة الطب ليست مجرد حفظ معلومات. المشكلة الحقيقية دائمًا تكون في:</p>
                    <FeatureList items={["كثرة المصادر المتفرقة وصعوبة تنظيمها","تشعّب المواضيع وترابطها مع بعض","صعوبة المراجعة السريعة قبل الامتحانات","ضغط الوقت والإرهاق الدراسي"]} />
                    <p>NotebookLM يحل هذه المشكلة بجمع كل مصادرك داخل مساحة واحدة ذكية — بدلًا من التنقل بين ملفات مختلفة، تركّز وقتك على الفهم الحقيقي والمراجعة الفعّالة.</p>
                  </>
                ) : (
                  <>
                    <SectionTitle index="03" kicker="Why" title="Why it's ideal for medical students" />
                    <figure className="rounded-2xl overflow-hidden mb-8 card-shadow">
                      <img src={studyImg} alt="Medical student studying" loading="lazy" decoding="async" className="w-full h-auto" />
                    </figure>
                    <p>Medical school isn't just about memorizing facts. The real challenges are always:</p>
                    <FeatureList items={["Too many scattered sources, hard to organize","Interconnected topics that require cross-referencing","Difficult to do fast revision before exams","Time pressure and study fatigue"]} />
                    <p>NotebookLM solves this by bringing all your sources into one intelligent space — instead of wasting time switching between files, you focus entirely on real understanding and effective revision.</p>
                  </>
                )}
              </section>

              <AdSlot label={isAr ? "إعلان — منتصف القراءة" : "Sponsored — mid article"} />

              {/* ── Section 04 ── */}
              <section id="getting-started" className="scroll-mt-24">
                {isAr ? (
                  <>
                    <SectionTitle index="04" kicker="Setup" title="كيف تبدأ باستخدام NotebookLM؟" />
                    <p>عند فتح NotebookLM لأول مرة، ستلاحظ أن الأداة تعتمد على نظام الدفاتر <strong>Notebooks</strong>. كل دفتر يمثّل مادة دراسية أو بلوكًا أو مشروع بحث.</p>
                    <NumberedList items={["افتح NotebookLM من حسابك في Google (notebooklm.google.com)","اضغط على زر Create New لإنشاء دفتر جديد","اختر اسمًا واضحًا: Anatomy Block 2، أو Pharmacology Exam Prep","ابدأ برفع مصادرك الأولى — محاضرة واحدة تكفي للبداية","ابدأ المحادثة: اسأل أي سؤال عن محتوى مصادرك"]} />
                    <TipBox title="نصيحة احترافية" variant="hack">
                      قسّم دفاترك حسب المواد الدراسية، لا حسب الأسابيع. هذا يجعل المراجعة قبل الامتحانات أسرع بكثير لأن كل محتوى المادة في مكان واحد.
                    </TipBox>
                  </>
                ) : (
                  <>
                    <SectionTitle index="04" kicker="Setup" title="How to get started with NotebookLM" />
                    <p>When you first open NotebookLM (notebooklm.google.com), you'll find it's organized around <strong>Notebooks</strong>. Each notebook represents a subject, a clinical block, or a research project.</p>
                    <NumberedList items={["Open NotebookLM with your Google account","Click Create New to start a fresh notebook","Choose a clear name: 'Anatomy Block 2' or 'Pharmacology Exam Prep'","Start uploading your first sources — even one lecture is enough","Begin chatting: ask any question about your uploaded content"]} />
                    <TipBox title="Pro Tip" variant="hack">
                      Organize notebooks by subject, not by week. This makes pre-exam revision much faster since all content for a topic lives in one place.
                    </TipBox>
                  </>
                )}
              </section>

              {/* ── Section 05 ── */}
              <section id="interface" className="scroll-mt-24">
                {isAr ? (
                  <>
                    <SectionTitle index="05" kicker="Interface" title="فهم واجهة NotebookLM" />
                    <p>واجهة NotebookLM مقسمة إلى ثلاثة أقسام رئيسية — فهمها يجعل كل شيء واضحًا:</p>
                    <div className="grid md:grid-cols-3 gap-5 my-8">
                      {[
                        { n: "01", t: "Sources — المصادر", d: "ترفع هنا كل ملفاتك: PDF، كتب، روابط يوتيوب، ملفات صوتية وملاحظات. هذا هو دماغ نظامك." },
                        { n: "02", t: "Chat — المحادثة", d: "تتحدّث مع ملفاتك مباشرة وتطرح أي سؤال — كأن لديك Tutor قرأ كل المصادر مسبقًا." },
                        { n: "03", t: "Studio — الأدوات", d: "تحوّل ملفاتك إلى بودكاست، Flashcards، اختبارات، Mind Maps وعروض تقديمية بنقرة واحدة." },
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
                    <p>The interface splits into three main panels — understanding them makes everything click:</p>
                    <div className="grid md:grid-cols-3 gap-5 my-8">
                      {[
                        { n: "01", t: "Sources", d: "Upload all your files here: PDFs, books, YouTube links, audio files, and personal notes. This is your system's brain." },
                        { n: "02", t: "Chat", d: "Talk directly with your files and ask any question — like a tutor who's already read everything you uploaded." },
                        { n: "03", t: "Studio", d: "Transform your files into podcasts, Flashcards, quizzes, Mind Maps, and presentations with a single click." },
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

              {/* ── Section 06 ── */}
              <section id="upload" className="scroll-mt-24">
                {isAr ? (
                  <>
                    <SectionTitle index="06" kicker="Sources" title="رفع محاضرات وملفات الطب" />
                    <p>تصبح الأداة قوية فعلًا عندما تضيف مصادر جيدة ومنظمة. أفضل ما يمكن رفعه لطالب الطب:</p>
                    <FeatureList items={["محاضرات الجامعة (PDF أو PowerPoint)","الكتب الطبية الأساسية: Gray's Anatomy، Guyton، Robbins","Clinical Guidelines و Protocols الموثوقة","أبحاث علمية من PubMed أو Cochrane","فيديوهات تعليمية من يوتيوب (Osmosis، Boards & Beyond)","ملاحظاتك الشخصية ومذكراتك"]} />
                    <PullQuote>كلما كانت مصادرك أدق وأكثر تنظيمًا، كانت إجابات NotebookLM أعمق وأكثر موثوقية.</PullQuote>
                  </>
                ) : (
                  <>
                    <SectionTitle index="06" kicker="Sources" title="Uploading medical lectures and files" />
                    <p>The tool becomes genuinely powerful when you add quality, well-organized sources. Best uploads for medical students:</p>
                    <FeatureList items={["University lectures (PDF or PowerPoint)","Core medical textbooks: Gray's Anatomy, Guyton, Robbins","Trusted clinical guidelines and protocols","Research papers from PubMed or Cochrane","Educational YouTube channels (Osmosis, Boards & Beyond)","Your personal notes and study sheets"]} />
                    <PullQuote>The more precise and organized your sources, the deeper and more reliable NotebookLM's answers become.</PullQuote>
                  </>
                )}
              </section>

              <AdSlot label={isAr ? "إعلان داخلي" : "Sponsored"} />

              {/* ── Section 07 ── */}
              <section id="features" className="scroll-mt-24">
                {isAr ? (
                  <>
                    <SectionTitle index="07" kicker="Power Features" title="أهم المميزات لطالب الطب" />
                    <div className="grid md:grid-cols-2 gap-6 my-8">
                      <FeatureCard number="01" title="تلخيص المحاضرات الطويلة" image={summarizeImg} description="بدل قراءة 100 شريحة من جديد، يحوّل NotebookLM المحاضرة إلى نقاط مرتبة وملخص سريع يوفر عليك ساعات." />
                      <FeatureCard number="02" title="إنشاء Flashcards تلقائيًا" image={flashcardsImg} description="تحويل المعلومات إلى أسئلة وأجوبة سريعة لتطبيق Active Recall على Anatomy وPharmacology وPatho وغيرها." />
                      <FeatureCard number="03" title="إنشاء اختبارات MCQ" image={interfaceImg} description="أسئلة اختيار من متعدد، صح وخطأ، وأسئلة قصيرة تختبر فهمك الحقيقي بدلًا من القراءة السلبية." />
                      <FeatureCard number="04" title="تحويل المحاضرات إلى Podcast" image={podcastImg} description="استمع لملخص صوتي احترافي أثناء المشي، الجيم، أو المواصلات — مراجعة فعّالة بدون شاشة." />
                      <FeatureCard number="05" title="الخرائط الذهنية Mind Maps" image={mindmapImg} description="مفيدة جدًا لفهم Pathways و Disease Mechanisms و Differential Diagnosis وTransportation Plans." />
                      <FeatureCard number="06" title="عروض تقديمية تلقائية" image={presentationImg} description="يولّد Slides جاهزة لـ Case Discussions أو Presentations الجامعية — بدون ساعات من التنسيق." />
                    </div>
                    <TipBox title="Study Hack — قبل الامتحان بأسبوع" variant="hack">
                      أنشئ دفترًا باسم "Final Revision"، ارفع فيه ملخصاتك وأهم المحاضرات، ثم اطلب: بودكاست شامل + 50 سؤال MCQ + Mind Map للمواضيع المترابطة. خطة مراجعة كاملة في أقل من 10 دقائق.
                    </TipBox>
                  </>
                ) : (
                  <>
                    <SectionTitle index="07" kicker="Power Features" title="Key features for medical students" />
                    <div className="grid md:grid-cols-2 gap-6 my-8">
                      <FeatureCard number="01" title="Summarize long lectures" image={summarizeImg} description="Instead of re-reading 100 slides, NotebookLM converts lectures into organized bullet points and quick summaries, saving you hours." />
                      <FeatureCard number="02" title="Auto-generate Flashcards" image={flashcardsImg} description="Converts information into quick Q&A pairs for Active Recall — great for Anatomy, Pharmacology, Microbiology, and Pathology." />
                      <FeatureCard number="03" title="Create MCQ quizzes" image={interfaceImg} description="Multiple-choice, true/false, and short answer questions that test real understanding rather than passive reading." />
                      <FeatureCard number="04" title="Lecture-to-Podcast conversion" image={podcastImg} description="Listen to a professional audio summary while walking, at the gym, or commuting — revision without a screen." />
                      <FeatureCard number="05" title="Mind Maps" image={mindmapImg} description="Excellent for understanding Pathways, Disease Mechanisms, Differential Diagnosis, and Treatment Plans visually." />
                      <FeatureCard number="06" title="Auto-generated presentations" image={presentationImg} description="Generates ready-made slides for case discussions or university presentations — without hours of formatting." />
                    </div>
                    <TipBox title="Study Hack — one week before exams" variant="hack">
                      Create a "Final Revision" notebook, upload your summaries and key lectures, then ask for: a comprehensive podcast + 50 MCQ questions + a Mind Map of connected topics. Complete revision plan in under 10 minutes.
                    </TipBox>
                  </>
                )}
              </section>

              <AdSlot label={isAr ? "إعلان قبل الخاتمة" : "Sponsored"} />

              {/* ── Section 08 ── */}
              <section id="different" className="scroll-mt-24">
                {isAr ? (
                  <>
                    <SectionTitle index="08" kicker="The Difference" title="ما الذي يميّز NotebookLM؟" />
                    <p>الفرق الأساسي: NotebookLM لا يتصل بالإنترنت أو يبحث في مواقع خارجية. يعتمد فقط على ملفاتك — وهذا مهم جدًا في الطب لأن:</p>
                    <FeatureList items={["الدقة ضرورية في المعلومات الطبية — خطأ واحد قد يكون حرجًا","المعلومات الطبية تحتاج مصادر موثوقة وليس إجابات عشوائية من الإنترنت","الفهم العميق أهم من الإجابة السريعة","محتوى مصادرك هو الأكثر أهمية لامتحاناتك وليس المعلومات العامة"]} />
                  </>
                ) : (
                  <>
                    <SectionTitle index="08" kicker="The Difference" title="What sets NotebookLM apart?" />
                    <p>The fundamental difference: NotebookLM doesn't connect to the internet or search external sites. It works only from your files — and this matters critically in medicine because:</p>
                    <FeatureList items={["Accuracy is non-negotiable — one wrong fact in medicine can be critical","Medical knowledge requires trusted, verified sources, not random internet answers","Deep understanding matters more than fast generic responses","Your course material is what matters for your exams, not general knowledge"]} />
                  </>
                )}
              </section>

              {/* ── Section 09 ── */}
              <section id="conclusion" className="scroll-mt-24">
                {isAr ? (
                  <>
                    <SectionTitle index="09" kicker="Wrap Up" title="الخلاصة" />
                    <p>NotebookLM ليس مجرد أداة AI عادية. بالنسبة لطلاب الطب، يمكن أن يتحوّل إلى نظام مذاكرة متكامل — يساعدك على فهم المعلومات عمقًا، تنظيم الملفات بذكاء، تسريع المراجعة، تقليل التشتت، وتحويل الدراسة إلى تجربة أكثر ذكاءً وهدوءًا.</p>
                    <TipBox title="ابدأ بخطوات بسيطة" variant="tip">
                      أنشئ Notebook جديد → ارفع محاضرة واحدة → جرّب المحادثة → أنشئ Flashcards → جرّب Quiz → استكشف Studio تدريجيًا. خلال أيام قليلة ستلاحظ فرقًا حقيقيًا في طريقة دراستك.
                    </TipBox>
                  </>
                ) : (
                  <>
                    <SectionTitle index="09" kicker="Wrap Up" title="Conclusion" />
                    <p>NotebookLM isn't just another AI tool. For medical students, it can become a complete study system — helping you understand content deeply, organize files intelligently, accelerate revision, reduce distraction, and make studying smarter and calmer.</p>
                    <TipBox title="Start with simple steps" variant="tip">
                      Create a Notebook → Upload one lecture → Try the chat → Generate Flashcards → Try a Quiz → Explore Studio gradually. Within a few days you'll notice a real difference in how you study.
                    </TipBox>
                  </>
                )}
                <div className="mt-10 flex justify-center">
                  <ECGLine className="w-40 h-8 text-[var(--gold)] opacity-70" />
                </div>
              </section>

              {/* Mobile share */}
              <div className="mt-12 lg:hidden">
                <ShareButtons title={articleTitle} />
              </div>

              <AuthorCard />
            </div>
          </div>
        </div>
      </article>

      <RelatedArticles />
      <Newsletter />
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
