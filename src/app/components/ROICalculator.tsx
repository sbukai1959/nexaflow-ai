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

  const hoursSaved =
    employees * hoursPerWeek * 4.33 * (automationRate / 100);

  const monthlySavings = hoursSaved * hourlyCost;
  const yearlySavings = monthlySavings * 12;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("he-IL", {
      style: "currency",
      currency: "ILS",
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <section
      id="roi"
      className="relative overflow-hidden bg-[#f6f8fa] py-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#287fca]/5 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#ef4036]/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-[#287fca]/10 px-5 py-2 text-sm font-semibold text-[#287fca]">
            {badge}
          </span>

          <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-[#00182e] sm:text-5xl">
            {title}
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            {description}
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-[0_20px_60px_rgba(0,24,46,0.08)] sm:p-10">
            <div className="space-y-7">
              <label className="block">
                <span className="mb-3 block text-sm font-semibold text-[#00182e]">
                  {labels.employees}
                </span>

                <input
                  type="number"
                  min={1}
                  value={employees}
                  onChange={(event) =>
                    setEmployees(Number(event.target.value) || 1)
                  }
                  className="w-full rounded-xl border border-slate-300 bg-[#f8fafc] px-4 py-4 text-[#00182e] outline-none transition focus:border-[#287fca] focus:bg-white focus:ring-4 focus:ring-[#287fca]/10"
                />
              </label>

              <label className="block">
                <span className="mb-3 block text-sm font-semibold text-[#00182e]">
                  {labels.hoursPerWeek}
                </span>

                <input
                  type="number"
                  min={1}
                  value={hoursPerWeek}
                  onChange={(event) =>
                    setHoursPerWeek(Number(event.target.value) || 1)
                  }
                  className="w-full rounded-xl border border-slate-300 bg-[#f8fafc] px-4 py-4 text-[#00182e] outline-none transition focus:border-[#287fca] focus:bg-white focus:ring-4 focus:ring-[#287fca]/10"
                />
              </label>

              <label className="block">
                <span className="mb-3 block text-sm font-semibold text-[#00182e]">
                  {labels.hourlyCost}
                </span>

                <input
                  type="number"
                  min={1}
                  value={hourlyCost}
                  onChange={(event) =>
                    setHourlyCost(Number(event.target.value) || 1)
                  }
                  className="w-full rounded-xl border border-slate-300 bg-[#f8fafc] px-4 py-4 text-[#00182e] outline-none transition focus:border-[#287fca] focus:bg-white focus:ring-4 focus:ring-[#287fca]/10"
                />
              </label>

              <label className="block">
                <span className="mb-4 flex items-center justify-between text-sm font-semibold text-[#00182e]">
                  <span>{labels.automationRate}</span>

                  <span className="rounded-full bg-[#e8f3fb] px-4 py-1.5 font-bold text-[#287fca]">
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
                  className="w-full cursor-pointer accent-[#287fca]"
                />
              </label>
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-[0_20px_60px_rgba(0,24,46,0.08)] sm:p-10">
            <div className="mb-8 flex items-center gap-3">
              <div className="h-10 w-1 rounded-full bg-[#ef4036]" />

              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-[#287fca]">
                  NexaFlow ROI
                </p>

                <p className="text-xl font-bold text-[#00182e]">
                  תוצאות החיסכון המשוער
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm font-medium text-slate-500">
                  {labels.monthlySavings}
                </p>

                <p className="mt-2 text-4xl font-extrabold text-[#00182e]">
                  {formatCurrency(monthlySavings)}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm font-medium text-slate-500">
                  {labels.yearlySavings}
                </p>

                <p className="mt-2 text-4xl font-extrabold text-[#00182e]">
                  {formatCurrency(yearlySavings)}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm font-medium text-slate-500">
                  {labels.hoursSaved}
                </p>

                <p className="mt-2 text-4xl font-extrabold text-[#287fca]">
                  {Math.round(hoursSaved)}
                </p>
              </div>
            </div>

            <p className="mt-6 text-sm leading-6 text-slate-500">
              {labels.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}