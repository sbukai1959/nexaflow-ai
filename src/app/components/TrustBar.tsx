type Metric = {
  value: string;
  label: string;
};

type TrustBarProps = {
  title: string;
  metrics: readonly Metric[];
  platforms: readonly string[];
};

export default function TrustBar({
  title,
  metrics,
  platforms,
}: TrustBarProps) {
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-[#050816] py-14 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/3 top-0 h-56 w-56 rounded-full bg-blue-500/10 blur-[110px]" />
        <div className="absolute right-1/3 bottom-0 h-56 w-56 rounded-full bg-cyan-400/10 blur-[110px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
          {title}
        </p>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 text-center backdrop-blur"
            >
              <div className="text-3xl font-black text-white">
                {metric.value}
              </div>

              <div className="mt-2 text-sm text-slate-400">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {platforms.map((platform) => (
            <span
              key={platform}
              className="text-sm font-semibold tracking-wide text-slate-500 transition hover:text-cyan-300"
            >
              {platform}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}