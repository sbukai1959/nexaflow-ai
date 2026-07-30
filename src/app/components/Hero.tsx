type HeroProps = {
  title1: string;
  title2: string;
  description: string;
  primary: string;
  secondary: string;
};

export default function Hero({
  title1,
  title2,
  description,
  primary,
  secondary,
}: HeroProps) {
  return (
    <section className="flex min-h-screen items-center bg-[#050816] text-white">
      <div className="mx-auto w-full max-w-7xl px-6 py-32">
        <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">
          AI Business Automation
        </span>

        <h1 className="mt-8 text-5xl font-black leading-tight sm:text-6xl">
          {title1}
          <br />
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            {title2}
          </span>
        </h1>

        <p className="mt-8 max-w-2xl text-xl leading-8 text-slate-300">
          {description}
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="https://wa.me/972544777277"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-cyan-400 px-8 py-4 font-bold text-black transition hover:bg-cyan-300"
          >
            {primary}
          </a>

          <a
            href="#demo"
            className="rounded-full border border-slate-600 px-8 py-4 transition hover:border-cyan-400"
          >
            {secondary}
          </a>
        </div>
      </div>
    </section>
  );
}