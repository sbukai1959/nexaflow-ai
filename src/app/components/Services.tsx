import type { ReactNode } from "react";

type Language = "he" | "en";

type ServicesProps = {
  language?: Language;
};

type Service = {
  icon: ReactNode;
  title: string;
  description: string;
  examples: string[];
};

function AutomationIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-7 w-7"
    >
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
      <path d="m5.6 5.6 2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  );
}

function AgentIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-7 w-7"
    >
      <rect x="5" y="7" width="14" height="11" rx="3" />
      <path d="M9 11h.01M15 11h.01M9 15h6M12 4v3" />
      <circle cx="12" cy="3" r="1" />
    </svg>
  );
}

function IntegrationsIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-7 w-7"
    >
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="6" r="3" />
      <circle cx="18" cy="18" r="3" />
      <path d="m8.7 10.7 6.6-3.4M8.7 13.3l6.6 3.4" />
    </svg>
  );
}

function DashboardIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-7 w-7"
    >
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 17v-4M12 17V8M16 17v-7" />
    </svg>
  );
}

function CustomSolutionIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-7 w-7"
    >
      <path d="M12 3 4 7v5c0 4.5 3.2 7.4 8 9 4.8-1.6 8-4.5 8-9V7l-8-4Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function GrowthIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-7 w-7"
    >
      <path d="M4 19V9M10 19V5M16 19v-7M22 19H2" />
      <path d="m4 8 5-3 5 2 6-4" />
    </svg>
  );
}

const serviceIcons = [
  <AutomationIcon key="automation" />,
  <AgentIcon key="agent" />,
  <IntegrationsIcon key="integrations" />,
  <DashboardIcon key="dashboard" />,
  <CustomSolutionIcon key="custom" />,
  <GrowthIcon key="growth" />,
];

const servicesContent: Record<
  Language,
  {
    badge: string;
    title: string;
    description: string;
    cardLabel: string;
    services: Omit<Service, "icon">[];
  }
> = {
  he: {
    badge: "פתרונות שמייצרים תוצאה עסקית",
    title: "פחות עבודה ידנית. יותר זמן לצמיחה.",
    description:
      "אנחנו מאתרים את המשימות שמעכבות את העסק והופכים אותן לתהליכים אוטומטיים, ברורים ומדידים.",
    cardLabel: "פתרון מותאם לעסק",
    services: [
      {
        title: "אוטומציה לתהליכים עסקיים",
        description:
          "הופכים משימות ידניות וחוזרות לתהליכים אוטומטיים שחוסכים זמן, מצמצמים טעויות ומשפרים את קצב העבודה.",
        examples: ["אישורים", "הצעות מחיר", "חשבוניות", "משימות חוזרות"],
      },
      {
        title: "סוכני AI לעסק",
        description:
          "סוכני AI שעונים ללקוחות, מסייעים לעובדים, מאתרים מידע ומבצעים פעולות באופן אוטומטי.",
        examples: ["שירות לקוחות", "מכירות", "תמיכה פנימית", "מענה 24/7"],
      },
      {
        title: "חיבור בין כל המערכות",
        description:
          "המידע זורם אוטומטית בין המערכות בעסק, ללא הקלדה כפולה וללא העברת נתונים ידנית.",
        examples: ["Monday", "CRM", "WhatsApp", "Outlook ו־ERP"],
      },
      {
        title: "Dashboard ניהולי",
        description:
          "מרכזים את הנתונים החשובים במקום אחד ומציגים תמונת מצב ברורה ועדכנית לקבלת החלטות מהירה.",
        examples: ["ביצועים", "מכירות", "משימות", "מדדי KPI"],
      },
      {
        title: "פתרון מותאם לעסק",
        description:
          "כל מערכת נבנית לפי דרך העבודה, הצרכים והמטרות של העסק — ולא לפי תבנית קבועה מראש.",
        examples: ["אפיון", "פיתוח", "הטמעה", "הדרכת עובדים"],
      },
      {
        title: "תמיכה ושיפור מתמשך",
        description:
          "לאחר העלייה לאוויר אנחנו ממשיכים לנטר, לשפר ולהרחיב את הפתרון בהתאם לצמיחת העסק.",
        examples: ["ניטור", "עדכונים", "אופטימיזציה", "תמיכה שוטפת"],
      },
    ],
  },
  en: {
    badge: "Solutions built for business results",
    title: "Less manual work. More time to grow.",
    description:
      "We identify the tasks slowing your business down and turn them into clear, automated and measurable workflows.",
    cardLabel: "Tailored to your business",
    services: [
      {
        title: "Business Process Automation",
        description:
          "Turn repetitive manual tasks into automated workflows that save time, reduce errors and improve execution.",
        examples: ["Approvals", "Quotes", "Invoices", "Recurring tasks"],
      },
      {
        title: "AI Agents for Business",
        description:
          "AI agents that answer customers, support employees, retrieve information and complete actions automatically.",
        examples: [
          "Customer service",
          "Sales",
          "Internal support",
          "24/7 response",
        ],
      },
      {
        title: "Connected Business Systems",
        description:
          "Move information automatically between your systems without duplicate entry or manual data transfer.",
        examples: ["Monday", "CRM", "WhatsApp", "Outlook and ERP"],
      },
      {
        title: "Management Dashboards",
        description:
          "Bring key business data into one place and gain a clear, real-time view for faster decisions.",
        examples: ["Performance", "Sales", "Tasks", "KPIs"],
      },
      {
        title: "Tailored Business Solutions",
        description:
          "Every solution is designed around your workflows, goals and operational needs — never a fixed template.",
        examples: ["Discovery", "Development", "Deployment", "Team training"],
      },
      {
        title: "Ongoing Support and Improvement",
        description:
          "After launch, we continue monitoring, improving and expanding the solution as your business grows.",
        examples: ["Monitoring", "Updates", "Optimization", "Ongoing support"],
      },
    ],
  },
};

