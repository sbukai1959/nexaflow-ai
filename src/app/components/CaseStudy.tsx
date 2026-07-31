type Language = "he" | "en";

type CaseStudyProps = {
  language: Language;
};

type Metric = {
  value: string;
  label: string;
};

type ProcessArea = {
  name: string;
};

const content = {
  he: {
    badge: "סיפור הצלחה אמיתי",
    title: "כך הפכנו תהליכים ידניים למערכת שעובדת לבד",
    description:
      "פרויקט אמיתי שנבנה עבור חברה תעשייתית, במטרה לחסוך זמן, לצמצם טעויות ולרכז את פעילות הארגון במערכת אחת ברורה.",
    company: "לקוח אמיתי מענף התעשייה",
    companyDescription:
      "חברה תעשייתית ותיקה המנהלת פרויקטים מורכבים בתחומי הייצור, הרכש, הכספים והתפעול.",
    confidentiality:
      "מטעמי סודיות איננו חושפים את שם החברה. התיאור מבוסס על מערכת אמיתית שנבנתה והוטמעה בפועל.",
    beforeTitle: "לפני",
    before:
      "המידע היה מפוזר בין אימיילים, קבצים, מערכות ניהול ותהליכים ידניים. מעקב אחר פרויקטים, הזמנות, חשבוניות, רכש ומשימות דרש זמן רב והקשה על קבלת תמונת מצב מלאה.",
    buildTitle: "מה בנינו",
    build:
      "בנינו סביבת עבודה מרכזית שמרכזת מידע, מעדכנת פרויקטים, משייכת מסמכים, מפיקה התראות ומציגה נתונים עסקיים בזמן אמת.",
    changeTitle: "מה השתנה",
    change:
      "העבודה הפכה מסודרת ומהירה יותר, המידע נגיש במקום אחד, פחות משימות נופלות בין הכיסאות וההנהלה מקבלת תמונת מצב ברורה.",
    dashboardLabel: "Operations Control Center",
    dashboardTitle: "Business Operations Dashboard",
    dashboardSubtitle: "Live overview of projects, finance and automation",
    activeProjects: "פרויקטים פעילים",
    invoices: "חשבוניות החודש",
    automations: "אוטומציות פעילות",
    alerts: "חריגות לבדיקה",
    projectProgress: "התקדמות פרויקטים",
    automationActivity: "פעילות אוטומציה",
    cta: "רוצים פתרון דומה?",
    disclaimer:
      "הנתונים המוצגים בממשק הם להמחשה עיצובית של מבנה המערכת ותהליכי העבודה.",
    metrics: [
      { value: "פחות", label: "עבודה ידנית" },
      { value: "מערכת אחת", label: "לכל המידע" },
      { value: "מהר יותר", label: "תגובה וביצוע" },
      { value: "שליטה מלאה", label: "בפעילות הארגון" },
    ] as Metric[],
    processAreas: [
      { name: "ניהול פרויקטים" },
      { name: "רכש" },
      { name: "חשבוניות" },
      { name: "משימות" },
      { name: "דוחות ניהול" },
      { name: "התראות וחריגות" },
    ] as ProcessArea[],
    projects: [
      { name: "פרויקט לקוח אסטרטגי", status: "בביצוע", progress: 78 },
      { name: "תהליך תפעולי חדש", status: "בתכנון", progress: 52 },
      { name: "מערכת בקרה ארגונית", status: "בבדיקה", progress: 89 },
      { name: "פרויקט רכש ותשתיות", status: "ברכש", progress: 64 },
    ],
    activity: [
      {
        title: "חשבונית חדשה נקלטה",
        detail: "החשבונית שויכה אוטומטית לפרויקט המתאים",
        time: "לפני 4 דקות",
      },
      {
        title: "נפתחה משימת רכש",
        detail: "נוצרה משימה בעקבות עדכון סטטוס הייצור",
        time: "לפני 18 דקות",
      },
      {
        title: "נשלחה התראת חריגה",
        detail: "הוצאות הפרויקט עברו את סף הבקרה",
        time: "לפני 42 דקות",
      },
    ],
  },

  en: {
    badge: "Real Success Story",
    title: "How we turned manual processes into a system that works on its own",
    description:
      "A real project built for an industrial company to save time, reduce errors and centralize operations in one clear system.",
    company: "A real client from the industrial sector",
    companyDescription:
      "An established industrial company managing complex projects across production, purchasing, finance and operations.",
    confidentiality:
      "For confidentiality reasons, we do not disclose the company name. This case is based on a real system that was built and implemented.",
    beforeTitle: "Before",
    before:
      "Information was scattered across emails, files, management tools and manual workflows. Tracking projects, orders, invoices, purchasing and tasks required significant time and made it difficult to maintain a complete operational view.",
    buildTitle: "What we built",
    build:
      "We created a central workspace that captures information, updates projects, assigns documents, generates alerts and presents business data in real time.",
    changeTitle: "What changed",
    change:
      "Work became more organized and faster, information became accessible in one place, fewer tasks were missed and management gained a clear operational picture.",
    dashboardLabel: "Operations Control Center",
    dashboardTitle: "Business Operations Dashboard",
    dashboardSubtitle: "Live overview of projects, finance and automation",
    activeProjects: "Active projects",
    invoices: "Monthly invoices",
    automations: "Active automations",
    alerts: "Items requiring review",
    projectProgress: "Project progress",
    automationActivity: "Automation activity",
    cta: "Want a similar solution?",
    disclaimer:
      "The data shown in this interface is illustrative and demonstrates the structure of the system and its workflows.",
    metrics: [
      { value: "Less", label: "manual work" },
      { value: "One system", label: "for all information" },
      { value: "Faster", label: "response and execution" },
      { value: "Full visibility", label: "across the organization" },
    ] as Metric[],
    processAreas: [
      { name: "Project management" },
      { name: "Purchasing" },
      { name: "Invoices" },
      { name: "Tasks" },
      { name: "Management reports" },
      { name: "Alerts and exceptions" },
    ] as ProcessArea[],
    projects: [
      { name: "Strategic Client Project", status: "In progress", progress: 78 },
      { name: "New Operational Process", status: "Planning", progress: 52 },
      { name: "Enterprise Control System", status: "Review", progress: 89 },
      {
        name: "Purchasing and Infrastructure Project",
        status: "Purchasing",
        progress: 64,
      },
    ],
    activity: [
      {
        title: "New invoice captured",
        detail: "The invoice was automatically assigned to the correct project",
        time: "4 minutes ago",
      },
      {
        title: "Purchasing task created",
        detail: "A new task was triggered by a production status update",
        time: "18 minutes ago",
      },
      {
        title: "Exception alert sent",
        detail: "Project expenses exceeded the control threshold",
        time: "42 minutes ago",
      },
    ],
  },
};

