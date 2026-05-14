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

import studyImg from "@/assets/study.jpg";
import interfaceImg from "@/assets/interface.jpg";
import flashcardsImg from "@/assets/flashcards.jpg";
import podcastImg from "@/assets/podcast.jpg";
import mindmapImg from "@/assets/mindmap.jpg";
import presentationImg from "@/assets/presentation.jpg";
import summarizeImg from "@/assets/summarize.jpg";

const ARTICLE_TITLE = "الدليل الشامل لاستخدام NotebookLM لطلاب الطب في 2026";

const sections = [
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

export function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <GoldBackdrop />
      <ReadingProgress />
      <SiteHeader />
      <main>
        <Hero />
        <NavigationCards />

        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <AdSlot label="إعلان" variant="compact" />
        </div>

        <article id="article" className="relative scroll-mt-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
            <div className="mb-10">
              <Breadcrumb
                items={[
                  { label: "الرئيسية", to: "/" },
                  { label: "ذكاء اصطناعي للطب" },
                  { label: "NotebookLM لطلاب الطب" },
                ]}
              />
            </div>

            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
              <aside className="hidden lg:block lg:col-span-3">
                <div className="sticky top-24">
                  <TableOfContents sections={sections} />
                  <div className="mt-10 pt-6 border-t border-border/60">
                    <ShareButtons title={ARTICLE_TITLE} />
                  </div>
                </div>
              </aside>

              <div className="lg:col-span-9 article-prose max-w-3xl">
                <ArticleMeta />

                <section id="intro" className="scroll-mt-24">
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
                    يعمل مباشرة على المصادر التي ترفعها أنت، مثل:
                  </p>
                  <FeatureList
                    items={[
                      "محاضرات الكلية PDF",
                      "الكتب الطبية",
                      "الأبحاث والدراسات",
                      "فيديوهات يوتيوب التعليمية",
                      "الملاحظات الشخصية",
                      "ملفات Google Drive",
                      "التسجيلات الصوتية",
                    ]}
                  />
                  <p>
                    ثم يساعدك على تبسيط المعلومات، التلخيص، إنشاء أسئلة مراجعة، Flashcards،
                    خرائط ذهنية، تحويل المحتوى إلى بودكاست، وتنظيم مذاكرتك بشكل احترافي.
                  </p>
                </section>

                <AdSlot label="إعلان — منتصف القراءة" />

                <section id="what-is" className="scroll-mt-24">
                  <SectionTitle index="02" kicker="Definition" title="ما هو NotebookLM؟" />
                  <figure className="rounded-2xl overflow-hidden mb-8 card-shadow">
                    <img src={interfaceImg} alt="واجهة NotebookLM لطلاب الطب" loading="lazy" decoding="async" className="w-full h-auto" />
                  </figure>
                  <p>
                    NotebookLM هو مساعد دراسة وبحث مدعوم بالذكاء الاصطناعي من Google.
                    الفكرة بسيطة: ترفع مصادر دراستك، ثم يحلّلها الذكاء الاصطناعي ويساعدك على
                    التعامل معها بطرق مختلفة.
                  </p>
                  <p>
                    وهذا هو الفرق الحقيقي بينه وبين أدوات الذكاء الاصطناعي التقليدية. معظم
                    الأدوات تعطيك إجابات عامة من الإنترنت، أما NotebookLM فيعتمد بشكل أساسي
                    على ملفاتك أنت.
                  </p>
                  <TipBox title="مثال عملي" variant="tip">
                    ارفع محاضرة Anatomy + فصل من كتاب Physiology + فيديو يوتيوب يشرح الموضوع،
                    ثم اطلب: <em>"لخّص المحاضرة، أنشئ أسئلة MCQ، وقارن بين مرضين"</em> — وستحصل
                    على إجابات مبنية بالكامل على مصادرك.
                  </TipBox>
                </section>

                <section id="why-medical" className="scroll-mt-24">
                  <SectionTitle index="03" kicker="Why" title="لماذا هو مثالي لطلاب الطب؟" />
                  <figure className="rounded-2xl overflow-hidden mb-8 card-shadow">
                    <img src={studyImg} alt="طالبة طب تذاكر بأدوات حديثة" loading="lazy" decoding="async" className="w-full h-auto" />
                  </figure>
                  <p>دراسة الطب ليست مجرد حفظ معلومات. المشكلة الحقيقية دائمًا تكون في:</p>
                  <FeatureList items={["كثرة المصادر", "تشعّب المواضيع", "صعوبة التنظيم", "ضغط الوقت قبل الامتحانات"]} />
                  <p>
                    NotebookLM يحل هذه المشكلة بجمع كل شيء داخل مساحة واحدة ذكية. بدل أن تضيع
                    وقتك بين الملفات، تبدأ بالتركيز على الفهم والمراجعة الفعلية.
                  </p>
                </section>

                <AdSlot label="إعلان داخلي" />

                <section id="getting-started" className="scroll-mt-24">
                  <SectionTitle index="04" kicker="Setup" title="كيف تبدأ باستخدام NotebookLM؟" />
                  <p>
                    عند فتح NotebookLM لأول مرة، ستلاحظ أن الأداة تعتمد على نظام الدفاتر <strong>Notebooks</strong>.
                    كل دفتر يمكن أن يمثّل مادة دراسية، بلوكًا، مشروع بحث، أو خطة مراجعة للفاينل.
                  </p>
                  <NumberedList
                    items={[
                      "افتح NotebookLM من حسابك في Google",
                      "اضغط على زر Create New لإنشاء دفتر جديد",
                      "اختر اسمًا واضحًا للدفتر مثل: Anatomy أو Pharmacology",
                      "ابدأ برفع مصادرك الأولى — محاضرة واحدة تكفي للبداية",
                    ]}
                  />
                  <TipBox title="نصيحة احترافية" variant="hack">
                    قسّم دفاترك حسب المواد الدراسية، لا حسب الأسابيع. هذا يجعل المراجعة قبل الامتحانات
                    أسرع بكثير لأن كل المصادر المرتبطة بمادة معينة تكون في مكان واحد.
                  </TipBox>
                </section>

                <section id="interface" className="scroll-mt-24">
                  <SectionTitle index="05" kicker="Interface" title="فهم واجهة NotebookLM" />
                  <p>واجهة NotebookLM مقسمة إلى ثلاثة أقسام رئيسية، فهمها يجعل استخدام الأداة سلسًا تمامًا.</p>
                  <div className="grid md:grid-cols-3 gap-5 my-8">
                    {[
                      { n: "01", t: "Sources — المصادر", d: "ترفع هنا كل ملفاتك: PDF، كتب، روابط، فيديوهات يوتيوب، ملفات صوتية وملاحظات." },
                      { n: "02", t: "Chat — المحادثة", d: "تتحدّث مع ملفاتك مباشرة وتطرح أي سؤال — كأن لديك Tutor قرأ كل المصادر مسبقًا." },
                      { n: "03", t: "Studio — الأدوات", d: "تحوّل ملفاتك إلى بودكاست، Flashcards، اختبارات، Mind Maps وعروض تقديمية." },
                    ].map((c) => (
                      <div key={c.n} className="rounded-2xl bg-card border border-border/60 p-6 soft-shadow hover:premium-shadow hover:-translate-y-0.5 transition-all">
                        <span className="text-xs font-semibold tracking-[0.25em] text-[var(--gold-deep)]">{c.n}</span>
                        <h3 className="mt-2 text-lg font-bold text-ink">{c.t}</h3>
                        <p className="mt-2 text-sm text-foreground/70 leading-relaxed">{c.d}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section id="upload" className="scroll-mt-24">
                  <SectionTitle index="06" kicker="Sources" title="رفع محاضرات وملفات الطب" />
                  <p>
                    تصبح الأداة قوية فعلًا عندما تضيف مصادر جيدة ومنظمة. يمكنك رفع: محاضرات الجامعة،
                    كتب طبية، Clinical Guidelines، أبحاث علمية، فيديوهات تعليمية، وملاحظاتك الشخصية.
                  </p>
                  <PullQuote>كلما كانت مصادرك أدق، كانت إجابات NotebookLM أعمق وأكثر موثوقية.</PullQuote>
                </section>

                <AdSlot label="إعلان قبل قسم المميزات" />

                <section id="features" className="scroll-mt-24">
                  <SectionTitle index="07" kicker="Power Features" title="أهم المميزات لطالب الطب" />
                  <div className="grid md:grid-cols-2 gap-6 my-8">
                    <FeatureCard number="01" title="تلخيص المحاضرات الطويلة" image={summarizeImg} description="بدل قراءة 100 شريحة من جديد، يحوّل NotebookLM المحاضرة إلى نقاط مرتبة، ملخص سريع، وأهم الأفكار للمراجعة قبل الامتحان." />
                    <FeatureCard number="02" title="إنشاء Flashcards تلقائيًا" image={flashcardsImg} description="تحويل المعلومات إلى أسئلة وأجوبة سريعة لتطبيق Active Recall — مفيد جدًا في Anatomy و Pharmacology و Microbiology و Pathology." />
                    <FeatureCard number="03" title="إنشاء اختبارات MCQ" image={interfaceImg} description="أسئلة اختيار من متعدد، صح وخطأ، وأسئلة قصيرة — تختبر فهمك الحقيقي بدلًا من القراءة السلبية." />
                    <FeatureCard number="04" title="تحويل المحاضرات إلى Podcast" image={podcastImg} description="استمع لملخص صوتي احترافي أثناء المشي، الجيم، أو المواصلات — مراجعة بدون شاشة." />
                    <FeatureCard number="05" title="الخرائط الذهنية Mind Maps" image={mindmapImg} description="مفيدة جدًا لفهم Pathways و Disease Mechanisms و Differential Diagnosis و Treatment Plans بشكل بصري مترابط." />
                    <FeatureCard number="06" title="عروض تقديمية تلقائية" image={presentationImg} description="يولّد لك Slides جاهزة لـ Case Discussions أو presentations الجامعة بعناوين مرتبة وتقسيم احترافي." />
                  </div>
                  <TipBox title="Study Hack — قبل الامتحان بأسبوع" variant="hack">
                    أنشئ دفترًا باسم <em>"Final Revision"</em>، ارفع فيه ملخصاتك وأهم المحاضرات،
                    ثم اطلب من NotebookLM: بودكاست شامل + 50 سؤال MCQ + Mind Map للمواضيع المترابطة.
                    خطة مراجعة كاملة في أقل من 10 دقائق.
                  </TipBox>
                </section>

                <AdSlot label="إعلان قبل الخاتمة" />

                <section id="different" className="scroll-mt-24">
                  <SectionTitle index="08" kicker="The Difference" title="ما الذي يميّز NotebookLM؟" />
                  <p>الفرق الحقيقي أن NotebookLM لا يعتمد على الإنترنت بشكل أساسي، بل يعتمد على ملفاتك أنت. وهذا مهم جدًا في الطب لأن:</p>
                  <FeatureList items={["الدقة ضرورية في المعلومات الطبية", "المعلومات الطبية تحتاج مصادر موثوقة", "الفهم العميق أهم من الإجابة السريعة"]} />
                </section>

                <section id="conclusion" className="scroll-mt-24">
                  <SectionTitle index="09" kicker="Wrap Up" title="الخلاصة" />
                  <p>
                    NotebookLM ليس مجرد أداة AI عادية. بالنسبة لطلاب الطب، يمكن أن يتحوّل إلى
                    نظام مذاكرة متكامل يساعدك على فهم المعلومات، تنظيم الملفات، تسريع المراجعة،
                    تقليل التشتت، وتحويل الدراسة إلى تجربة أكثر ذكاءً وراحة.
                  </p>
                  <TipBox title="ابدأ بخطوات بسيطة" variant="tip">
                    أنشئ Notebook جديد ← ارفع محاضرة واحدة ← جرّب المحادثة ← أنشئ Flashcards ←
                    جرّب Quiz ← استكشف الأدوات تدريجيًا. خلال أيام ستلاحظ فرقًا حقيقيًا في طريقة دراستك.
                  </TipBox>
                  <div className="mt-10 flex justify-center">
                    <ECGLine className="w-40 h-8 text-[var(--gold)] opacity-70" />
                  </div>
                </section>

                <div className="mt-12 lg:hidden">
                  <ShareButtons title={ARTICLE_TITLE} />
                </div>

                <AuthorCard />
              </div>
            </div>
          </div>
        </article>

        <RelatedArticles />
        <Newsletter />
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
