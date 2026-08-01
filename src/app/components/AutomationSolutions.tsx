import type { ReactNode } from "react";

type Language = "he" | "en";

type AutomationSolutionsProps = {
  language: Language;
};

type Solution = {
  title: string;
  description: string;
  label: string;
  examples: string[];
  icon: ReactNode;
};

const content = {
  he: {
    badge: "פתרונות לפי סוג עסק",
    title: "איך NexaFlow יכולה לעזור לעסק שלכם?",
    description:
      "כל עסק עובד אחרת. לכן אנחנו בונים פתרונות שמותאמים לתהליכים, לצוותים ולמטרות שלכם — ולא תבנית קבועה מראש.",
    cardLabel: "דוגמאות לתהליכים",
    solutions: [
      {
        title: "מפעלים ותעשייה",
        description:
          "אוטומציה של הזמנות, רכש, בקרת ייצור, דוחות והתראות כדי לצמצם עיכובים ולשפר את השליטה בתפעול.",
        label: "Industry & Manufacturing",
        examples: ["הזמנות", "רכש", "דוחות ייצור", "התראות חריגה"],
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <path d="M3 21V9l6 3V8l6 3V4h6v17H3Z" />
            <path d="M7 17h2M12 17h2M17 17h2" />
          </svg>
        ),
      },
      {
        title: "לוגיסטיקה והפצה",
        description:
          "ניהול משלוחים, הקצאת משימות, מעקב בזמן אמת ועדכונים אוטומטיים ללקוחות ולצוותים.",
        label: "Logistics & Delivery",
        examples: ["מעקב משלוחים", "הקצאת משימות", "סטטוסים", "התראות"],
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z" />
            <circle cx="7" cy="18" r="2" />
            <circle cx="18" cy="18" r="2" />
          </svg>
        ),
      },
      {
        title: "חברות שירות",
        description:
          "קליטת לידים, יצירת הצעות מחיר, תיאום פגישות ופולו־אפ אוטומטי שמקצר את זמן התגובה ומגדיל סיכויי סגירה.",
        label: "Service Companies",
        examples: ["קליטת לידים", "הצעות מחיר", "תיאום פגישות", "פולו־אפ"],
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <circle cx="8" cy="8" r="3" />
            <path d="M3.5 19c.7-3.4 2.8-5 5.5-5s4.8 1.6 5.5 5" />
            <path d="M16 7h5M16 11h4M16 15h3" />
          </svg>
        ),
      },
      {
        title: "מסחר ויבוא",
        description:
          "חיבור בין מלאי, ספקים, הזמנות ומסמכים כדי לשפר את זרימת המידע ולמנוע עבודה כפולה.",
        label: "Commerce & Import",
        examples: ["ניהול מלאי", "ספקים", "הזמנות", "מסמכי יבוא"],
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <path d="M4 8h16l-1 12H5L4 8Z" />
            <path d="M8 8a4 4 0 0 1 8 0M8 12h.01M16 12h.01" />
          </svg>
        ),
      },
      {
        title: "משרדים מקצועיים",
        description:
          "ניהול לקוחות, מסמכים, משימות, תזכורות וחיובים בתהליך מסודר שמפחית עומס אדמיניסטרטיבי.",
        label: "Professional Services",
        examples: ["ניהול לקוחות", "מסמכים", "תזכורות", "חיובים"],
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <rect x="4" y="3" width="16" height="18" rx="2" />
            <path d="M8 8h8M8 12h8M8 16h5" />
          </svg>
        ),
      },
      {
        title: "צוותי מכירות",
        description:
          "חלוקת לידים, מעקב הזדמנויות, הודעות WhatsApp ודוחות ביצועים שמסייעים לצוות לסגור יותר עסקאות.",
        label: "Sales Teams",
        examples: ["חלוקת לידים", "CRM", "WhatsApp", "דוחות ביצועים"],
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <path d="M4 19V9M10 19V5M16 19v-7M22 19H2" />
            <path d="m4 8 5-3 5 2 6-4" />
          </svg>
        ),
      },
    ] as Solution[],
  },

  en: {
    badge: "Solutions by business type",
    title: "How can NexaFlow help your business?",
    description:
      "Every business works differently. That is why we build solutions around your processes, teams and goals — never a fixed template.",
    cardLabel: "Example workflows",
    solutions: [
      {
        title: "Industry and Manufacturing",
        description:
          "Automate orders, purchasing, production control, reports and alerts to reduce delays and improve operational visibility.",
        label: "Industry & Manufacturing",
        examples: [
          "Orders",
          "Purchasing",
          "Production reports",
          "Exception alerts",
        ],
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <path d="M3 21V9l6 3V8l6 3V4h6v17H3Z" />
            <path d="M7 17h2M12 17h2M17 17h2" />
          </svg>
        ),
      },
      {
        title: "Logistics and Distribution",
        description:
          "Manage deliveries, assign tasks, track progress in real time and send automatic updates to customers and teams.",
        label: "Logistics & Delivery",
        examples: [
          "Shipment tracking",
          "Task assignment",
          "Statuses",
          "Alerts",
        ],
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z" />
            <circle cx="7" cy="18" r="2" />
            <circle cx="18" cy="18" r="2" />
          </svg>
        ),
      },
      {
        title: "Service Companies",
        description:
          "Capture leads, create quotes, schedule meetings and automate follow-ups to improve response time and conversion.",
        label: "Service Companies",
        examples: ["Lead capture", "Quotes", "Scheduling", "Follow-ups"],
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <circle cx="8" cy="8" r="3" />
            <path d="M3.5 19c.7-3.4 2.8-5 5.5-5s4.8 1.6 5.5 5" />
            <path d="M16 7h5M16 11h4M16 15h3" />
          </svg>
        ),
      },
      {
        title: "Commerce and Import",
        description:
          "Connect inventory, suppliers, orders and documents to improve information flow and eliminate duplicate work.",
        label: "Commerce & Import",
        examples: ["Inventory", "Suppliers", "Orders", "Import documents"],
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <path d="M4 8h16l-1 12H5L4 8Z" />
            <path d="M8 8a4 4 0 0 1 8 0M8 12h.01M16 12h.01" />
          </svg>
        ),
      },
      {
        title: "Professional Firms",
        description:
          "Manage clients, documents, tasks, reminders and billing through a clear process that reduces administrative workload.",
        label: "Professional Services",
        examples: ["Client management", "Documents", "Reminders", "Billing"],
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <rect x="4" y="3" width="16" height="18" rx="2" />
            <path d="M8 8h8M8 12h8M8 16h5" />
          </svg>
        ),
      },
      {
        title: "Sales Teams",
        description:
          "Assign leads, track opportunities, automate WhatsApp communication and monitor performance to close more deals.",
        label: "Sales Teams",
        examples: ["Lead routing", "CRM", "WhatsApp", "Performance reports"],
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <path d="M4 19V9M10 19V5M16 19v-7M22 19H2" />
            <path d="m4 8 5-3 5 2 6-4" />
          </svg>
        ),
      },
    ] as Solution[],
  },
};

