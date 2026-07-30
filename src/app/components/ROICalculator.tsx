"use client";

import { useState } from "react";

type ROICalculatorProps = {
  badge: string;
  title: string;
  description: string;
  labels: {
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

export function ROICalculator({
  badge,
  title,
  description,
  labels,
}: ROICalculatorProps) {
  const [employees, setEmployees] = useState(5);
  const [hoursPerWeek, setHoursPerWeek] = useState(8);
  const [hourlyCost, setHourlyCost] = useState(80);
  const [automationRate, setAutomationRate] = useState(60);

  const hoursSaved = employees * hoursPerWeek * 4.33 * (automationRate / 100);

  const monthlySavings = hoursSaved * hourlyCost;
  const yearlySavings = monthlySavings * 12;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("he-IL", {
      style: "currency",
      currency: "ILS",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const inputClassName =
    "w-full rounded-xl border border-slate-300 bg-white px-4 py-4 text-[#10243a] outline-none transition duration-200 focus:border-[#247cc9] focus:ring-4 focus:ring-[#247cc9]/10";

  return (
    <section id="roi" className="relative overflow-hidden bg-slate-50 py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-[#247cc9]/20 bg-white px-5 py-2 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#ef4036]" />

            <span className="text-sm font-semibold tracking-wide text-[#247cc9]">
              {badge}
            </span>
          </div>

          <h2 className="mt-7 text-4xl font-extrabold tracking-tight text-[#10243a] sm:text-5xl lg:text-6xl">
            {title}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            {description}
          </p>
        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-2">
          <div className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-[0_20px_60px_rgba(16,36,58,0.06)] sm:p-10">
            <div className="mb-8 flex items-center gap-3">
              <div className="h-10 w-1 rounded-full bg-[#247cc9]" />

              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-[#247cc9]">
                  נתוני החישוב
                </p>

                <p className="text-xl font-bold text-[#10243a]">
                  התאימו את הנתונים לעסק שלכם
                </p>
              </div>
            </div>

            <div className="space-y-7">
              <label className="block">
                <span className="mb-3 block text-sm font-semibold text-[#10243a]">
                  {labels.employees}
                </span>

                <input
                  type="number"
                  min={1}
                  value={employees}
                  onChange={(event) =>
                    setEmployees(Number(event.target.value) || 1)
                  }
                  className={inputClassName}
                />
              </label>

              <label className="block">
                <span className="mb-3 block text-sm font-semibold text-[#10243a]">
                  {labels.hoursPerWeek}
                </span>

                <input
                  type="number"
                  min={1}
                  value={hoursPerWeek}
                  onChange={(event) =>
                    setHoursPerWeek(Number(event.target.value) || 1)
                  }
                  className={inputClassName}
                />
              </label>

              <label className="block">
                <span className="mb-3 block text-sm font-semibold text-[#10243a]">
                  {labels.hourlyCost}
                </span>

                <input
                  type="number"
                  min={1}
                  value={hourlyCost}
                  onChange={(event) =>
                    setHourlyCost(Number(event.target.value) || 1)
                  }
                  className={inputClassName}
                />
              </label>

              <label className="block">
                <span className="mb-4 flex items-center justify-between gap-4 text-sm font-semibold text-[#10243a]">
                  <span>{labels.automationRate}</span>

                  <span className="rounded-full border border-[#247cc9]/20 bg-white px-4 py-1.5 font-bold text-[#247cc9]">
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
                  className="w-full cursor-pointer accent-[#247cc9]"
                />
              </label>
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-[0_20px_60px_rgba(16,36,58,0.06)] sm:p-10">
            <div className="mb-8 flex items-center gap-3">
              <div className="h-10 w-1 rounded-full bg-[#ef4036]" />

              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-[#247cc9]">
                  NexaFlow ROI
                </p>

                <p className="text-xl font-bold text-[#10243a]">
                  תוצאות החיסכון המשוער
                </p>
              </div>
            </div>

            <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
              <div className="p-6">
                <p className="text-sm font-medium text-slate-500">
                  {labels.monthlySavings}
                </p>

                <p className="mt-2 text-4xl font-extrabold tracking-tight text-[#10243a]">
                  {formatCurrency(monthlySavings)}
                </p>
              </div>

              <div className="p-6">
                <p className="text-sm font-medium text-slate-500">
                  {labels.yearlySavings}
                </p>

                <p className="mt-2 text-4xl font-extrabold tracking-tight text-[#10243a]">
                  {formatCurrency(yearlySavings)}
                </p>
              </div>

              <div className="p-6">
                <p className="text-sm font-medium text-slate-500">
                  {labels.hoursSaved}
                </p>

                <div className="mt-2 flex items-end gap-3">
                  <p className="text-4xl font-extrabold tracking-tight text-[#247cc9]">
                    {Math.round(hoursSaved)}
                  </p>

                  <span className="pb-1 text-sm font-semibold text-slate-500">
                    שעות בחודש
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-6 border-t border-slate-200 pt-6 text-sm leading-6 text-slate-500">
              {labels.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
