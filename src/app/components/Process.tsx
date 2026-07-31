type Language = "he" | "en";

type ProcessProps = {
  language: Language;
};

type ProcessStep = {
  number: string;
  icon: string;
  title: string;
  description: string;
  outcome: string;
};

type ProcessContent = {
  badge: string;
  title: string;
  description: string;
  stepLabel: string;
  outcomesTitle: string;
  outcomes: {
    value: string;
    label: string;
  }[];
  steps: ProcessStep[];
};

const processContent: Record<Language, ProcessContent> = {
  he: {
    badge: "תהליך העבודה שלנו",
    title: "תהליך פשוט. תוצאות אמיתיות.",
    description:
      "אנחנו מלווים אתכם משלב האפיון ועד שהמערכת עובדת, נטמעת בצוות ומייצרת ערך אמיתי לעסק.",
    stepLabel: "שלב",
    outcomesTitle: "מה התהליך נועד להשיג",
    outcomes: [
      { value: "פחות", label: "עבודה ידנית וחזרתית" },
      { value: "יותר", label: "שליטה ושקיפות" },
      { value: "מהר יותר", label: "ביצוע וקבלת החלטות" },
    ],
    steps: [
      {
        number: "01",
        icon: "01",
        title: "פגישת היכרות ואפיון",
        description:
          "אנחנו לומדים איך העסק עובד, מזהים צווארי בקבוק ומאתרים את התהליכים שבהם אוטומציה יכולה לייצר את הערך הגבוה ביותר.",
        outcome: "מפת תהליכים והזדמנויות ברורה",
      },
      {
        number: "02",
        icon: "02",
        title: "תכנון הפתרון",
        description:
          "אנחנו מתכננים פתרון שמותאם לדרך העבודה שלכם, מגדירים את הזרימה בין המערכות וקובעים יעדים מדידים להצלחה.",
        outcome: "תכנית עבודה מותאמת לעסק",
      },
      {
        number: "03",
        icon: "03",
        title: "פיתוח והטמעה",
        description:
          "אנחנו בונים את המערכת, מחברים את השירותים הקיימים, בודקים כל תרחיש ומדריכים את הצוות לעבודה שוטפת.",
        outcome: "מערכת פעילה שמוכנה לעבודה",
      },
      {
        number: "04",
        icon: "04",
        title: "ליווי ושיפור מתמשך",
        description:
          "לאחר העלייה לאוויר אנחנו ממשיכים לנטר ביצועים, לשפר תהליכים ולהוסיף יכולות חדשות בהתאם לצמיחת העסק.",
        outcome: "שיפור מתמשך ותמיכה שוטפת",
      },
    ],
  },
  en: {
    badge: "Our working process",
    title: "A simple process. Real results.",
    description:
      "We support you from discovery through launch, adoption and ongoing improvement until the system delivers measurable value.",
    stepLabel: "Step",
    outcomesTitle: "What the process is designed to achieve",
    outcomes: [
      { value: "Less", label: "repetitive manual work" },
      { value: "More", label: "control and visibility" },
      { value: "Faster", label: "execution and decisions" },
    ],
    steps: [
      {
        number: "01",
        icon: "01",
        title: "Discovery and Analysis",
        description:
          "We learn how your business works, identify bottlenecks and find the processes where automation can create the greatest value.",
        outcome: "A clear process and opportunity map",
      },
      {
        number: "02",
        icon: "02",
        title: "Solution Design",
        description:
          "We design a solution around your workflows, define how systems connect and establish measurable success goals.",
        outcome: "A tailored implementation plan",
      },
      {
        number: "03",
        icon: "03",
        title: "Build and Deployment",
        description:
          "We build the system, connect your existing services, test every scenario and train the team for daily use.",
        outcome: "A live system ready for work",
      },
      {
        number: "04",
        icon: "04",
        title: "Ongoing Improvement",
        description:
          "After launch, we monitor performance, improve workflows and add new capabilities as your business grows.",
        outcome: "Continuous improvement and support",
      },
    ],
  },
};

export default function Process({ language }: ProcessProps) {
  const content = processContent[language] ?? processContent.he;
  const isHebrew = language === "he";

  return (
    <section
      id="process"
      dir={isHebrew ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-white py-24 sm:py-28 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-px w-full max-w-7xl -translate-x-1/2 bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <div className="absolute -left-32 top-28 h-80 w-80 rounded-full bg-[#247cc9]/5 blur-3xl" />
        <div className="absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-[#10243a]/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-[#247cc9]/20 bg-white px-5 py-2 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#ef4036]" />
            <span className="text-sm font-semibold tracking-wide text-[#247cc9]">
              {content.badge}
            </span>
          </div>

          <h2 className="mt-7 text-4xl font-extrabold tracking-tight text-[#10243a] sm:text-5xl lg:text-6xl">
            {content.title}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            {content.description}
          </p>
        </div>

        <div className="relative mt-16 lg:mt-20">
          <div className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent lg:block" />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {content.steps.map((step) => (
              <article
                key={step.number}
                className="group relative flex h-full flex-col rounded-[28px] border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#247cc9]/35 hover:shadow-[0_24px_70px_rgba(16,36,58,0.09)] sm:p-8"
              >
                <div className="relative z-10 flex items-center justify-between gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#247cc9]/20 bg-[#247cc9]/5 text-lg font-extrabold text-[#247cc9] transition duration-300 group-hover:bg-[#247cc9] group-hover:text-white">
                    {step.icon}
                  </div>

                  <div className="text-end">
                    <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                      {content.stepLabel}
                    </div>
                    <div className="mt-1 text-xl font-extrabold text-[#10243a]">
                      {step.number}
                    </div>
                  </div>
                </div>

                <h3 className="mt-7 text-2xl font-bold tracking-tight text-[#10243a]">
                  {step.title}
                </h3>

                <p className="mt-4 leading-8 text-slate-600">
                  {step.description}
                </p>

                <div className="mt-auto pt-7">
                  <div className="rounded-2xl border border-[#247cc9]/15 bg-[#247cc9]/5 px-4 py-3 text-sm font-semibold leading-6 text-[#247cc9]">
                    {step.outcome}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-16 overflow-hidden rounded-[30px] border border-slate-200 bg-[#10243a] px-6 py-8 shadow-[0_24px_70px_rgba(16,36,58,0.12)] sm:px-10 lg:mt-20">
          <div className="grid items-center gap-8 lg:grid-cols-[0.8fr_2.2fr]">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#7fc2f2]">
              {content.outcomesTitle}
            </p>

            <div className="grid gap-6 sm:grid-cols-3">
              {content.outcomes.map((outcome) => (
                <div
                  key={outcome.label}
                  className="border-slate-700 sm:border-s sm:ps-6"
                >
                  <div className="text-2xl font-extrabold text-white sm:text-3xl">
                    {outcome.value}
                  </div>
                  <div className="mt-2 text-sm leading-6 text-slate-300">
                    {outcome.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
