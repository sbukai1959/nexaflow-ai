<Pricing language="he" />;
import React from "react";

type Language = "he" | "en";

interface PricingProps {
  language?: Language;
}

type Plan = {
  name: string;
  badge?: string;
  description: string;
  originalSetupPrice: string;
  launchSetupPrice: string;
  monthlyPrice: string;
  monthlyPrefix?: string;
  features: string[];
  buttonLabel: string;
  highlighted?: boolean;
};

const pricingContent = {
  he: {
    eyebrow: "תמחור שקוף ופשוט",
    title: "פתרונות AI ואוטומציה לכל שלב בעסק",
    subtitle:
      "בחרו את החבילה שמתאימה להיקף הפעילות שלכם. כל חבילה כוללת אפיון, הקמה, הטמעה וליווי מקצועי.",
    offerTitle: "מבצע השקה ל־10 הלקוחות הראשונים",
    offerText: "30% הנחה על עלות ההקמה + אפיון עסקי ללא עלות",
    offerNote: "מספר המקומות מוגבל",
    setupLabel: "עלות הקמה חד־פעמית",
    monthlyLabel: "לחודש",
    plans: [
      {
        name: "Starter",
        description: "לעסקים שרוצים להתחיל נכון עם אוטומציות ממוקדות.",
        originalSetupPrice: "₪5,900",
        launchSetupPrice: "₪4,130",
        monthlyPrice: "₪890",
        features: [
          "עד 2 תהליכי אוטומציה",
          "חיבור של עד 3 מערכות",
          "Dashboard בסיסי",
          "אינטגרציה ל־CRM",
          "תמיכה ותחזוקה חודשית",
        ],
        buttonLabel: "התחילו עכשיו",
      },
      {
        name: "Professional",
        badge: "הפופולרית ביותר",
        description: "לעסקים שרוצים לחבר מערכות, לידים ותהליכי AI.",
        originalSetupPrice: "₪9,900",
        launchSetupPrice: "₪6,930",
        monthlyPrice: "₪1,590",
        features: [
          "עד 5 תהליכי אוטומציה",
          "סוכן AI אחד",
          "Monday / Make / CRM",
          "אינטגרציית WhatsApp",
          "Dashboard מתקדם",
          "תמיכה בעדיפות גבוהה",
        ],
        buttonLabel: "בחרו בחבילה",
        highlighted: true,
      },
      {
        name: "Enterprise",
        description: "לחברות עם תהליכים מורכבים, מחלקות ואינטגרציות מתקדמות.",
        originalSetupPrice: "₪18,900",
        launchSetupPrice: "₪13,230",
        monthlyPrice: "₪2,990",
        monthlyPrefix: "החל מ־",
        features: [
          "פתרון מותאם אישית",
          "מספר סוכני AI",
          "API ואינטגרציות מתקדמות",
          "חיבור למערכות ERP",
          "Dashboard ניהולי",
          "מנהל פרויקט ו־SLA",
        ],
        buttonLabel: "קבלו הצעת מחיר",
      },
    ] as Plan[],
    benefits: [
      "ללא התחייבות ארוכת טווח",
      "הטמעה מלאה בעסק",
      "תמיכה ועדכונים שוטפים",
      "אפשרות להרחבה בכל שלב",
    ],
    disclaimer:
      "המחירים אינם כוללים מע״מ ועלויות שימוש בשירותי צד שלישי כגון OpenAI, WhatsApp, Make, Monday או מערכות נוספות. המחיר הסופי נקבע לאחר אפיון קצר.",
  },
  en: {
    eyebrow: "Simple, transparent pricing",
    title: "AI and automation solutions for every stage of your business",
    subtitle:
      "Choose the package that fits your operation. Every plan includes discovery, implementation, deployment and professional support.",
    offerTitle: "Launch offer for the first 10 clients",
    offerText: "30% off the setup fee + free business discovery",
    offerNote: "Limited availability",
    setupLabel: "One-time setup fee",
    monthlyLabel: "per month",
    plans: [
      {
        name: "Starter",
        description: "For businesses ready to begin with focused automation.",
        originalSetupPrice: "₪5,900",
        launchSetupPrice: "₪4,130",
        monthlyPrice: "₪890",
        features: [
          "Up to 2 automation workflows",
          "Connect up to 3 systems",
          "Basic dashboard",
          "CRM integration",
          "Monthly support and maintenance",
        ],
        buttonLabel: "Get started",
      },
      {
        name: "Professional",
        badge: "Most popular",
        description:
          "For businesses connecting systems, leads and AI workflows.",
        originalSetupPrice: "₪9,900",
        launchSetupPrice: "₪6,930",
        monthlyPrice: "₪1,590",
        features: [
          "Up to 5 automation workflows",
          "One AI agent",
          "Monday / Make / CRM",
          "WhatsApp integration",
          "Advanced dashboard",
          "Priority support",
        ],
        buttonLabel: "Choose plan",
        highlighted: true,
      },
      {
        name: "Enterprise",
        description:
          "For complex processes, departments and advanced integrations.",
        originalSetupPrice: "₪18,900",
        launchSetupPrice: "₪13,230",
        monthlyPrice: "₪2,990",
        monthlyPrefix: "From ",
        features: [
          "Custom-built solution",
          "Multiple AI agents",
          "Advanced API integrations",
          "ERP integrations",
          "Management dashboard",
          "Project manager and SLA",
        ],
        buttonLabel: "Request a quote",
      },
    ] as Plan[],
    benefits: [
      "No long-term commitment",
      "Full business implementation",
      "Ongoing support and updates",
      "Easy to scale at any stage",
    ],
    disclaimer:
      "Prices exclude VAT and third-party usage fees such as OpenAI, WhatsApp, Make, Monday or other platforms. Final pricing is determined after a short discovery call.",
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
        className="text-blue-700"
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

export default function Pricing({ language = "he" }: PricingProps) {
  const content = pricingContent[language];
  const isHebrew = language === "he";

  return (
    <section
      id="pricing"
      dir={isHebrew ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-white py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-bold tracking-[0.18em] text-blue-700 uppercase">
            {content.eyebrow}
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            {content.title}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            {content.subtitle}
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-5xl rounded-3xl border border-red-200 bg-red-50 px-5 py-5 shadow-sm sm:px-7">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-start">
            <div className="flex items-center gap-3 text-red-700">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-sm">
                <SparkIcon />
              </div>

              <div>
                <p className="text-base font-extrabold sm:text-lg">
                  {content.offerTitle}
                </p>
                <p className="mt-1 text-sm font-medium text-red-700/80 sm:text-base">
                  {content.offerText}
                </p>
              </div>
            </div>

            <span className="rounded-full border border-red-200 bg-white px-4 py-2 text-sm font-bold text-red-700">
              {content.offerNote}
            </span>
          </div>
        </div>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {content.plans.map((plan) => (
            <article
              key={plan.name}
              className={`group relative flex h-full flex-col rounded-3xl border bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8 ${
                plan.highlighted
                  ? "border-blue-600 shadow-xl ring-1 ring-blue-600"
                  : "border-slate-200 shadow-sm"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-blue-700 px-4 py-2 text-xs font-extrabold tracking-wide text-white shadow-lg">
                  {plan.badge}
                </div>
              )}

              <div className={plan.badge ? "pt-3" : ""}>
                <h3 className="text-2xl font-bold text-slate-950">
                  {plan.name}
                </h3>

                <p className="mt-3 min-h-[52px] text-sm leading-6 text-slate-600">
                  {plan.description}
                </p>
              </div>

              <div className="mt-7 border-y border-slate-100 py-6">
                <div className="flex items-end gap-3">
                  <span className="text-4xl font-extrabold tracking-tight text-slate-950">
                    {plan.launchSetupPrice}
                  </span>
                  <span className="pb-1 text-base font-semibold text-slate-400 line-through">
                    {plan.originalSetupPrice}
                  </span>
                </div>

                <p className="mt-2 text-sm font-medium text-slate-500">
                  {content.setupLabel}
                </p>

                <div className="mt-5 flex items-baseline gap-1">
                  {plan.monthlyPrefix && (
                    <span className="text-sm font-semibold text-slate-500">
                      {plan.monthlyPrefix}
                    </span>
                  )}
                  <span className="text-2xl font-bold text-blue-700">
                    {plan.monthlyPrice}
                  </span>
                  <span className="text-sm font-medium text-slate-500">
                    / {content.monthlyLabel}
                  </span>
                </div>
              </div>

              <ul className="mt-7 flex-1 space-y-4">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm leading-6 text-slate-700"
                  >
                    <CheckIcon />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={`#contact?plan=${encodeURIComponent(plan.name)}`}
                onClick={() => {
                  localStorage.setItem("selectedPlan", plan.name);
                }}
                className={`mt-8 inline-flex min-h-12 items-center justify-center rounded-2xl px-5 py-3 text-sm font-extrabold transition focus:outline-none focus:ring-4 ${
                  plan.highlighted
                    ? "bg-blue-700 text-white shadow-lg shadow-blue-700/20 hover:bg-blue-800 focus:ring-blue-200"
                    : "border border-slate-300 bg-white text-slate-950 hover:border-blue-700 hover:text-blue-700 focus:ring-slate-200"
                }`}
              >
                <span className={plan.highlighted ? "text-white" : ""}>
                  {plan.buttonLabel}
                </span>
              </a>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {content.benefits.map((benefit) => (
            <div
              key={benefit}
              className="flex items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-center text-sm font-semibold text-slate-700"
            >
              <CheckIcon />
              <span>{benefit}</span>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-4xl text-center text-xs leading-6 text-slate-500 sm:text-sm">
          {content.disclaimer}
        </p>
      </div>
    </section>
  );
}
