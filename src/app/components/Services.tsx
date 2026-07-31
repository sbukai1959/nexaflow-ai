type Language = "he" | "en";

type ServicesProps = {
  language?: Language;
};

type Service = {
  icon: string;
  title: string;
  description: string;
  examples: string[];
};

const servicesContent: Record<
  Language,
  {
    badge: string;
    title: string;
    description: string;
    cardLabel: string;
    services: Service[];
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
        icon: "⚙️",
        title: "אוטומציה לתהליכים עסקיים",
        description:
          "הופכים משימות ידניות וחוזרות לתהליכים אוטומטיים שחוסכים זמן, מצמצמים טעויות ומשפרים את קצב העבודה.",
        examples: ["אישורים", "הצעות מחיר", "חשבוניות", "משימות חוזרות"],
      },
      {
        icon: "✦",
        title: "סוכני AI לעסק",
        description:
          "סוכני AI שעונים ללקוחות, מסייעים לעובדים, מאתרים מידע ומבצעים פעולות באופן אוטומטי.",
        examples: ["שירות לקוחות", "מכירות", "תמיכה פנימית", "מענה 24/7"],
      },
      {
        icon: "↔",
        title: "חיבור בין כל המערכות",
        description:
          "המידע זורם אוטומטית בין המערכות בעסק, ללא הקלדה כפולה וללא העברת נתונים ידנית.",
        examples: ["Monday", "CRM", "WhatsApp", "Outlook ו־ERP"],
      },
      {
        icon: "▦",
        title: "Dashboard ניהולי",
        description:
          "מרכזים את הנתונים החשובים במקום אחד ומציגים תמונת מצב ברורה ועדכנית לקבלת החלטות מהירה.",
        examples: ["ביצועים", "מכירות", "משימות", "מדדי KPI"],
      },
      {
        icon: "◎",
        title: "פתרון מותאם לעסק",
        description:
          "כל מערכת נבנית לפי דרך העבודה, הצרכים והמטרות של העסק — ולא לפי תבנית קבועה מראש.",
        examples: ["אפיון", "פיתוח", "הטמעה", "הדרכת עובדים"],
      },
      {
        icon: "↗",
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
        icon: "⚙️",
        title: "Business Process Automation",
        description:
          "Turn repetitive manual tasks into automated workflows that save time, reduce errors and improve execution.",
        examples: ["Approvals", "Quotes", "Invoices", "Recurring tasks"],
      },
      {
        icon: "✦",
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
        icon: "↔",
        title: "Connected Business Systems",
        description:
          "Move information automatically between your systems without duplicate entry or manual data transfer.",
        examples: ["Monday", "CRM", "WhatsApp", "Outlook and ERP"],
      },
      {
        icon: "▦",
        title: "Management Dashboards",
        description:
          "Bring key business data into one place and gain a clear, real-time view for faster decisions.",
        examples: ["Performance", "Sales", "Tasks", "KPIs"],
      },
      {
        icon: "◎",
        title: "Tailored Business Solutions",
        description:
          "Every solution is designed around your workflows, goals and operational needs — never a fixed template.",
        examples: ["Discovery", "Development", "Deployment", "Team training"],
      },
      {
        icon: "↗",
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

  return (
    <section
      id="services"
      dir={isHebrew ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-white py-24 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-px w-full max-w-7xl -translate-x-1/2 bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <div className="absolute -left-40 top-24 h-96 w-96 rounded-full bg-[#247cc9]/5 blur-3xl" />
        <div className="absolute -right-40 bottom-16 h-96 w-96 rounded-full bg-[#10243a]/5 blur-3xl" />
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

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {content.services.map((service, index) => (
            <article
              key={service.title}
              className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#247cc9]/40 hover:shadow-[0_24px_70px_rgba(16,36,58,0.10)] sm:p-8"
            >
              <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#247cc9] transition-transform duration-300 group-hover:scale-x-100" />

              <div className="flex items-start justify-between gap-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#247cc9]/15 bg-[#247cc9]/8 text-2xl font-bold text-[#247cc9]">
                  {service.icon}
                </div>

                <span className="text-sm font-semibold tracking-[0.2em] text-slate-300">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-8 text-2xl font-bold tracking-tight text-[#10243a]">
                {service.title}
              </h3>

              <p className="mt-4 text-base leading-8 text-slate-600">
                {service.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {service.examples.map((example) => (
                  <span
                    key={example}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600"
                  >
                    {example}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex items-center gap-3 pt-8 text-sm font-semibold text-[#247cc9]">
                <span className="h-px w-8 bg-[#247cc9]/50 transition-all duration-300 group-hover:w-12" />
                <span>{content.cardLabel}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
