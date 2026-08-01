import React from "react";

type Language = "he" | "en";

interface PricingProps {
  language?: Language;
}

type Plan = {
  name: string;
  badge?: string;
  description: string;
  suitableFor: string;
  outcome: string;
  features: string[];
  buttonLabel: string;
  highlighted?: boolean;
};

const pricingContent = {
  he: {
    eyebrow: "מסלולי עבודה מותאמים לעסק",
    title: "פתרון מדויק לכל שלב בצמיחה",
    subtitle:
      "כל עסק עובד אחרת. לכן אנחנו מתחילים באפיון קצר, בוחרים את המסלול המתאים ובונים פתרון שמותאם לתהליכים, למערכות ולמטרות שלכם.",
    offerTitle: "מתחילים באפיון עסקי ללא עלות",
    offerText:
      "נזהה יחד את התהליכים שגוזלים זמן ונבדוק היכן אוטומציה ו־AI יכולים לייצר את הערך הגבוה ביותר.",
    offerNote: "ללא התחייבות",
    suitableForLabel: "מתאים ל־",
    outcomeLabel: "התוצאה העסקית",
    includesLabel: "מה כולל המסלול",
    plans: [
      {
        name: "Starter",
        description:
          "כניסה ממוקדת לעולם האוטומציה עם תהליך אחד משמעותי שמייצר תוצאה מהירה.",
        suitableFor: "עסקים שרוצים להתחיל נכון ולפתור צוואר בקבוק ברור.",
        outcome:
          "פחות עבודה ידנית, פחות טעויות ותהליך אחד שעובד בצורה מסודרת ואוטומטית.",
        features: [
          "אפיון תהליך עסקי ממוקד",
          "אוטומציה של תהליך מרכזי",
          "חיבור בין המערכות הקיימות",
          "Dashboard בסיסי ומעקב",
          "הטמעה והדרכת הצוות",
          "תמיכה לאחר העלייה לאוויר",
        ],
        buttonLabel: "קבלו הצעת מחיר",
      },
      {
        name: "Business",
        badge: "המסלול המומלץ",
        description:
          "מערכת אוטומציה רחבה שמחברת בין לידים, משימות, מידע ותהליכים עסקיים.",
        suitableFor:
          "עסקים שרוצים לשפר כמה תהליכים במקביל וליצור סביבת עבודה מחוברת.",
        outcome:
          "מערכות שמדברות זו עם זו, תגובה מהירה יותר ושליטה טובה יותר בפעילות.",
        features: [
          "אפיון של מספר תהליכים",
          "אוטומציות בין מחלקות ומערכות",
          "שילוב סוכן AI לפי הצורך",
          "חיבור ל־Monday, Make, CRM ו־WhatsApp",
          "Dashboard ניהולי מתקדם",
          "התראות, דוחות ובקרות",
          "תמיכה בעדיפות גבוהה",
        ],
        buttonLabel: "קבעו פגישת אפיון",
        highlighted: true,
      },
      {
        name: "Enterprise",
        description:
          "פתרון מקיף לארגונים עם תהליכים מורכבים, מספר מחלקות ואינטגרציות מתקדמות.",
        suitableFor:
          "חברות שזקוקות למערכת מותאמת אישית, תשתית יציבה וליווי ארוך טווח.",
        outcome:
          "תמונה ניהולית מלאה, סטנדרטיזציה של תהליכים ותשתית שניתנת להרחבה.",
        features: [
          "ארכיטקטורת פתרון מותאמת אישית",
          "מספר תהליכים וסוכני AI",
          "API ואינטגרציות מתקדמות",
          "חיבור למערכות ERP ו־CRM",
          "Dashboard ניהולי לפי תפקידים",
          "הרשאות, תיעוד ובקרות",
          "מנהל פרויקט וליווי שוטף",
        ],
        buttonLabel: "דברו איתנו",
      },
    ] as Plan[],
    benefits: [
      "אפיון לפני התחייבות",
      "פתרון מותאם לעסק",
      "הטמעה והדרכת צוות",
      "אפשרות להתרחב בכל שלב",
    ],
    disclaimer:
      "כל פתרון מתומחר בהתאם להיקף העבודה, מספר התהליכים, המערכות והאינטגרציות הנדרשות. לאחר שיחת אפיון קצרה תקבלו הצעת מחיר מדויקת וברורה, ללא התחייבות.",
  },
  en: {
    eyebrow: "Service plans built around your business",
    title: "The right solution for every stage of growth",
    subtitle:
      "Every business works differently. We begin with a short discovery session, select the right engagement model and build a solution around your processes, systems and goals.",
    offerTitle: "Start with a free business discovery session",
    offerText:
      "Together, we identify the processes that consume the most time and determine where automation and AI can create the greatest value.",
    offerNote: "No obligation",
    suitableForLabel: "Best for",
    outcomeLabel: "Business outcome",
    includesLabel: "What is included",
    plans: [
      {
        name: "Starter",
        description:
          "A focused entry into automation with one high-impact process designed to deliver a fast result.",
        suitableFor:
          "Businesses ready to remove one clear operational bottleneck.",
        outcome:
          "Less manual work, fewer errors and one structured process that runs automatically.",
        features: [
          "Focused business process discovery",
          "Automation of one key process",
          "Connection between existing systems",
          "Basic dashboard and tracking",
          "Implementation and team onboarding",
          "Post-launch support",
        ],
        buttonLabel: "Request a quote",
      },
      {
        name: "Business",
        badge: "Recommended",
        description:
          "A broader automation system connecting leads, tasks, data and business processes.",
        suitableFor:
          "Businesses improving several workflows and creating a connected work environment.",
        outcome:
          "Connected systems, faster response times and stronger operational control.",
        features: [
          "Discovery across multiple processes",
          "Cross-system and cross-team automations",
          "AI agent integration where relevant",
          "Monday, Make, CRM and WhatsApp integrations",
          "Advanced management dashboard",
          "Alerts, reports and controls",
          "Priority support",
        ],
        buttonLabel: "Book a discovery call",
        highlighted: true,
      },
      {
        name: "Enterprise",
        description:
          "A comprehensive solution for organizations with complex workflows, multiple departments and advanced integrations.",
        suitableFor:
          "Companies requiring a custom system, robust infrastructure and long-term support.",
        outcome:
          "Full management visibility, standardized processes and a scalable operating foundation.",
        features: [
          "Custom solution architecture",
          "Multiple workflows and AI agents",
          "Advanced API integrations",
          "ERP and CRM integrations",
          "Role-based management dashboards",
          "Permissions, documentation and controls",
          "Dedicated project management",
        ],
        buttonLabel: "Talk to us",
      },
    ] as Plan[],
    benefits: [
      "Discovery before commitment",
      "Built around your business",
      "Implementation and team training",
      "Easy to expand over time",
    ],
    disclaimer:
      "Every solution is priced according to project scope, number of processes, systems and required integrations. After a short discovery call, you will receive a clear and accurate proposal with no obligation.",
  },
};

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="mt-0.5 h-5 w-5 shrink-0"
    >
      <circle cx="10" cy="10" r="9" className="fill-blue-50" />
      <path
        d="m6.7 10.2 2.1 2.1 4.6-4.8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-[#8edcff]"
      />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-6 w-6 shrink-0"
    >
      <path
        d="M13.5 2 5 13h6l-.5 9L19 10h-6l.5-8Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowIcon({ isHebrew }: { isHebrew: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={`h-4 w-4 ${isHebrew ? "rotate-180" : ""}`}
    >
      <path
        d="M4 10h12M11 5l5 5-5 5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Pricing({ language = "he" }: PricingProps) {
  const content = pricingContent[language];
  const isHebrew = language === "he";

  return (
    <section
      id="pricing"
      dir={isHebrew ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-[#04101f] pt-16 pb-24 text-white sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#35d7ff]/35 to-transparent" />
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#0787ff]/12 blur-[120px]" />
        <div className="absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#35d7ff]/8 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-[#8edcff]">
            {content.eyebrow}
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {content.title}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            {content.subtitle}
          </p>
        </div>

        <div className="mx-auto mt-6 max-w-5xl rounded-3xl border border-[#168cff]/20 bg-[#0787ff]/10 px-5 py-5 shadow-sm sm:px-7">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-start">
            <div className="flex items-center gap-3 text-[#d8f5ff]">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0a1d36] border border-[#168cff]/20">
                <SparkIcon />
              </div>

              <div>
                <p className="text-base font-extrabold sm:text-lg">
                  {content.offerTitle}
                </p>
                <p className="mt-1 text-sm font-medium text-[#d8f5ff]/75 sm:text-base">
                  {content.offerText}
                </p>
              </div>
            </div>

            <span className="rounded-full border border-[#35d7ff]/30 bg-gradient-to-r from-[#0787ff] to-[#35d7ff] px-5 py-2.5 text-sm font-bold text-white shadow-[0_0_20px_rgba(53,215,255,0.25)]">
              {content.offerNote}
            </span>
          </div>
        </div>

        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-3">
          {content.plans.map((plan) => (
            <article
              key={plan.name}
              className={`group relative flex h-full flex-col rounded-[28px] border bg-gradient-to-br from-[#0b213d]/95 via-[#091a31]/95 to-[#061225]/95 p-6 transition duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:shadow-xl sm:p-8 ${
                plan.highlighted
                  ? "border-[#35d7ff]/40 shadow-[0_0_50px_rgba(7,135,255,.18)] ring-1 ring-[#35d7ff]/40"
                  : "border-[#168cff]/20 shadow-[0_20px_60px_rgba(0,0,0,.25)]"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#0787ff] to-[#35d7ff] px-4 py-2 text-xs font-extrabold tracking-wide text-white shadow-lg">
                  {plan.badge}
                </div>
              )}

              <div className={plan.badge ? "pt-3" : ""}>
                <h3 className="text-3xl font-extrabold text-white">
                  {plan.name}
                </h3>

                <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-300">
                  {plan.description}
                </p>
              </div>

              <div className="mt-7 space-y-5 border-y border-[#168cff]/15 py-6">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#8edcff]">
                    {content.suitableForLabel}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {plan.suitableFor}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#8edcff]">
                    {content.outcomeLabel}
                  </p>
                  <p className="mt-2 text-sm font-semibold leading-6 text-white">
                    {plan.outcome}
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <p className="text-sm font-extrabold text-white">
                  {content.includesLabel}
                </p>

                <ul className="mt-5 space-y-4">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm leading-6 text-slate-300"
                    >
                      <CheckIcon />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                onClick={() => {
                  localStorage.setItem("selectedPlan", plan.name);
                }}
                className={`mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-extrabold transition focus:outline-none focus:ring-4 ${
                  plan.highlighted
                    ? "bg-gradient-to-r from-[#0787ff] to-[#35d7ff] text-white shadow-lg shadow-blue-700/20 hover:bg-blue-800 focus:ring-blue-200"
                    : "border border-[#168cff]/30 bg-[#0a1d36] text-white shadow-[0_12px_35px_rgba(0,0,0,0.18)] hover:-translate-y-0.5 hover:border-[#35d7ff]/50 hover:bg-[#0d2949] focus:ring-[#168cff]/20"
                }`}
              >
                <span className="text-white">{plan.buttonLabel}</span>
                <ArrowIcon isHebrew={isHebrew} />
              </a>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {content.benefits.map((benefit) => (
            <div
              key={benefit}
              className="flex items-center justify-center gap-3 rounded-2xl border border-[#168cff]/18 bg-white/[0.035] px-4 py-4 text-center text-sm font-semibold text-slate-300"
            >
              <CheckIcon />
              <span>{benefit}</span>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-8 max-w-4xl rounded-2xl border border-[#168cff]/18 bg-gradient-to-r from-[#0a1d36] to-[#07172b] px-5 py-5 text-center shadow-sm sm:px-7">
          <p className="text-sm leading-7 text-slate-300">
            {content.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
