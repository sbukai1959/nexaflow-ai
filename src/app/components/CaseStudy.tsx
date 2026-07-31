type Language = "he" | "en";

type CaseStudyProps = {
  language: Language;
};

type Metric = {
  value: string;
  label: string;
};

type Technology = {
  name: string;
};

const content = {
  he: {
    badge: "סיפור הצלחה",
    title: "מערכת אוטומציה שמחברת את כל פעילות הארגון",
    description:
      "פרויקט אמיתי שנבנה עבור חברה תעשייתית, במטרה לרכז תהליכים, נתונים ופעולות יומיומיות בתוך מערכת אחת חכמה.",
    company: "חברה תעשייתית מובילה",
    companyDescription:
      "חברה תעשייתית ותיקה המנהלת פרויקטים מורכבים, תהליכי ייצור, רכש, כספים ותפעול.",
    challengeTitle: "האתגר",
    challenge:
      "המידע העסקי היה מפוזר בין אימיילים, קבצים, מערכות ניהול ותהליכים ידניים. מעקב אחר פרויקטים, הזמנות, חשבוניות, רכש ומשימות דרש זמן רב והקשה על קבלת תמונת מצב מלאה.",
    solutionTitle: "הפתרון",
    solution:
      "נבנתה סביבת עבודה מרכזית שמחברת בין Monday.com, אימייל, אוטומציות וכלי AI. המערכת קולטת מידע, מעדכנת פרויקטים, מפיקה התראות ומציגה נתונים עסקיים במקום אחד.",
    resultTitle: "התוצאה",
    result:
      "פחות פעולות ידניות, מעקב מדויק יותר, זמינות גבוהה של מידע ויכולת לזהות חריגות ומשימות פתוחות במהירות.",
    dashboardLabel: "Operations Control Center",
    dashboardTitle: "Business Operations Dashboard",
    dashboardSubtitle: "Live overview of projects, finance and automation",
    activeProjects: "פרויקטים פעילים",
    invoices: "חשבוניות החודש",
    automations: "אוטומציות פעילות",
    alerts: "חריגות לבדיקה",
    projectProgress: "התקדמות פרויקטים",
    automationActivity: "פעילות אוטומציה",
    viewCaseStudy: "לצפייה בפרויקט",
    disclaimer:
      "הנתונים המוצגים בממשק הם להמחשה עיצובית של מבנה המערכת ותהליכי העבודה.",
    metrics: [
      { value: "מערכת אחת", label: "לניהול מידע ותהליכים" },
      { value: "24/7", label: "אוטומציות פעילות" },
      { value: "פחות עבודה", label: "ידנית וחזרתית" },
      { value: "תמונה מלאה", label: "של פעילות הארגון" },
    ] as Metric[],
    technologies: [
      { name: "Monday.com" },
      { name: "Make" },
      { name: "Outlook" },
      { name: "AI Agents" },
      { name: "Dashboards" },
      { name: "ERP" },
    ] as Technology[],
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
    badge: "Case Study",
    title: "An automation system connecting the entire organization",
    description:
      "A real project built for an industrial company to centralize processes, data and daily operations inside one intelligent system.",
    company: "Leading Industrial Company",
    companyDescription:
      "An established industrial company managing complex projects across production, purchasing, finance and operations.",
    challengeTitle: "The challenge",
    challenge:
      "Business information was spread across emails, files, management platforms and manual processes. Tracking projects, orders, invoices, purchasing and tasks required significant time and made it difficult to maintain a complete operational view.",
    solutionTitle: "The solution",
    solution:
      "A central workspace was created to connect Monday.com, email, automation tools and AI. The system captures information, updates projects, generates alerts and presents operational data in one place.",
    resultTitle: "The result",
    result:
      "Fewer manual actions, more accurate tracking, faster access to information and improved visibility into exceptions and open tasks.",
    dashboardLabel: "Operations Control Center",
    dashboardTitle: "Business Operations Dashboard",
    dashboardSubtitle: "Live overview of projects, finance and automation",
    activeProjects: "Active projects",
    invoices: "Monthly invoices",
    automations: "Active automations",
    alerts: "Items requiring review",
    projectProgress: "Project progress",
    automationActivity: "Automation activity",
    viewCaseStudy: "View project",
    disclaimer:
      "The data shown in this interface is illustrative and demonstrates the structure of the system and its workflows.",
    metrics: [
      { value: "One system", label: "For processes and data" },
      { value: "24/7", label: "Active automations" },
      { value: "Less work", label: "Manual and repetitive" },
      { value: "Full visibility", label: "Across the organization" },
    ] as Metric[],
    technologies: [
      { name: "Monday.com" },
      { name: "Make" },
      { name: "Outlook" },
      { name: "AI Agents" },
      { name: "Dashboards" },
      { name: "ERP" },
    ] as Technology[],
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

  return (
    <section
      id="case-study"
      className="relative overflow-hidden bg-slate-50 py-28 sm:py-32"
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
                  Industrial Automation
                </p>
                <h3 className="mt-2 text-3xl font-extrabold tracking-tight text-[#10243a]">
                  {text.company}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">
                  {text.companyDescription}
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-2.5">
              {text.technologies.map((technology) => (
                <span
                  key={technology.name}
                  className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-600"
                >
                  {technology.name}
                </span>
              ))}
            </div>

            <div className="mt-10 space-y-8">
              {[
                [text.challengeTitle, text.challenge],
                [text.solutionTitle, text.solution],
                [text.resultTitle, text.result],
              ].map(([title, body], index) => (
                <div key={title} className="border-t border-slate-200 pt-8">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#247cc9]/10 text-[#247cc9]">
                      {index === 0 && (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          className="h-5 w-5"
                        >
                          <path d="M12 3v10M12 18v.01" />
                          <circle cx="12" cy="12" r="9" />
                        </svg>
                      )}
                      {index === 1 && (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          className="h-5 w-5"
                        >
                          <path d="M5 12h14M12 5v14" />
                          <circle cx="12" cy="12" r="9" />
                        </svg>
                      )}
                      {index === 2 && (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          className="h-5 w-5"
                        >
                          <path d="m5 12 4 4L19 6" />
                        </svg>
                      )}
                    </span>
                    <h4 className="text-xl font-bold text-[#10243a]">
                      {title}
                    </h4>
                  </div>
                  <p className="mt-4 leading-8 text-slate-600">{body}</p>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#247cc9] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#1d67aa]"
            >
              <span className="text-white">{text.viewCaseStudy}</span>
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
                className={`h-4 w-4 text-white ${language === "he" ? "rotate-180" : ""}`}
              >
                <path d="M4 10h12M11 5l5 5-5 5" />
              </svg>
            </button>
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
