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
    <section id="process" className="bg-white py-32">
      <div className="mx-auto max-w-7xl px-6">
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

        <div className="relative mt-24">
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-slate-200 lg:block" />

          <div className="grid gap-8 lg:grid-cols-3">
            {steps.map((step) => (
              <article
                key={step.number}
                className="group relative rounded-[28px] border border-slate-200 bg-white p-10 transition-all duration-300 hover:-translate-y-1 hover:border-[#247cc9]/30 hover:shadow-[0_24px_70px_rgba(16,36,58,0.08)]"
              >
                <div className="absolute -top-5 left-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#247cc9] bg-white text-sm font-bold text-[#247cc9]">
                  {step.number}
                </div>

                <h3 className="mt-8 text-2xl font-bold tracking-tight text-[#10243a]">
                  {step.title}
                </h3>

                <p className="mt-5 leading-8 text-slate-600">
                  {step.description}
                </p>

                <div className="mt-8 flex items-center gap-3 text-sm font-semibold text-[#247cc9]">
                  <span className="h-px w-8 bg-[#247cc9]/50 transition-all duration-300 group-hover:w-12" />
                  <span>Step {step.number}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
