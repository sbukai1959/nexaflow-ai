type Step = {
  number: string;
  title: string;
  description: string;
};

type ProcessProps = {
  badge: string;
  title: string;
  description: string;
  steps: readonly Step[];
};

export default function Process({
  badge,
  title,
  description,
  steps,
}: ProcessProps) {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-[#eef3f8] py-28"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-[#247cc9]/5 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[#247cc9]/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-[#247cc9]/10 px-5 py-2 text-sm font-semibold text-[#247cc9]">
            {badge}
          </span>

          <h2 className="mt-6 text-5xl font-extrabold tracking-tight text-[#10243a]">
            {title}
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            {description}
          </p>
        </div>

        <div className="relative mt-24">
          <div className="absolute left-0 right-0 top-10 hidden h-px bg-slate-300 lg:block" />

          <div className="grid gap-10 lg:grid-cols-3">
            {steps.map((step) => (
              <article
                key={step.number}
                className="relative rounded-3xl border border-slate-200 bg-white p-10 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#247cc9] text-2xl font-extrabold text-white shadow-lg">
                    {step.number}
                  </div>
                </div>

                <div className="pt-10 text-center">
                  <h3 className="text-2xl font-bold text-[#10243a]">
                    {step.title}
                  </h3>

                  <p className="mt-5 leading-8 text-slate-600">
                    {step.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}