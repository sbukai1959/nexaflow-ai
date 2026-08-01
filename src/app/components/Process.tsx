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
      className="relative overflow-hidden bg-[#081626] pt-16 pb-24 text-white sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-px w-full max-w-7xl -translate-x-1/2 bg-gradient-to-r from-transparent via-[#35d7ff]/35 to-transparent" />
        <div className="absolute -left-40 top-20 h-[30rem] w-[30rem] rounded-full bg-[#0787ff]/12 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-[#35d7ff]/8 blur-[120px]" />

        <div
          className="absolute inset-0 opacity-[0.13]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(41,139,255,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(41,139,255,.055) 1px, transparent 1px)",
            backgroundSize: "58px 58px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-[#35d7ff]/25 bg-[#0787ff]/10 px-5 py-2 shadow-[0_0_24px_rgba(7,135,255,0.14)] backdrop-blur-xl">
            <span className="h-2 w-2 rounded-full bg-[#35d7ff] shadow-[0_0_14px_rgba(53,215,255,0.9)]" />
            <span className="text-sm font-semibold tracking-wide text-[#8edcff]">
              {content.badge}
            </span>
          </div>

          <h2 className="mt-7 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {content.title}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            {content.description}
          </p>
        </div>

        <div className="relative mt-10 lg:mt-14">
          <div className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-gradient-to-r from-transparent via-[#35d7ff]/35 to-transparent lg:block" />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {content.steps.map((step) => (
              <article
                key={step.number}
                className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-[#168cff]/18 bg-gradient-to-br from-[#0b213d]/95 via-[#091a31]/95 to-[#061225]/95 p-6 shadow-[0_26px_80px_rgba(0,0,0,0.26)] transition-all duration-300 hover:-translate-y-2 hover:scale-[1.01] hover:border-[#35d7ff]/40 hover:shadow-[0_30px_90px_rgba(7,135,255,0.18)] sm:p-8"
              >
                <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#0787ff] via-[#29b6ff] to-[#35d7ff] transition-all duration-300 group-hover:scale-x-100 group-hover:shadow-[0_0_20px_rgba(53,215,255,0.55)]" />
                <div className="absolute -right-16 -top-16 h-36 w-36 rounded-full bg-[#0787ff]/10 blur-3xl transition duration-300 group-hover:bg-[#0787ff]/18" />

                <div className="relative z-10 flex items-center justify-between gap-4">
                  <div className="flex h-[60px] w-[60px] items-center justify-center rounded-full border border-[#35d7ff]/30 bg-[#0787ff]/14 text-2xl font-extrabold text-[#8edcff] shadow-[0_0_24px_rgba(7,135,255,0.14)] transition-all duration-300 group-hover:scale-105 group-hover:border-[#35d7ff]/50 group-hover:bg-[#0787ff]/22 group-hover:shadow-[0_0_34px_rgba(7,135,255,0.24)] sm:h-16 sm:w-16">
                    {step.icon}
                  </div>

                  <div className="text-end">
                    <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">
                      {content.stepLabel}
                    </div>
                    <div className="mt-1 text-xl font-extrabold text-[#8edcff]">
                      {step.number}
                    </div>
                  </div>
                </div>

                <h3 className="relative mt-6 text-2xl font-bold tracking-tight text-white transition duration-300 group-hover:text-[#9edcff]">
                  {step.title}
                </h3>

                <p className="relative mt-3 leading-8 text-slate-400">
                  {step.description}
                </p>

                <div className="relative mt-auto pt-6">
                  <div className="rounded-2xl border border-[#168cff]/20 bg-[#0787ff]/10 px-4 py-3 text-sm font-semibold leading-6 text-[#9cddff] shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] transition duration-300 group-hover:border-[#35d7ff]/30 group-hover:bg-[#0787ff]/14">
                    {step.outcome}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="relative mt-12 overflow-hidden rounded-[30px] border border-[#168cff]/22 bg-gradient-to-r from-[#07172b] via-[#0a203b] to-[#07172b] px-6 py-7 shadow-[0_28px_90px_rgba(0,0,0,0.3)] sm:px-10 sm:py-8 lg:mt-16">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(7,135,255,0.15),transparent_55%)]" />
          <div className="relative grid items-center gap-7 lg:grid-cols-[0.8fr_2.2fr]">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#8edcff]">
              {content.outcomesTitle}
            </p>

            <div className="grid gap-5 sm:grid-cols-3">
              {content.outcomes.map((outcome) => (
                <div
                  key={outcome.label}
                  className="border-[#168cff]/18 sm:border-s sm:ps-6"
                >
                  <div className="bg-gradient-to-r from-white to-[#8edcff] bg-clip-text text-2xl font-extrabold text-transparent sm:text-3xl">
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