export default function AutomationSolutions({
  language,
}: AutomationSolutionsProps) {
  const text = content[language];
  const isHebrew = language === "he";

  return (
    <section
      id="automation-solutions"
      dir={isHebrew ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-[#0b1b30] pt-16 pb-24 text-white sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#35d7ff]/35 to-transparent" />
        <div className="absolute -left-48 top-24 h-[30rem] w-[30rem] rounded-full bg-[#0787ff]/12 blur-[120px]" />
        <div className="absolute -right-48 bottom-0 h-[30rem] w-[30rem] rounded-full bg-[#35d7ff]/10 blur-[120px]" />
        <div className="absolute left-[8%] top-[28%] h-px w-[42%] rotate-[-8deg] bg-gradient-to-r from-transparent via-[#0787ff]/45 to-transparent blur-[1px]" />
        <div className="absolute right-[4%] top-[62%] h-px w-[44%] rotate-[8deg] bg-gradient-to-r from-transparent via-[#35d7ff]/35 to-transparent blur-[1px]" />
        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(41,139,255,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(41,139,255,.055) 1px, transparent 1px)",
            backgroundSize: "58px 58px",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-[#35d7ff]/25 bg-[#0787ff]/10 px-5 py-2 shadow-[0_0_24px_rgba(7,135,255,0.14)] backdrop-blur-xl">
            <span className="h-2 w-2 rounded-full bg-[#35d7ff] shadow-[0_0_14px_rgba(53,215,255,0.9)]" />

            <span className="text-sm font-semibold tracking-wide text-[#8edcff]">
              {text.badge}
            </span>
          </div>

          <h2 className="mt-7 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {text.title.split("NexaFlow")[0]}
            <span className="bg-gradient-to-r from-[#0787ff] via-[#29b6ff] to-[#35d7ff] bg-clip-text text-transparent">
              NexaFlow
            </span>
            {text.title.split("NexaFlow")[1]}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            {text.description}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {text.solutions.map((solution, index) => (
            <article
              key={solution.title}
              className="group relative flex min-h-[330px] flex-col overflow-hidden rounded-[28px] border border-[#168cff]/20 bg-gradient-to-br from-[#0b213d]/95 via-[#091a31]/95 to-[#061225]/95 p-6 shadow-[0_26px_80px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-2 hover:scale-[1.01] hover:border-[#35d7ff]/45 hover:shadow-[0_30px_90px_rgba(7,135,255,0.2)] sm:min-h-[360px] sm:p-10"
            >
              <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#0787ff] via-[#29b6ff] to-[#35d7ff] transition-all duration-300 group-hover:scale-x-100 group-hover:shadow-[0_0_20px_rgba(53,215,255,0.55)]" />

              <div className="absolute -right-16 -top-16 h-36 w-36 rounded-full bg-[#0787ff]/10 blur-3xl transition duration-300 group-hover:bg-[#0787ff]/18" />
              <div className="relative flex items-start justify-between gap-6">
                <div className="flex h-[72px] w-[72px] items-center justify-center rounded-2xl border border-[#168cff]/28 bg-[#0787ff]/12 text-[#8edcff] shadow-[0_0_24px_rgba(7,135,255,0.12)] transition-all duration-300 group-hover:scale-105 group-hover:border-[#35d7ff]/45 group-hover:bg-[#0787ff]/20 group-hover:shadow-[0_0_38px_rgba(53,215,255,0.28)]">
                  {solution.icon}
                </div>

                <span className="text-sm font-semibold tracking-[0.18em] text-[#5fbcff]/75 transition duration-300 group-hover:text-[#8edcff]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <p className="relative mt-6 text-xs font-bold uppercase tracking-[0.16em] text-[#8edcff]">
                {solution.label}
              </p>

              <h3 className="relative mt-2 text-2xl font-bold tracking-tight text-white transition duration-300 group-hover:text-[#9edcff]">
                {solution.title}
              </h3>

              <p className="relative mt-3 leading-8 text-slate-400">
                {solution.description}
              </p>

              <div className="mt-5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                  {text.cardLabel}
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {solution.examples.map((example) => (
                    <span
                      key={example}
                      className="rounded-full border border-[#168cff]/20 bg-white/[0.035] px-3 py-1.5 text-xs font-semibold text-slate-300 transition duration-200 hover:border-[#35d7ff]/40 hover:bg-[#0787ff]/14 hover:text-white group-hover:border-[#35d7ff]/30 group-hover:bg-[#0787ff]/12 group-hover:text-white"
                    >
                      {example}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-auto pt-6">
                <div className="h-px w-full bg-gradient-to-r from-[#0787ff]/50 via-[#35d7ff]/20 to-transparent" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