export default function Services({ language = "he" }: ServicesProps) {
  const content = servicesContent[language];
  const isHebrew = language === "he";

  const services: Service[] = content.services.map((service, index) => ({
    ...service,
    icon: serviceIcons[index],
  }));

  return (
    <section
      id="services"
      dir={isHebrew ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-[#04101f] pt-16 pb-24 text-white sm:pt-20 sm:pb-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-px w-full max-w-7xl -translate-x-1/2 bg-gradient-to-r from-transparent via-[#168cff]/30 to-transparent" />
        <div className="absolute -left-40 top-24 h-96 w-96 rounded-full bg-[#0787ff]/10 blur-3xl" />
        <div className="absolute -right-40 bottom-16 h-96 w-96 rounded-full bg-[#35d7ff]/8 blur-3xl" />

        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(41,139,255,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(41,139,255,.055) 1px, transparent 1px)",
            backgroundSize: "58px 58px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-[#168cff]/30 bg-[#0787ff]/10 px-5 py-2 shadow-[0_0_24px_rgba(7,135,255,0.12)] backdrop-blur-xl">
            <span className="h-2 w-2 rounded-full bg-[#35d7ff] shadow-[0_0_12px_rgba(53,215,255,0.8)]" />

            <span className="text-sm font-semibold tracking-wide text-[#7fcfff]">
              {content.badge}
            </span>
          </div>

          <h2 className="mt-7 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {content.title}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            {content.description}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-[#168cff]/16 bg-gradient-to-br from-[#0a1a31]/95 to-[#061225]/95 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.22)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#35d7ff]/35 hover:shadow-[0_28px_80px_rgba(7,135,255,0.16)] sm:p-8"
            >
              <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#0787ff] to-[#35d7ff] shadow-[0_0_18px_rgba(53,215,255,0.55)] transition-transform duration-300 group-hover:scale-x-100" />

              <div className="relative flex items-start justify-between gap-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#168cff]/24 bg-[#0787ff]/12 text-[#7fdcff] shadow-[0_0_18px_rgba(7,135,255,0.12)] transition-all duration-300 group-hover:scale-110 group-hover:border-[#35d7ff]/40 group-hover:bg-[#0787ff]/20 group-hover:shadow-[0_0_36px_rgba(53,215,255,0.28)]">
                  {service.icon}
                </div>

                <span
                  className="text-sm font-semibold tracking-[0.2em] text-slate-600 transition 
                
                group-hover:text-slate-400"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="relative mt-6 text-2xl font-bold tracking-tight text-white transition duration-300 group-hover:text-[#9edcff]">
                {service.title}
              </h3>

              <p className="relative mt-3 text-base leading-8 text-slate-400">
                {service.description}
              </p>

              <div className="relative mt-5 flex flex-wrap gap-2">
                {service.examples.map((example) => (
                  <span
                    key={example}
                    className="rounded-full border border-[#168cff]/18 bg-white/[0.035] px-3 py-1.5 text-xs font-semibold text-slate-300 transition duration-200 group-hover:border-[#35d7ff]/25 group-hover:bg-[#0787ff]/8"
                  >
                    {example}
                  </span>
                ))}
              </div>

              <div className="relative mt-auto flex items-center gap-3 pt-6 text-sm font-semibold text-[#7fcfff]">
                <span className="h-px w-8 bg-gradient-to-r from-[#0787ff] to-[#35d7ff]/50 transition-all duration-300 group-hover:w-12" />
                <span>{content.cardLabel}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
