import { translations } from "../data/translations";

type Language = "he" | "en";

type HeaderProps = {
  language: Language;
  onLanguageChange: () => void;
};

export default function Header({ language, onLanguageChange }: HeaderProps) {
  const text = translations[language];

  const navLinkClassName =
    "relative py-2 text-[15px] font-semibold text-slate-300 transition duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-center after:scale-x-0 after:bg-gradient-to-r after:from-[#0787ff] after:to-[#35d7ff] after:transition-transform after:duration-200 hover:text-white hover:after:scale-x-100";

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#168cff]/15 bg-[#020817]/95 backdrop-blur-2xl">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#168cff]/35 to-transparent" />

      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-5 lg:px-8">
        <a href="#top" className="group flex items-center gap-2.5 sm:gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-[#35d7ff]/30 bg-gradient-to-br from-[#0b97ff] via-[#0876e8] to-[#0346a3] shadow-[0_0_28px_rgba(7,135,255,0.22)] transition duration-300 group-hover:shadow-[0_0_40px_rgba(7,135,255,0.4)] sm:h-11 sm:w-11">
            <span className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />

            <span className="relative text-lg font-extrabold leading-none text-white sm:text-xl">
              N
            </span>
          </div>

          <div>
            <div className="text-lg font-extrabold tracking-[-0.035em] text-white sm:text-xl">
              Nexa<span className="text-[#159cff]">Flow</span>
            </div>

            <div className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.18em] text-slate-400 sm:text-[10px]">
              Connect. Automate. Grow.
            </div>
          </div>
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          <a href="#services" className={navLinkClassName}>
            {text.nav.services}
          </a>

          <a href="#process" className={navLinkClassName}>
            {text.nav.process}
          </a>

          <a href="#pricing" className={navLinkClassName}>
            {text.nav.pricing}
          </a>

          <a href="#contact" className={navLinkClassName}>
            {text.nav.contact}
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onLanguageChange}
            className="inline-flex min-w-12 items-center justify-center rounded-full border border-[#168cff]/25 bg-white/[0.04] px-3 py-2 text-xs font-bold text-slate-200 transition duration-200 hover:border-[#35d7ff]/45 hover:bg-[#0787ff]/10 hover:text-white sm:min-w-14 sm:px-4 sm:text-sm"
          >
            {language === "he" ? "EN" : "עברית"}
          </button>

          <a
            href="https://wa.me/972544777277"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center justify-center rounded-full border border-[#35d7ff]/25 bg-gradient-to-r from-[#0787ff] to-[#0567d8] px-6 py-4 text-sm font-bold !text-white shadow-[0_14px_38px_rgba(7,135,255,0.24)] transition duration-200 hover:-translate-y-0.5 hover:from-[#159cff] hover:to-[#0787ff] hover:shadow-[0_18px_48px_rgba(7,135,255,0.34)] sm:inline-flex"
          >
            {text.hero.primary}
          </a>
        </div>
      </div>
    </header>
  );
}