export default function CaseStudy({ language }: CaseStudyProps) {
  const text = content[language];
  const isHebrew = language === "he";

  const storySections = [
    {
      title: text.beforeTitle,
      body: text.before,
      tone: "red",
    },
    {
      title: text.buildTitle,
      body: text.build,
      tone: "blue",
    },
    {
      title: text.changeTitle,
      body: text.change,
      tone: "green",
    },
  ] as const;

  return (
    <section
      id="case-study"
      dir={isHebrew ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-slate-50 py-28 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <div className="absolute -left-36 top-40 h-80 w-80 rounded-full bg-[#247cc9]/5 blur-3xl" />
        <div className="absolute -right-36 bottom-20 h-80 w-80 rounded-full bg-[#10243a]/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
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

        <div className="mt-20 grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-stretch">
          <div className="rounded-[30px] border border-slate-200 bg-white p-8 shadow-[0_20px_70px_rgba(16,36,58,0.06)] sm:p-10">
            <div className="flex items-start gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#10243a] text-white">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                  className="h-8 w-8"
                >
                  <path d="M4 20V8l8-4 8 4v12" />
                  <path d="M8 20v-5h8v5M8 10h.01M12 10h.01M16 10h.01" />
                </svg>
              </div>

              <div>
                <p className="text-sm font-bold uppercase tracking-[0.15em] text-[#247cc9]">
                  Industrial Operations
                </p>

                <h3 className="mt-2 text-3xl font-extrabold tracking-tight text-[#10243a]">
                  {text.company}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {text.companyDescription}
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-4">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-700">
                  i
                </span>
                <p className="text-sm leading-6 text-amber-900">
                  {text.confidentiality}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {text.processAreas.map((area) => (
                <span
                  key={area.name}
                  className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-600"
                >
                  {area.name}
                </span>
              ))}
            </div>

            <div className="mt-10 space-y-6">
              {storySections.map((section) => {
                const styles =
                  section.tone === "red"
                    ? {
                        icon: "bg-red-50 text-red-600",
                        border: "border-red-100",
                      }
                    : section.tone === "blue"
                      ? {
                          icon: "bg-[#247cc9]/10 text-[#247cc9]",
                          border: "border-[#247cc9]/15",
                        }
                      : {
                          icon: "bg-emerald-50 text-emerald-600",
                          border: "border-emerald-100",
                        };

                return (
                  <div
                    key={section.title}
                    className={`rounded-2xl border ${styles.border} bg-white p-5`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-xl ${styles.icon}`}
                      >
                        {section.tone === "red" && (
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            className="h-5 w-5"
                            aria-hidden="true"
                          >
                            <path d="M12 3v10M12 18v.01" />
                            <circle cx="12" cy="12" r="9" />
                          </svg>
                        )}

                        {section.tone === "blue" && (
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            className="h-5 w-5"
                            aria-hidden="true"
                          >
                            <path d="M5 12h14M12 5v14" />
                            <circle cx="12" cy="12" r="9" />
                          </svg>
                        )}

                        {section.tone === "green" && (
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            className="h-5 w-5"
                            aria-hidden="true"
                          >
                            <path d="m5 12 4 4L19 6" />
                          </svg>
                        )}
                      </span>

                      <h4 className="text-xl font-bold text-[#10243a]">
                        {section.title}
                      </h4>
                    </div>

                    <p className="mt-4 leading-8 text-slate-600">
                      {section.body}
                    </p>
                  </div>
                );
              })}
            </div>

            <a
              href="https://wa.me/972544777277"
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#247cc9] px-6 py-3.5 text-sm font-bold text-white !text-white shadow-[0_12px_35px_rgba(36,124,201,0.2)] transition hover:-translate-y-0.5 hover:bg-[#1d67aa]"
            >
              <span>{text.cta}</span>
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
                className={`h-4 w-4 ${isHebrew ? "rotate-180" : ""}`}
              >
                <path d="M4 10h12M11 5l5 5-5 5" />
              </svg>
            </a>
          </div>

          <div className="overflow-hidden rounded-[30px] border border-slate-200 bg-white p-4 shadow-[0_20px_70px_rgba(16,36,58,0.06)] sm:p-5">
            <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-white">
              <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 sm:px-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#247cc9]">
                    {text.dashboardLabel}
                  </p>
                  <h3 className="mt-1 text-lg font-extrabold text-[#10243a] sm:text-xl">
                    {text.dashboardTitle}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    {text.dashboardSubtitle}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  <span className="text-xs font-semibold text-slate-500">
                    Live
                  </span>
                </div>
              </div>

              <div className="bg-[#f7f9fc] p-4 sm:p-6">
                <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                  {[
                    { label: text.activeProjects, value: "18", change: "+3" },
                    { label: text.invoices, value: "42", change: "+12%" },
                    { label: text.automations, value: "27", change: "Online" },
                    { label: text.alerts, value: "4", change: "Review" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-slate-200 bg-white p-4"
                    >
                      <p className="text-xs font-medium text-slate-500">
                        {item.label}
                      </p>

                      <div className="mt-3 flex items-end justify-between gap-3">
                        <span className="text-2xl font-extrabold text-[#10243a]">
                          {item.value}
                        </span>
                        <span className="rounded-full bg-[#247cc9]/10 px-2 py-1 text-[10px] font-bold text-[#247cc9]">
                          {item.change}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
                  <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-[#10243a]">
                        {text.projectProgress}
                      </h4>
                      <span className="text-xs font-medium text-slate-400">
                        2026
                      </span>
                    </div>

                    <div className="mt-6 space-y-5">
                      {text.projects.map((project) => (
                        <div key={project.name}>
                          <div className="flex items-center justify-between gap-4">
                            <div>
                              <p className="text-sm font-bold text-[#10243a]">
                                {project.name}
                              </p>
                              <p className="mt-1 text-xs text-slate-400">
                                {project.status}
                              </p>
                            </div>

                            <span className="text-sm font-extrabold text-[#247cc9]">
                              {project.progress}%
                            </span>
                          </div>

                          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full bg-[#247cc9]"
                              style={{ width: `${project.progress}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <h4 className="font-bold text-[#10243a]">
                      {text.automationActivity}
                    </h4>

                    <div className="mt-6 space-y-6">
                      {text.activity.map((activity, index) => (
                        <div
                          key={activity.title}
                          className="relative flex gap-4"
                        >
                          {index < text.activity.length - 1 && (
                            <span className="absolute start-[15px] top-8 h-[calc(100%+8px)] w-px bg-slate-200" />
                          )}

                          <span className="relative z-10 mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-4 border-white bg-[#247cc9]">
                            <svg
                              viewBox="0 0 20 20"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              aria-hidden="true"
                              className="h-3.5 w-3.5 text-white"
                            >
                              <path d="m5 10 3 3 7-7" />
                            </svg>
                          </span>

                          <div>
                            <p className="text-sm font-bold text-[#10243a]">
                              {activity.title}
                            </p>
                            <p className="mt-1 text-xs leading-5 text-slate-500">
                              {activity.detail}
                            </p>
                            <p className="mt-2 text-[11px] font-medium text-slate-400">
                              {activity.time}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
                  {text.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-2xl border border-slate-200 bg-white px-4 py-5 text-center"
                    >
                      <p className="text-lg font-extrabold text-[#10243a]">
                        {metric.value}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="mt-5 text-center text-[11px] leading-5 text-slate-400">
                  {text.disclaimer}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
