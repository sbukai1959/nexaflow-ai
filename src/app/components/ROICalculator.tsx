"use client";

import { useMemo, useState } from "react";

type Language = "he" | "en";

type ROICalculatorProps = {
  language?: Language;
  badge?: string;
  title?: string;
  description?: string;
  labels?: {
    employees: string;
    hoursPerWeek: string;
    hourlyCost: string;
    automationRate: string;
    monthlySavings: string;
    yearlySavings: string;
    hoursSaved: string;
    disclaimer: string;
  };
};

const uiCopy = {
  he: {
    inputsEyebrow: "נתוני החישוב",
    inputsTitle: "התאימו את הנתונים לעסק שלכם",
    resultsEyebrow: "NexaFlow ROI",
    resultsTitle: "פוטנציאל החיסכון המשוער",
    employeesHelper: "כמה עובדים מבצעים כיום את התהליך?",
    hoursHelper: "כמה שעות כל עובד משקיע בתהליך בכל שבוע?",
    costHelper: "עלות שעת עבודה מלאה, כולל עלויות מעסיק",
    automationHelper: "החלק המשוער מהתהליך שניתן להפוך לאוטומטי",
    monthlyHours: "שעות בחודש",
    weeklyHours: "שעות בשבוע",
    dailyHours: "שעות ביום",
    beforeAutomation: "היקף העבודה הידנית כיום",
    afterAutomation: "העבודה שתישאר לאחר האוטומציה",
    reduction: "הפחתה בעבודה הידנית",
    annualImpact: "השפעה שנתית משוערת",
    reclaimedTime: "זמן שחוזר לצוות",
    equivalent: "שווה ערך לכ־",
    workDays: "ימי עבודה בשנה",
    potentialTitle: "לעסק שלכם יש פוטנציאל לחיסכון משמעותי",
    potentialDescription:
      "החישוב הראשוני מצביע על זמן וכסף שניתן להפנות למכירות, שירות, תפעול וצמיחה.",
    cta: "בואו נבדוק את התהליך שלכם",
    calculateNote: "החישוב מתעדכן בזמן אמת בהתאם לנתונים שהזנתם.",
    low: "שמרני",
    medium: "משמעותי",
    high: "גבוה",
    currency: "ILS",
    locale: "he-IL",
  },
  en: {
    inputsEyebrow: "Calculation inputs",
    inputsTitle: "Adjust the numbers for your business",
    resultsEyebrow: "NexaFlow ROI",
    resultsTitle: "Estimated savings potential",
    employeesHelper: "How many employees currently perform this process?",
    hoursHelper: "How many hours does each employee spend on it every week?",
    costHelper: "Fully loaded hourly labor cost",
    automationHelper: "Estimated share of the process that can be automated",
    monthlyHours: "hours per month",
    weeklyHours: "hours per week",
    dailyHours: "hours per day",
    beforeAutomation: "Current manual workload",
    afterAutomation: "Work remaining after automation",
    reduction: "Reduction in manual work",
    annualImpact: "Estimated annual impact",
    reclaimedTime: "Time returned to the team",
    equivalent: "Equivalent to approximately",
    workDays: "workdays per year",
    potentialTitle: "Your business has meaningful savings potential",
    potentialDescription:
      "This initial estimate shows time and money that could be redirected toward sales, service, operations and growth.",
    cta: "Let us review your process",
    calculateNote:
      "The estimate updates in real time as you change the inputs.",
    low: "Conservative",
    medium: "Meaningful",
    high: "High",
    currency: "ILS",
    locale: "en-IL",
  },
};

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function ROICalculator({
  language,
  badge,
  title,
  description,
  labels,
}: ROICalculatorProps) {
  const detectedLanguage: Language = language ?? "he";
  const copy = uiCopy[detectedLanguage];
  const isHebrew = detectedLanguage === "he";

  const defaultContent = {
    he: {
      badge: "מחשבון ROI",
      title: "כמה זמן וכסף האוטומציה יכולה לחסוך לעסק?",
      description:
        "הזינו כמה נתונים בסיסיים וקבלו הערכה מיידית של פוטנציאל החיסכון.",
      labels: {
        employees: "מספר עובדים",
        hoursPerWeek: "שעות שבועיות לעובד",
        hourlyCost: "עלות שעת עבודה",
        automationRate: "אחוז התהליך שניתן לאוטומציה",
        monthlySavings: "חיסכון חודשי משוער",
        yearlySavings: "חיסכון שנתי משוער",
        hoursSaved: "שעות שנחסכות",
        disclaimer:
          "החישוב הוא הערכה ראשונית. התוצאה בפועל תלויה בתהליך ובמערכות הקיימות.",
      },
    },
    en: {
      badge: "ROI Calculator",
      title: "How much time and money could automation save your business?",
      description:
        "Enter a few basic details to receive an instant estimate of your savings potential.",
      labels: {
        employees: "Number of employees",
        hoursPerWeek: "Weekly hours per employee",
        hourlyCost: "Hourly labor cost",
        automationRate: "Share of process that can be automated",
        monthlySavings: "Estimated monthly savings",
        yearlySavings: "Estimated yearly savings",
        hoursSaved: "Hours saved",
        disclaimer:
          "This is an initial estimate. Actual results depend on the process and existing systems.",
      },
    },
  }[detectedLanguage];

  const resolvedBadge = badge ?? defaultContent.badge;
  const resolvedTitle = title ?? defaultContent.title;
  const resolvedDescription = description ?? defaultContent.description;
  const resolvedLabels = labels ?? defaultContent.labels;

  const [employees, setEmployees] = useState(5);
  const [hoursPerWeek, setHoursPerWeek] = useState(8);
  const [hourlyCost, setHourlyCost] = useState(80);
  const [automationRate, setAutomationRate] = useState(60);

  const calculations = useMemo(() => {
    const safeEmployees = clamp(employees, 1, 1000);
    const safeHours = clamp(hoursPerWeek, 1, 168);
    const safeHourlyCost = clamp(hourlyCost, 1, 10000);
    const safeAutomationRate = clamp(automationRate, 0, 100);

    const currentMonthlyHours = safeEmployees * safeHours * 4.33;
    const hoursSaved = currentMonthlyHours * (safeAutomationRate / 100);
    const remainingHours = currentMonthlyHours - hoursSaved;
    const monthlySavings = hoursSaved * safeHourlyCost;
    const yearlySavings = monthlySavings * 12;
    const yearlyHoursSaved = hoursSaved * 12;
    const workDaysSaved = yearlyHoursSaved / 8;

    return {
      currentMonthlyHours,
      hoursSaved,
      remainingHours,
      monthlySavings,
      yearlySavings,
      workDaysSaved,
    };
  }, [employees, hoursPerWeek, hourlyCost, automationRate]);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat(copy.locale, {
      style: "currency",
      currency: copy.currency,
      maximumFractionDigits: 0,
    }).format(value);

  const formatNumber = (value: number) =>
    new Intl.NumberFormat(copy.locale, {
      maximumFractionDigits: 0,
    }).format(value);

  const savingsLevel =
    automationRate < 40
      ? copy.low
      : automationRate < 70
        ? copy.medium
        : copy.high;

  const inputClassName =
    "w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-base font-semibold text-[#10243a] outline-none transition duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-[#247cc9] focus:bg-white focus:ring-4 focus:ring-[#247cc9]/10";

  const updateNumber =
    (
      setter: import("react").Dispatch<import("react").SetStateAction<number>>,
      min: number,
      max: number,
    ) =>
    (event: import("react").ChangeEvent<HTMLInputElement>) => {
      const nextValue = Number(event.target.value);

      if (Number.isNaN(nextValue)) {
        setter(min);
        return;
      }

      setter(clamp(nextValue, min, max));
    };

  return (
    <section
      id="roi"
      dir={isHebrew ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-slate-50 py-24 sm:py-28 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <div className="absolute -left-40 top-24 h-96 w-96 rounded-full bg-[#247cc9]/5 blur-3xl" />
        <div className="absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#10243a]/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-[#247cc9]/20 bg-white px-5 py-2 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#ef4036]" />
            <span className="text-sm font-semibold tracking-wide text-[#247cc9]">
              {resolvedBadge}
            </span>
          </div>

          <h2 className="mt-7 text-4xl font-extrabold tracking-tight text-[#10243a] sm:text-5xl lg:text-6xl">
            {resolvedTitle}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            {resolvedDescription}
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:mt-20 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_24px_70px_rgba(16,36,58,0.07)] sm:p-8 lg:p-10">
            <div className="mb-9 flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#247cc9]/10 text-[#247cc9]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  aria-hidden="true"
                  className="h-6 w-6"
                >
                  <path d="M4 5h16M7 12h10M10 19h4" />
                  <circle cx="8" cy="5" r="2" />
                  <circle cx="15" cy="12" r="2" />
                  <circle cx="12" cy="19" r="2" />
                </svg>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#247cc9]">
                  {copy.inputsEyebrow}
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-[#10243a] sm:text-2xl">
                  {copy.inputsTitle}
                </h3>
              </div>
            </div>

            <div className="space-y-7">
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-[#10243a]">
                  {resolvedLabels.employees}
                </span>
                <span className="mb-3 block text-xs leading-5 text-slate-500">
                  {copy.employeesHelper}
                </span>
                <input
                  type="number"
                  min={1}
                  max={1000}
                  value={employees}
                  onChange={updateNumber(setEmployees, 1, 1000)}
                  className={inputClassName}
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-bold text-[#10243a]">
                  {resolvedLabels.hoursPerWeek}
                </span>
                <span className="mb-3 block text-xs leading-5 text-slate-500">
                  {copy.hoursHelper}
                </span>
                <input
                  type="number"
                  min={1}
                  max={168}
                  value={hoursPerWeek}
                  onChange={updateNumber(setHoursPerWeek, 1, 168)}
                  className={inputClassName}
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-bold text-[#10243a]">
                  {resolvedLabels.hourlyCost}
                </span>
                <span className="mb-3 block text-xs leading-5 text-slate-500">
                  {copy.costHelper}
                </span>

                <div className="relative">
                  <input
                    type="number"
                    min={1}
                    max={10000}
                    value={hourlyCost}
                    onChange={updateNumber(setHourlyCost, 1, 10000)}
                    className={`${inputClassName} ${
                      isHebrew ? "pl-14" : "pr-14"
                    }`}
                  />
                  <span
                    className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400 ${
                      isHebrew ? "left-4" : "right-4"
                    }`}
                  >
                    ₪
                  </span>
                </div>
              </label>

              <label className="block rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <span className="flex items-start justify-between gap-4">
                  <span>
                    <span className="block text-sm font-bold text-[#10243a]">
                      {resolvedLabels.automationRate}
                    </span>
                    <span className="mt-2 block max-w-sm text-xs leading-5 text-slate-500">
                      {copy.automationHelper}
                    </span>
                  </span>

                  <span className="shrink-0 rounded-full border border-[#247cc9]/20 bg-white px-4 py-2 text-sm font-extrabold text-[#247cc9] shadow-sm">
                    {automationRate}%
                  </span>
                </span>

                <input
                  type="range"
                  min={10}
                  max={100}
                  step={5}
                  value={automationRate}
                  onChange={(event) =>
                    setAutomationRate(Number(event.target.value))
                  }
                  className="mt-6 w-full cursor-pointer accent-[#247cc9]"
                />

                <div className="mt-3 flex justify-between text-[11px] font-semibold text-slate-400">
                  <span>10%</span>
                  <span>50%</span>
                  <span>100%</span>
                </div>
              </label>
            </div>

            <div className="mt-7 flex items-start gap-3 rounded-2xl border border-[#247cc9]/15 bg-[#247cc9]/5 px-4 py-4">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-[#247cc9] shadow-sm">
                i
              </span>
              <p className="text-sm leading-6 text-slate-600">
                {copy.calculateNote}
              </p>
            </div>
          </div>

          <div className="lg:sticky lg:top-8">
            <div className="overflow-hidden rounded-[30px] border border-[#10243a] bg-[#10243a] shadow-[0_28px_80px_rgba(16,36,58,0.18)]">
              <div className="p-6 sm:p-8 lg:p-10">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#7fc2f2]">
                      {copy.resultsEyebrow}
                    </p>
                    <h3 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                      {copy.resultsTitle}
                    </h3>
                  </div>

                  <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-bold text-white">
                    {savingsLevel}
                  </span>
                </div>

                <div className="mt-9 rounded-[24px] border border-white/10 bg-white/[0.06] p-6">
                  <p className="text-sm font-medium text-slate-300">
                    {resolvedLabels.yearlySavings}
                  </p>
                  <p className="mt-3 break-words text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                    {formatCurrency(calculations.yearlySavings)}
                  </p>
                  <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-[#58b5f5] transition-all duration-500"
                      style={{ width: `${automationRate}%` }}
                    />
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                    <p className="text-sm text-slate-300">
                      {resolvedLabels.monthlySavings}
                    </p>
                    <p className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                      {formatCurrency(calculations.monthlySavings)}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                    <p className="text-sm text-slate-300">
                      {resolvedLabels.hoursSaved}
                    </p>
                    <div className="mt-2 flex items-end gap-2">
                      <p className="text-3xl font-extrabold text-[#7fc2f2]">
                        {formatNumber(calculations.hoursSaved)}
                      </p>
                      <span className="pb-1 text-xs font-semibold text-slate-300">
                        {copy.monthlyHours}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm text-slate-300">
                      {copy.beforeAutomation}
                    </span>
                    <span className="font-extrabold text-white">
                      {formatNumber(calculations.currentMonthlyHours)}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-4">
                    <span className="text-sm text-slate-300">
                      {copy.afterAutomation}
                    </span>
                    <span className="font-extrabold text-white">
                      {formatNumber(calculations.remainingHours)}
                    </span>
                  </div>

                  <div className="mt-5 border-t border-white/10 pt-5">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-sm font-bold text-[#7fc2f2]">
                        {copy.reduction}
                      </span>
                      <span className="rounded-full bg-[#247cc9] px-3 py-1.5 text-sm font-extrabold text-white">
                        {automationRate}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 bg-white/[0.04] px-6 py-6 sm:px-8 lg:px-10">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#7fc2f2]">
                      {copy.reclaimedTime}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      {copy.equivalent}{" "}
                      <strong className="text-white">
                        {formatNumber(calculations.workDaysSaved)}
                      </strong>{" "}
                      {copy.workDays}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#7fc2f2]">
                      {copy.annualImpact}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      {copy.potentialDescription}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-[26px] border border-slate-200 bg-white p-6 shadow-[0_18px_55px_rgba(16,36,58,0.06)] sm:p-7">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h4 className="text-xl font-extrabold text-[#10243a]">
                    {copy.potentialTitle}
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {resolvedLabels.disclaimer}
                  </p>
                </div>

                <a
                  href="https://wa.me/972544777277"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#247cc9] px-6 py-3.5 text-sm font-bold text-white !text-white shadow-[0_12px_35px_rgba(36,124,201,0.2)] transition hover:-translate-y-0.5 hover:bg-[#1d67aa]"
                >
                  <span>{copy.cta}</span>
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ROICalculator;
