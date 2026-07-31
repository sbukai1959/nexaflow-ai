type Language = "he" | "en";

type HeroStep = {
  icon: string;
  title: string;
  description: string;
  status: string;
};

type HeroProps = {
  language: Language;
  title1: string;
  title2: string;
  description: string;
  primary: string;
  secondary: string;
  stats: {
    operations: string;
    decisions: string;
    visibility: string;
  };
  workflow: {
    title: string;
    subtitle: string;
    online: string;
    completed: string;
    seconds: string;
    leads: string;
    success: string;
    saved: string;
  };
  steps: readonly HeroStep[];
};

const heroCopy = {
  he: {
    badge: "אוטומציה עסקית מבוססת AI",
    title1: "חוסכים לעסק שעות עבודה",
    title2: "בכל שבוע",
    description:
      "אנחנו מחברים בין המערכות, העובדים והתהליכים בעסק כדי לצמצם עבודה ידנית, להפחית טעויות ולשפר את המכירות והתפעול.",
    audience:
      "מתאים לחברות שירות, תעשייה, מסחר, לוגיסטיקה, יבוא, ייצור ומשרדים מקצועיים.",
    primary: "קבלו ייעוץ ראשוני",
    secondary: "צפו בפתרונות",
  },
  en: {
    badge: "AI-powered business automation",
    title1: "Save hours of manual work",
    title2: "every single week",
    description:
      "We connect your systems, people and business processes to reduce manual work, prevent errors and improve sales and operations.",
    audience:
      "Built for service companies, industry, commerce, logistics, importers, manufacturers and professional firms.",
    primary: "Get a free consultation",
    secondary: "Explore solutions",
  },
};

export default function Hero(props: HeroProps) {
  const { language, stats, workflow, steps } = props;

  const isHebrew = language === "he";
  const content = heroCopy[language];

  return (
    <section className="relative overflow-hidden bg-white pt-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-10rem] top-[-8rem] h-[30rem] w-[30rem] rounded-full bg-[#247cc9]/8 blur-[120px]" />
        <div className="absolute right-[-8rem] top-[8rem] h-[28rem] w-[28rem] rounded-full bg-[#55a3df]/10 blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#f5f7fa] to-transparent" />

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(16,36,58,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(16,36,58,.18) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div
        className={`relative mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-16 px-5 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20 ${
          isHebrew ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div>
          <div className="inline-flex items-center gap-3 rounded-full border border-[#247cc9]/20 bg-[#247cc9]/8 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#247cc9]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#247cc9] opacity-40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#247cc9]" />
            </span>

            {content.badge}
          </div>

          <h1 className="mt-7 max-w-4xl text-5xl font-extrabold leading-[1.05] tracking-[-0.035em] text-[#10243a] sm:text-6xl lg:text-7xl">
            <span className="block">{content.title1}</span>
            <span className="mt-2 block text-[#247cc9]">{content.title2}</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg font-normal leading-8 text-slate-600 sm:text-xl">
            {content.description}
          </p>

          <div className="mt-5 flex max-w-2xl items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm font-medium leading-6 text-slate-700 sm:text-base">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e8f3fb] text-sm font-bold text-[#247cc9]">
              ✓
            </span>
            <span>{content.audience}</span>
          </div>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="https://wa.me/972544777277"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#247cc9] px-8 py-4 font-bold text-white !text-white shadow-[0_15px_40px_rgba(36,124,201,0.2)] transition duration-300 hover:-translate-y-1 hover:bg-[#1f6fb5]"
            >
              {content.primary}
            </a>

            <a
              href="#services"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-slate-300 bg-white px-8 py-4 font-semibold text-[#10243a] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#247cc9]/40 hover:bg-[#f7f9fc]"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e8f3fb] text-xs text-[#247cc9]">
                ↓
              </span>
              {content.secondary}
            </a>
          </div>

          <div className="mt-12 grid max-w-2xl grid-cols-3 gap-4 border-t border-slate-200 pt-7">
            <div>
              <div className="text-2xl font-extrabold text-[#10243a] sm:text-3xl">
                24/7
              </div>
              <div className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
                {stats.operations}
              </div>
            </div>

            <div>
              <div className="text-2xl font-extrabold text-[#10243a] sm:text-3xl">
                AI
              </div>
              <div className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
                {stats.decisions}
              </div>
            </div>

            <div>
              <div className="text-2xl font-extrabold text-[#10243a] sm:text-3xl">
                360°
              </div>
              <div className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
                {stats.visibility}
              </div>
            </div>
          </div>
        </div>

        <div id="demo" className="relative">
          <div className="absolute -inset-8 rounded-[3rem] bg-[#247cc9]/8 blur-3xl" />

          <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-5 shadow-[0_28px_80px_rgba(16,36,58,0.12)] sm:p-7">
            <div className="flex items-center justify-between border-b border-slate-200 pb-5">
              <div>
                <div className="font-bold text-[#10243a]">{workflow.title}</div>
                <div className="mt-1 text-xs text-slate-500">
                  {workflow.subtitle}
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                {workflow.online}
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {steps.map((step, index) => (
                <div
                  key={step.title}
                  className="group relative flex items-center gap-4 rounded-2xl border border-slate-200 bg-[#f7f9fc] p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#247cc9]/30 hover:bg-white hover:shadow-md"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#247cc9]/20 bg-[#e8f3fb] font-extrabold text-[#247cc9]">
                    {step.icon}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="font-bold text-[#10243a]">{step.title}</div>
                    <div className="mt-1 text-sm text-slate-500">
                      {step.description}
                    </div>
                  </div>

                  <div className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    {step.status}
                  </div>

                  {index < steps.length - 1 && (
                    <div className="absolute bottom-[-13px] start-[37px] h-3 w-px bg-gradient-to-b from-[#247cc9]/40 to-transparent" />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-[#247cc9]/20 bg-[#e8f3fb] p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">{workflow.completed}</span>
                <span className="font-bold text-[#247cc9]">
                  {workflow.seconds}
                </span>
              </div>

              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white">
                <div className="h-full w-full animate-pulse rounded-full bg-[#247cc9]" />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-slate-200 bg-white p-3 text-center shadow-sm">
                <div className="text-lg font-extrabold text-[#247cc9]">28</div>
                <div className="mt-1 text-[11px] text-slate-500">
                  {workflow.leads}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-3 text-center shadow-sm">
                <div className="text-lg font-extrabold text-[#247cc9]">97%</div>
                <div className="mt-1 text-[11px] text-slate-500">
                  {workflow.success}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-3 text-center shadow-sm">
                <div className="text-lg font-extrabold text-[#247cc9]">42h</div>
                <div className="mt-1 text-[11px] text-slate-500">
                  {workflow.saved}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
