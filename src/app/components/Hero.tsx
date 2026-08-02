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
    title1: "רוצים לבצע יותר עבודה",
    title2: "בפחות זמן — בלי להגדיל את הצוות?",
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

function HeroBackground() {
  const particles = [
    { left: "8%", top: "18%", size: 3, delay: "0s", duration: "8s" },
    { left: "18%", top: "66%", size: 2, delay: "1.2s", duration: "10s" },
    { left: "32%", top: "28%", size: 2, delay: "2.4s", duration: "9s" },
    { left: "46%", top: "76%", size: 3, delay: "0.8s", duration: "11s" },
    { left: "61%", top: "20%", size: 2, delay: "3s", duration: "8.5s" },
    { left: "74%", top: "58%", size: 3, delay: "1.8s", duration: "10.5s" },
    { left: "88%", top: "30%", size: 2, delay: "0.4s", duration: "9.5s" },
    { left: "94%", top: "72%", size: 2, delay: "2.8s", duration: "12s" },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute left-[-12rem] top-[-10rem] h-[34rem] w-[34rem] rounded-full bg-[#0787ff]/18 blur-[120px]" />
      <div className="absolute right-[-10rem] top-[6rem] h-[32rem] w-[32rem] rounded-full bg-[#35d7ff]/12 blur-[130px]" />
      <div className="absolute left-1/2 top-[22%] h-[22rem] w-[34rem] -translate-x-1/2 rounded-full bg-[#0787ff]/8 blur-[110px]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#04101f] to-transparent" />

      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(41,139,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(41,139,255,.07) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,.85), rgba(0,0,0,.15))",
        }}
      />

      <svg
        viewBox="0 0 1400 700"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-[8%] h-[72%] w-full opacity-50"
      >
        <defs>
          <linearGradient id="heroWaveGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0787ff" stopOpacity="0" />
            <stop offset="22%" stopColor="#0787ff" stopOpacity="0.35" />
            <stop offset="52%" stopColor="#35d7ff" stopOpacity="0.85" />
            <stop offset="78%" stopColor="#0787ff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0787ff" stopOpacity="0" />
          </linearGradient>

          <filter
            id="heroWaveGlow"
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
          >
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g
          filter="url(#heroWaveGlow)"
          fill="none"
          stroke="url(#heroWaveGradient)"
          strokeLinecap="round"
        >
          {Array.from({ length: 14 }, (_, index) => {
            const offset = index * 18;

            return (
              <path
                key={index}
                d={`M-80 ${220 + offset}
                    C 180 ${80 + offset},
                      350 ${360 + offset},
                      610 ${205 + offset}
                    S 1050 ${70 + offset},
                      1480 ${215 + offset}`}
                strokeWidth={index % 4 === 0 ? 1.5 : 1}
                opacity={Math.max(0.14, 0.82 - index * 0.04)}
                className="hero-wave-path"
                style={{
                  animationDelay: `${index * -0.22}s`,
                }}
              />
            );
          })}
        </g>
      </svg>

      {particles.map((particle, index) => (
        <span
          key={index}
          className="hero-particle absolute rounded-full bg-[#8edcff] shadow-[0_0_14px_rgba(53,215,255,0.8)]"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            animationDelay: particle.delay,
            animationDuration: particle.duration,
          }}
        />
      ))}

      <div className="absolute left-[8%] top-[34%] h-px w-[38%] rotate-[-10deg] bg-gradient-to-r from-transparent via-[#0787ff]/45 to-transparent blur-[1px]" />
      <div className="absolute right-[4%] top-[58%] h-px w-[42%] rotate-[8deg] bg-gradient-to-r from-transparent via-[#35d7ff]/35 to-transparent blur-[1px]" />
    </div>
  );
}

function WorkflowStepIcon({
  index,
  fallback,
}: {
  index: number;
  fallback: string;
}) {
  const commonProps = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className: "h-5 w-5",
  };

  if (index === 0) {
    return (
      <svg {...commonProps}>
        <path d="M4 6h16v12H4z" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    );
  }

  if (index === 1) {
    return (
      <svg {...commonProps}>
        <rect x="5" y="7" width="14" height="11" rx="3" />
        <path d="M9 11h.01M15 11h.01M9 15h6M12 4v3" />
        <circle cx="12" cy="3" r="1" />
      </svg>
    );
  }

  if (index === 2) {
    return (
      <svg {...commonProps}>
        <path d="M7 7h10v10H7z" />
        <path d="M4 12h3M17 12h3M12 4v3M12 17v3" />
      </svg>
    );
  }

  if (index === 3) {
    return (
      <svg {...commonProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12 2.5 2.5L16 9" />
      </svg>
    );
  }

  return <span className="text-sm font-extrabold">{fallback}</span>;
}

export default function Hero(props: HeroProps) {
  const { language, stats, workflow, steps } = props;

  const isHebrew = language === "he";
  const content = heroCopy[language];

  return (
    <section className="relative overflow-hidden bg-[#020817] pt-20 text-white">
      <HeroBackground />

      <div
        className={`relative mx-auto grid min-h-[calc(100vh-64px)] max-w-7xl items-center gap-12 px-5 pb-14 pt-10 sm:min-h-[calc(100vh-80px)] sm:gap-16 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20 ${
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

          <h1 className="mt-7 max-w-4xl text-[46px] font-extrabold leading-[1.05] tracking-[-0.035em] text-white sm:text-6xl lg:text-7xl">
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

          <div className="group relative overflow-hidden rounded-[2rem] border border-[#168cff]/20 bg-[#061225]/92 p-5 shadow-[0_32px_100px_rgba(0,0,0,0.42)] backdrop-blur-2xl transition duration-500 hover:border-[#35d7ff]/35 hover:shadow-[0_36px_110px_rgba(7,135,255,0.16)] sm:p-7">
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.025] to-transparent" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0787ff]/8 via-transparent to-[#35d7ff]/8 opacity-0 transition duration-500 group-hover:opacity-100" />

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
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#168cff]/20 bg-[#0787ff]/12 font-extrabold text-[#7fdcff] shadow-[0_0_18px_rgba(7,135,255,0.10)] transition duration-300 group-hover:border-[#35d7ff]/35 group-hover:bg-[#0787ff]/18 group-hover:shadow-[0_0_26px_rgba(7,135,255,0.22)]">
                    <WorkflowStepIcon index={index} fallback={step.icon} />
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
                <div className="hero-flow-bar h-full w-full rounded-full bg-gradient-to-r from-[#0787ff] via-[#35d7ff] to-[#0787ff] bg-[length:200%_100%] shadow-[0_0_18px_rgba(53,215,255,0.32)]" />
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

      <style>{`
        @keyframes heroFlow {
          0% {
            background-position: 0% 50%;
          }

          100% {
            background-position: 200% 50%;
          }
        }

        .hero-flow-bar {
          animation: heroFlow 3s linear infinite;
        }

        @keyframes heroWaveDrift {
          0%,
          100% {
            transform: translateX(-14px);
          }

          50% {
            transform: translateX(14px);
          }
        }

        @keyframes heroParticleFloat {
          0%,
          100% {
            transform: translate3d(0, 0, 0);
            opacity: 0.25;
          }

          50% {
            transform: translate3d(10px, -18px, 0);
            opacity: 0.85;
          }
        }

        .hero-wave-path {
          animation: heroWaveDrift 9s ease-in-out infinite;
          transform-origin: center;
        }

        .hero-particle {
          animation-name: heroParticleFloat;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-flow-bar,
          .hero-wave-path,
          .hero-particle {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
