import type { ReactNode } from "react";

type Language = "he" | "en";

type AutomationSolutionsProps = {
  language: Language;
};

type Solution = {
  title: string;
  description: string;
  label: string;
  icon: ReactNode;
};

const content = {
  he: {
    badge: "פתרונות אוטומציה",
    title: "מחברים את כל חלקי העסק למערכת אחת חכמה",
    description:
      "אנחנו משלבים בינה מלאכותית, מערכות ניהול, תקשורת ונתונים כדי ליצור תהליכים מהירים, מדויקים ואוטומטיים.",
    learnMore: "למידע נוסף",
    solutions: [
      {
        title: "סוכני AI",
        description:
          "סוכנים חכמים שמבצעים משימות, מנתחים מידע, עונים ללקוחות ומפעילים תהליכים עסקיים.",
        label: "Artificial Intelligence",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <rect x="5" y="6" width="14" height="12" rx="3" />
            <path d="M9 10h.01M15 10h.01M9 14h6M12 3v3M3 12h2M19 12h2" />
          </svg>
        ),
      },
      {
        title: "Monday.com",
        description:
          "מערכות ניהול מותאמות אישית למכירות, תפעול, פרויקטים, שירות לקוחות ובקרה.",
        label: "Work Management",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <rect x="3" y="4" width="18" height="16" rx="3" />
            <path d="M8 8h8M8 12h5M8 16h7" />
          </svg>
        ),
      },
      {
        title: "Make ו־n8n",
        description:
          "חיבור בין מערכות, שירותים ומאגרי מידע ללא עבודה ידנית וללא הקלדות כפולות.",
        label: "Workflow Automation",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <circle cx="6" cy="6" r="2.5" />
            <circle cx="18" cy="6" r="2.5" />
            <circle cx="12" cy="18" r="2.5" />
            <path d="M8.5 6h7M7.5 8l3.2 7.6M16.5 8l-3.2 7.6" />
          </svg>
        ),
      },
      {
        title: "CRM וניהול לידים",
        description:
          "קליטת לידים, חלוקה לאנשי מכירות, מעקב, תזכורות והודעות אוטומטיות ללקוחות.",
        label: "Sales Automation",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <circle cx="9" cy="8" r="3" />
            <path d="M3.5 19c.6-3.2 2.5-5 5.5-5s4.9 1.8 5.5 5" />
            <path d="M16 8h5M18.5 5.5v5" />
          </svg>
        ),
      },
      {
        title: "WhatsApp ואימייל",
        description:
          "תקשורת אוטומטית עם לקוחות, עדכוני סטטוס, תזכורות, אישורים ומענה ראשוני.",
        label: "Business Communication",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-5 4v-4.8A2.5 2.5 0 0 1 4 13.5z" />
            <path d="M8 8h8M8 11.5h5" />
          </svg>
        ),
      },
      {
        title: "דוחות ודשבורדים",
        description:
          "הצגת נתונים בזמן אמת, מדדי ביצוע, חריגות ומידע שמאפשר לקבל החלטות מהר יותר.",
        label: "Business Intelligence",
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
          </svg>
        ),
      },
    ] as Solution[],
  },

  en: {
    badge: "Automation Solutions",
    title: "Connecting every part of your business into one smart system",
    description:
      "We combine artificial intelligence, management platforms, communication tools and data to create faster, more accurate and automated workflows.",
    learnMore: "Learn more",
    solutions: [
      {
        title: "AI Agents",
        description:
          "Intelligent agents that complete tasks, analyze information, support customers and trigger business processes.",
        label: "Artificial Intelligence",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <rect x="5" y="6" width="14" height="12" rx="3" />
            <path d="M9 10h.01M15 10h.01M9 14h6M12 3v3M3 12h2M19 12h2" />
          </svg>
        ),
      },
      {
        title: "Monday.com",
        description:
          "Custom management systems for sales, operations, projects, customer service and business control.",
        label: "Work Management",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <rect x="3" y="4" width="18" height="16" rx="3" />
            <path d="M8 8h8M8 12h5M8 16h7" />
          </svg>
        ),
      },
      {
        title: "Make and n8n",
        description:
          "Connect platforms, services and databases without repetitive manual work or duplicate data entry.",
        label: "Workflow Automation",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <circle cx="6" cy="6" r="2.5" />
            <circle cx="18" cy="6" r="2.5" />
            <circle cx="12" cy="18" r="2.5" />
            <path d="M8.5 6h7M7.5 8l3.2 7.6M16.5 8l-3.2 7.6" />
          </svg>
        ),
      },
      {
        title: "CRM and Leads",
        description:
          "Capture, assign and track leads with automated reminders, follow-ups and customer communication.",
        label: "Sales Automation",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <circle cx="9" cy="8" r="3" />
            <path d="M3.5 19c.6-3.2 2.5-5 5.5-5s4.9 1.8 5.5 5" />
            <path d="M16 8h5M18.5 5.5v5" />
          </svg>
        ),
      },
      {
        title: "WhatsApp and Email",
        description:
          "Automated customer communication, status updates, reminders, approvals and initial responses.",
        label: "Business Communication",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-5 4v-4.8A2.5 2.5 0 0 1 4 13.5z" />
            <path d="M8 8h8M8 11.5h5" />
          </svg>
        ),
      },
      {
        title: "Reports and Dashboards",
        description:
          "Real-time data, performance indicators and exception tracking for faster business decisions.",
        label: "Business Intelligence",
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

  return (
    <section
      id="automation-solutions"
      className="relative overflow-hidden bg-slate-50 py-32"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

      <div className="mx-auto max-w-7xl px-6">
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

        <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {text.solutions.map((solution, index) => (
            <article
              key={solution.title}
              className="group relative min-h-[330px] overflow-hidden rounded-[28px] border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#247cc9]/40 hover:shadow-[0_24px_70px_rgba(16,36,58,0.10)] sm:p-10"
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

              <div className="mt-8 flex items-center gap-3 text-sm font-semibold text-[#10243a]">
                <span>{text.learnMore}</span>

                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                  className={`h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 ${
                    language === "he" ? "rotate-180" : ""
                  }`}
                >
                  <path d="M4 10h12M11 5l5 5-5 5" />
                </svg>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
