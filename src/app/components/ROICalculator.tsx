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
    "w-full rounded-2xl border border-[#168cff]/20 bg-white/[0.035] px-4 py-3.5 text-base font-semibold text-white outline-none transition duration-200 placeholder:text-slate-500 hover:border-[#35d7ff]/30 focus:border-[#35d7ff]/55 focus:bg-[#0a1d36] focus:ring-4 focus:ring-[#0787ff]/12";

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
      className="relative overflow-hidden bg-[#05111f] pt-16 pb-24 text-white sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#35d7ff]/35 to-transparent" />
        <div className="absolute -left-40 top-16 h-[30rem] w-[30rem] rounded-full bg-[#0787ff]/12 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-[#35d7ff]/8 blur-[120px]" />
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
              {resolvedBadge}
            </span>
          </div>

          <h2 className="mt-7 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {resolvedTitle}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            {resolvedDescription}
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <div className="relative overflow-hidden rounded-[30px] border border-[#168cff]/20 bg-gradient-to-br from-[#0b213d]/96 via-[#091a31]/96 to-[#061225]/96 p-5 shadow-[0_28px_90px_rgba(0,0,0,0.3)] sm:p-8 lg:p-10">
            <div className="mb-7 flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#35d7ff]/25 bg-[#0787ff]/14 text-[#8edcff] shadow-[0_0_24px_rgba(7,135,255,0.14)]">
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
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8edcff]">
                  {copy.inputsEyebrow}
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-white sm:text-2xl">
                  {copy.inputsTitle}
                </h3>
              </div>
            </div>

            <div className="space-y-5">
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-white">
                  {resolvedLabels.employees}
                </span>
                <span className="mb-3 block text-xs leading-5 text-slate-400">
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
                <span className="mb-2 block text-sm font-bold text-white">
                  {resolvedLabels.hoursPerWeek}
                </span>
                <span className="mb-3 block text-xs leading-5 text-slate-400">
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
                <span className="mb-2 block text-sm font-bold text-white">
                  {resolvedLabels.hourlyCost}
                </span>
                <span className="mb-3 block text-xs leading-5 text-slate-400">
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

              <label className="block rounded-2xl border border-[#168cff]/18 bg-white/[0.035] p-4 sm:p-5">
                <span className="flex items-start justify-between gap-4">
                  <span>
                    <span className="block text-sm font-bold text-white">
                      {resolvedLabels.automationRate}
                    </span>
                    <span className="mt-2 block max-w-sm text-xs leading-5 text-slate-400">
                      {copy.automationHelper}
                    </span>
                  </span>

                  <span className="shrink-0 rounded-full border border-[#35d7ff]/25 bg-[#0787ff]/12 px-4 py-2 text-sm font-extrabold text-[#8edcff] shadow-[0_0_20px_rgba(7,135,255,0.12)]">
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
                  className="mt-5 w-full cursor-pointer accent-[#0787ff]"
                />

                <div className="mt-3 flex justify-between text-[11px] font-semibold text-slate-400">
                  <span>10%</span>
                  <span>50%</span>
                  <span>100%</span>
                </div>
              </label>
            </div>

            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#168cff]/18 bg-[#0787ff]/8 px-4 py-3.5">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0787ff]/14 text-xs font-bold text-[#8edcff] shadow-[0_0_16px_rgba(7,135,255,0.12)]">
                i
              </span>
              <p className="text-sm leading-6 text-slate-400">
                {copy.calculateNote}
              </p>
            </div>
          </div>

          <div className="lg:sticky lg:top-8">
            <div className="overflow-hidden rounded-[30px] border border-[#168cff]/24 bg-gradient-to-br from-[#0a1d36] via-[#07172b] to-[#061225] shadow-[0_30px_100px_rgba(0,0,0,0.34)]">
              <div className="p-5 sm:p-8 lg:p-10">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8edcff]">
                      {copy.resultsEyebrow}
                    </p>
                    <h3 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                      {copy.resultsTitle}
                    </h3>
                  </div>

                  <span className="rounded-full border border-[#35d7ff]/20 bg-[#0787ff]/12 px-4 py-2 text-xs font-bold text-[#dff7ff]">
                    {savingsLevel}
                  </span>
                </div>

                <div className="mt-7 rounded-[24px] border border-[#168cff]/18 bg-white/[0.035] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] sm:p-6">
                  <p className="text-sm font-medium text-slate-300">
                    {resolvedLabels.yearlySavings}
                  </p>
                  <p className="mt-3 break-words bg-gradient-to-r from-white via-[#bfeaff] to-[#35d7ff] bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl lg:text-6xl">
                    {formatCurrency(calculations.yearlySavings)}
                  </p>
                  <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#0787ff] via-[#29b6ff] to-[#35d7ff] shadow-[0_0_18px_rgba(53,215,255,0.35)] transition-all duration-500"
                      style={{ width: `${automationRate}%` }}
                    />
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4">
                  <div className="rounded-2xl border border-[#168cff]/18 bg-white/[0.035] p-4 sm:p-5">
                    <p className="text-sm text-slate-300">
                      {resolvedLabels.monthlySavings}
                    </p>
                    <p className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                      {formatCurrency(calculations.monthlySavings)}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#168cff]/18 bg-white/[0.035] p-4 sm:p-5">
                    <p className="text-sm text-slate-300">
                      {resolvedLabels.hoursSaved}
                    </p>
                    <div className="mt-2 flex items-end gap-2">
                      <p className="text-3xl font-extrabold text-[#8edcff]">
                        {formatNumber(calculations.hoursSaved)}
                      </p>
                      <span className="pb-1 text-xs font-semibold text-slate-300">
                        {copy.monthlyHours}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-[#168cff]/18 bg-white/[0.025] p-4 sm:p-5">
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
                      <span className="text-sm font-bold text-[#8edcff]">
                        {copy.reduction}
                      </span>
                      <span className="rounded-full bg-gradient-to-r from-[#0787ff] to-[#35d7ff] px-3 py-1.5 text-sm font-extrabold text-white shadow-[0_0_18px_rgba(7,135,255,0.25)]">
                        {automationRate}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 bg-white/[0.04] px-5 py-5 sm:px-8 sm:py-6 lg:px-10">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8edcff]">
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
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8edcff]">
                      {copy.annualImpact}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      {copy.potentialDescription}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-[26px] border border-[#168cff]/20 bg-gradient-to-r from-[#0a1d36] to-[#07172b] p-5 shadow-[0_22px_70px_rgba(0,0,0,0.24)] sm:p-7">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h4 className="text-xl font-extrabold text-white">
                    {copy.potentialTitle}
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {resolvedLabels.disclaimer}
                  </p>
                </div>

                <a
                  href="https://wa.me/972544777277"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#0787ff] to-[#0567d8] px-6 py-3.5 text-sm font-bold !text-white shadow-[0_18px_50px_rgba(7,135,255,0.24)] transition hover:-translate-y-0.5 hover:from-[#159cff] hover:to-[#0787ff]"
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
