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
    <section className="relative overflow-hidden bg-[#020817] pt-20 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-12rem] top-[-10rem] h-[34rem] w-[34rem] rounded-full bg-[#0787ff]/15 blur-[120px]" />
        <div className="absolute right-[-10rem] top-[6rem] h-[32rem] w-[32rem] rounded-full bg-[#35d7ff]/10 blur-[130px]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#04101f] to-transparent" />

        <div
          className="absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(41,139,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(41,139,255,.08) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div className="absolute left-[8%] top-[34%] h-px w-[38%] rotate-[-10deg] bg-gradient-to-r from-transparent via-[#0787ff]/50 to-transparent blur-[1px]" />
        <div className="absolute right-[4%] top-[58%] h-px w-[42%] rotate-[8deg] bg-gradient-to-r from-transparent via-[#35d7ff]/40 to-transparent blur-[1px]" />
      </div>

      <div
        className={`relative mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-16 px-5 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20 ${
          isHebrew ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div>
          <div className="inline-flex items-center gap-3 rounded-full border border-[#0787ff]/35 bg-[#0787ff]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#7fcfff] shadow-[0_0_24px_rgba(7,135,255,0.12)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#35d7ff] opacity-40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#35d7ff]" />
            </span>

            {content.badge}
          </div>

          <h1 className="mt-7 max-w-4xl text-5xl font-extrabold leading-[1.05] tracking-[-0.035em] text-white sm:text-6xl lg:text-7xl">
            <span className="block">{content.title1}</span>
            <span className="mt-2 block bg-gradient-to-r from-[#0787ff] via-[#27b5ff] to-[#35d7ff] bg-clip-text text-transparent">
              {content.title2}
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg font-normal leading-8 text-slate-300 sm:text-xl">
            {content.description}
          </p>

          <div className="mt-5 flex max-w-2xl items-start gap-3 rounded-2xl border border-[#168cff]/20 bg-white/[0.035] px-4 py-4 text-sm font-medium leading-6 text-slate-300 backdrop-blur-xl sm:text-base">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#35d7ff]/25 bg-[#0787ff]/15 text-sm font-bold text-[#7fdcff]">
              ✓
            </span>
            <span>{content.audience}</span>
          </div>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="https://wa.me/972544777277"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#0787ff] to-[#0567d8] px-8 py-4 font-bold !text-white shadow-[0_18px_50px_rgba(7,135,255,0.24)] transition duration-300 hover:-translate-y-1 hover:from-[#159cff] hover:to-[#0787ff] hover:shadow-[0_20px_60px_rgba(7,135,255,0.34)]"
            >
              {content.primary}
            </a>

            <a
              href="#services"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-[#168cff]/35 bg-white/[0.035] px-8 py-4 font-semibold !text-white shadow-sm backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#35d7ff]/60 hover:bg-[#0b1f3a]"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#168cff]/25 bg-[#0787ff]/15 text-xs !text-white">
                ↓
              </span>

              <span className="!text-white">{content.secondary}</span>
            </a>
          </div>

          <div className="mt-12 grid max-w-2xl grid-cols-3 gap-4 border-t border-[#168cff]/15 pt-7">
            <div>
              <div className="text-2xl font-extrabold text-white sm:text-3xl">
                24/7
              </div>
              <div className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">
                {stats.operations}
              </div>
            </div>

            <div>
              <div className="text-2xl font-extrabold text-white sm:text-3xl">
                AI
              </div>
              <div className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">
                {stats.decisions}
              </div>
            </div>

            <div>
              <div className="text-2xl font-extrabold text-white sm:text-3xl">
                360°
              </div>
              <div className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">
                {stats.visibility}
              </div>
            </div>
          </div>
        </div>

        <div id="demo" className="relative">
          <div className="absolute -inset-8 rounded-[3rem] bg-[#0787ff]/12 blur-3xl" />

          <div className="relative overflow-hidden rounded-[2rem] border border-[#168cff]/20 bg-[#061225]/92 p-5 shadow-[0_32px_100px_rgba(0,0,0,0.42)] backdrop-blur-2xl sm:p-7">
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.025] to-transparent" />

            <div className="relative flex items-center justify-between border-b border-[#168cff]/15 pb-5">
              <div>
                <div className="font-bold text-white">{workflow.title}</div>
                <div className="mt-1 text-xs text-slate-400">
                  {workflow.subtitle}
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                {workflow.online}
              </div>
            </div>

            <div className="relative mt-6 space-y-3">
              {steps.map((step, index) => (
                <div
                  key={step.title}
                  className="group relative flex items-center gap-4 rounded-2xl border border-[#168cff]/14 bg-white/[0.035] p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#35d7ff]/30 hover:bg-[#0a1a31] hover:shadow-[0_14px_40px_rgba(0,0,0,0.18)]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#168cff]/20 bg-[#0787ff]/12 font-extrabold text-[#7fdcff]">
                    {step.icon}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="font-bold text-white">{step.title}</div>
                    <div className="mt-1 text-sm text-slate-400">
                      {step.description}
                    </div>
                  </div>

                  <div className="rounded-full border border-emerald-400/15 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                    {step.status}
                  </div>

                  {index < steps.length - 1 && (
                    <div className="absolute bottom-[-13px] start-[37px] h-3 w-px bg-gradient-to-b from-[#35d7ff]/35 to-transparent" />
                  )}
                </div>
              ))}
            </div>

            <div className="relative mt-6 rounded-2xl border border-[#168cff]/20 bg-[#0787ff]/10 p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-300">{workflow.completed}</span>
                <span className="font-bold text-[#7fdcff]">
                  {workflow.seconds}
                </span>
              </div>

              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-full animate-pulse rounded-full bg-gradient-to-r from-[#0787ff] to-[#35d7ff]" />
              </div>
            </div>

            <div className="relative mt-5 grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-[#168cff]/14 bg-white/[0.035] p-3 text-center">
                <div className="text-lg font-extrabold text-[#7fdcff]">28</div>
                <div className="mt-1 text-[11px] text-slate-400">
                  {workflow.leads}
                </div>
              </div>

              <div className="rounded-xl border border-[#168cff]/14 bg-white/[0.035] p-3 text-center">
                <div className="text-lg font-extrabold text-[#7fdcff]">97%</div>
                <div className="mt-1 text-[11px] text-slate-400">
                  {workflow.success}
                </div>
              </div>

              <div className="rounded-xl border border-[#168cff]/14 bg-white/[0.035] p-3 text-center">
                <div className="text-lg font-extrabold text-[#7fdcff]">42h</div>
                <div className="mt-1 text-[11px] text-slate-400">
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
