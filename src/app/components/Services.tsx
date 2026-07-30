type Service = {
  icon: string;
  title: string;
  description: string;
};

type ServicesProps = {
  badge: string;
  title: string;
  description: string;
  items: readonly Service[];
};

export default function Services({
  badge,
  title,
  description,
  items,
}: ServicesProps) {
  return (
    <section id="services" className="relative overflow-hidden bg-white py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-px w-full max-w-7xl -translate-x-1/2 bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

        <div className="absolute -left-40 top-24 h-96 w-96 rounded-full bg-[#247cc9]/5 blur-3xl" />

        <div className="absolute -right-40 bottom-16 h-96 w-96 rounded-full bg-[#10243a]/5 blur-3xl" />
      </div>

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

        <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((service, index) => (
            <article
              key={service.title}
              className="group relative overflow-hidden rounded-[28px] border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#247cc9]/40 hover:shadow-[0_24px_70px_rgba(16,36,58,0.10)]"
            >
              <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#247cc9] transition-transform duration-300 group-hover:scale-x-100" />

              <div className="flex items-start justify-between gap-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#247cc9]/15 bg-[#247cc9]/8 text-2xl">
                  {service.icon}
                </div>

                <span className="text-sm font-semibold tracking-[0.2em] text-slate-300">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-8 text-2xl font-bold tracking-tight text-[#10243a]">
                {service.title}
              </h3>

              <p className="mt-4 text-base leading-8 text-slate-600">
                {service.description}
              </p>

              <div className="mt-8 flex items-center gap-3 text-sm font-semibold text-[#247cc9]">
                <span className="h-px w-8 bg-[#247cc9]/50 transition-all duration-300 group-hover:w-12" />
                <span>פתרון מותאם לעסק</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
