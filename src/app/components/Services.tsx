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
    <section
      id="services"
      className="relative overflow-hidden bg-[#f7f9fc] py-28"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-[#247cc9]/5 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[#247cc9]/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex rounded-full bg-[#247cc9]/10 px-5 py-2 text-sm font-semibold text-[#247cc9]">
            {badge}
          </div>

          <h2 className="mt-6 text-5xl font-extrabold tracking-tight text-[#10243a]">
            {title}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            {description}
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {items.map((service) => (
            <article
              key={service.title}
              className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#247cc9]/10 text-3xl text-[#247cc9]">
                {service.icon}
              </div>

              <h3 className="mt-8 text-2xl font-bold text-[#10243a]">
                {service.title}
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                {service.description}
              </p>

              <div className="mt-8 h-1 w-14 rounded-full bg-[#247cc9] transition-all duration-300 group-hover:w-24" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}