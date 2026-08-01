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
      className="relative overflow-hidden bg-[#061225] pt-16 pb-24 text-white sm:pt-20 sm:pb-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#35d7ff]/35 to-transparent" />
        <div className="absolute -left-40 top-28 h-[30rem] w-[30rem] rounded-full bg-[#0787ff]/12 blur-[120px]" />
        <div className="absolute -right-40 bottom-10 h-[30rem] w-[30rem] rounded-full bg-[#35d7ff]/8 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(41,139,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(41,139,255,.05) 1px, transparent 1px)",
            backgroundSize: "58px 58px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-[#35d7ff]/25 bg-[#0787ff]/10 px-5 py-2 shadow-[0_0_24px_rgba(7,135,255,0.14)] backdrop-blur-xl">
            <span className="h-2 w-2 rounded-full bg-[#35d7ff] shadow-[0_0_14px_rgba(53,215,255,0.9)]" />
            <span className="text-sm font-semibold tracking-wide text-[#8edcff]">
              {text.badge}
            </span>
          </div>

          <h2 className="mt-7 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {text.title}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            {text.description}
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-stretch">
          <div className="relative overflow-hidden rounded-[30px] border border-[#168cff]/20 bg-gradient-to-br from-[#0b213d]/96 via-[#091a31]/96 to-[#061225]/96 p-6 shadow-[0_28px_90px_rgba(0,0,0,0.3)] sm:p-10">
            <div className="flex items-start gap-5">
              <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-2xl border border-[#35d7ff]/25 bg-[#0787ff]/14 text-[#8edcff] shadow-[0_0_32px_rgba(7,135,255,0.18)] transition duration-300 group-hover:scale-105">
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
                <p className="text-sm font-bold uppercase tracking-[0.15em] text-[#8edcff]">
                  Industrial Operations
                </p>

                <h3 className="mt-2 text-3xl font-extrabold tracking-tight text-white">
                  {text.company}
                </h3>

                <p className="mt-3 leading-7 text-slate-400">
                  {text.companyDescription}
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-[#168cff]/20 bg-[#0787ff]/10 px-4 py-4">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0787ff]/20 text-xs font-bold text-[#8edcff]">
                  i
                </span>
                <p className="text-sm leading-6 text-[#cceeff]">
                  {text.confidentiality}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {text.processAreas.map((area) => (
                <span
                  key={area.name}
                  className="rounded-full border border-[#168cff]/20 bg-white/[0.035] px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-[#35d7ff]/35 hover:bg-[#0787ff]/14 hover:text-white"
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
                        icon: "bg-red-400/10 text-red-300",
                        border: "border-red-400/15",
                      }
                    : section.tone === "blue"
                      ? {
                          icon: "bg-[#0787ff]/12 text-[#8edcff]",
                          border: "border-[#168cff]/20",
                        }
                      : {
                          icon: "bg-emerald-400/10 text-emerald-300",
                          border: "border-emerald-400/15",
                        };

                return (
                  <div
                    key={section.title}
                    className={`rounded-2xl border ${styles.border} bg-white/[0.025] p-5 backdrop-blur-xl`}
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

                      <h4 className="text-xl font-bold text-white">
                        {section.title}
                      </h4>
                    </div>

                    <p className="mt-4 leading-8 text-slate-400">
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
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#0787ff] to-[#0567d8] px-6 py-3.5 text-sm font-bold !text-white shadow-[0_18px_50px_rgba(7,135,255,0.24)] transition hover:-translate-y-0.5 hover:from-[#159cff] hover:to-[#0787ff]"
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

          <div className="overflow-hidden rounded-[30px] border border-[#168cff]/22 bg-gradient-to-br from-[#0a1d36] to-[#061225] p-4 shadow-[0_30px_100px_rgba(0,0,0,0.34)] sm:p-5">
            <div className="overflow-hidden rounded-[24px] border border-[#168cff]/18 bg-[#07172b]">
              <div className="flex items-center justify-between border-b border-[#168cff]/18 bg-white/[0.025] px-5 py-4 sm:px-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8edcff]">
                    {text.dashboardLabel}
                  </p>
                  <h3 className="mt-1 text-lg font-extrabold text-white sm:text-xl">
                    {text.dashboardTitle}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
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

              <div className="bg-[#061225] p-4 sm:p-6">
                <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                  {[
                    { label: text.activeProjects, value: "18", change: "+3" },
                    { label: text.invoices, value: "42", change: "+12%" },
                    { label: text.automations, value: "27", change: "Online" },
                    { label: text.alerts, value: "4", change: "Review" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-[#168cff]/18 bg-white/[0.035] p-4"
                    >
                      <p className="text-xs font-medium text-slate-400">
                        {item.label}
                      </p>

                      <div className="mt-3 flex items-end justify-between gap-3">
                        <span className="text-2xl font-extrabold text-white">
                          {item.value}
                        </span>
                        <span className="rounded-full border border-[#168cff]/20 bg-[#0787ff]/12 px-2 py-1 text-[10px] font-bold text-[#8edcff]">
                          {item.change}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
                  <div className="rounded-2xl border border-[#168cff]/18 bg-white/[0.035] p-5">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-white">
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
                              <p className="text-sm font-bold text-white">
                                {project.name}
                              </p>
                              <p className="mt-1 text-xs text-slate-500">
                                {project.status}
                              </p>
                            </div>

                            <span className="text-sm font-extrabold text-[#8edcff]">
                              {project.progress}%
                            </span>
                          </div>

                          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#0787ff] to-[#35d7ff]"
                              style={{ width: `${project.progress}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#168cff]/18 bg-white/[0.035] p-5">
                    <h4 className="font-bold text-white">
                      {text.automationActivity}
                    </h4>

                    <div className="mt-6 space-y-6">
                      {text.activity.map((activity, index) => (
                        <div
                          key={activity.title}
                          className="relative flex gap-4"
                        >
                          {index < text.activity.length - 1 && (
                            <span className="absolute start-[15px] top-8 h-[calc(100%+8px)] w-px bg-[#168cff]/20" />
                          )}

                          <span className="relative z-10 mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-4 border-[#07172b] bg-gradient-to-br from-[#0787ff] to-[#35d7ff] shadow-[0_0_18px_rgba(7,135,255,0.35)]">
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
                            <p className="text-sm font-bold text-white">
                              {activity.title}
                            </p>
                            <p className="mt-1 text-xs leading-5 text-slate-400">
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
                      className="rounded-2xl border border-[#168cff]/18 bg-white/[0.035] px-4 py-5 text-center"
                    >
                      <p className="text-lg font-extrabold text-white">
                        {metric.value}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-slate-400">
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
