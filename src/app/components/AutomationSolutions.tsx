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
      className="relative overflow-hidden bg-slate-50 py-24 sm:py-28 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-[#247cc9]/20 bg-white px-5 py-2 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#ef4036]" />

            <span className="text-sm font-semibold tracking-wide text-[#247cc9]">
              {text.badge}
            </span>
          </div>

          <h2 className="mt-7 text-4xl font-extrabold tracking-tight text-[#10243a] sm:text-5xl lg:text-6xl">
            {text.title}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            {text.description}
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {text.solutions.map((solution, index) => (
            <article
              key={solution.title}
              className="group relative flex min-h-[360px] flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#247cc9]/40 hover:shadow-[0_24px_70px_rgba(16,36,58,0.10)] sm:p-10"
            >
              <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#247cc9] transition-transform duration-300 group-hover:scale-x-100" />

              <div className="flex items-start justify-between gap-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#247cc9]/15 bg-[#247cc9]/5 text-[#247cc9] transition duration-300 group-hover:border-[#247cc9]/30 group-hover:bg-[#247cc9] group-hover:text-white">
                  {solution.icon}
                </div>

                <span className="text-sm font-semibold tracking-[0.18em] text-slate-300">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <p className="mt-8 text-xs font-bold uppercase tracking-[0.16em] text-[#247cc9]">
                {solution.label}
              </p>

              <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#10243a]">
                {solution.title}
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                {solution.description}
              </p>

              <div className="mt-6">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">
                  {text.cardLabel}
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {solution.examples.map((example) => (
                    <span
                      key={example}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600"
                    >
                      {example}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-auto pt-8">
                <div className="h-px w-full bg-gradient-to-r from-[#247cc9]/35 via-slate-200 to-transparent" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
