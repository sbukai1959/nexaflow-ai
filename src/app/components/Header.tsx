import { translations } from "../data/translations";

type Language = "he" | "en";

type HeaderProps = {
  language: Language;
  onLanguageChange: () => void;
};

export default function Header({
  language,
  onLanguageChange,
}: HeaderProps) {
  const text = translations[language];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#287fca]">
            <span className="text-xl font-extrabold leading-none text-white">
              N
            </span>
          </div>

          <div>
            <div className="text-xl font-extrabold tracking-[-0.035em] text-[#00182e]">
              NexaFlow
            </div>

            <div className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
              Connect. Automate. Grow.
            </div>
          </div>
        </a>

        <nav className="hidden items-center gap-9 text-[15px] font-semibold text-[#00182e] lg:flex">
          <a
            href="#services"
            className="relative py-2 transition duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-center after:scale-x-0 after:bg-[#287fca] after:transition-transform after:duration-200 hover:text-[#287fca] hover:after:scale-x-100"
          >
            {text.nav.services}
          </a>

          <a
            href="#process"
            className="relative py-2 transition duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-center after:scale-x-0 after:bg-[#287fca] after:transition-transform after:duration-200 hover:text-[#287fca] hover:after:scale-x-100"
          >
            {text.nav.process}
          </a>

          <a
            href="#pricing"
            className="relative py-2 transition duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-center after:scale-x-0 after:bg-[#287fca] after:transition-transform after:duration-200 hover:text-[#287fca] hover:after:scale-x-100"
          >
            {text.nav.pricing}
          </a>

          <a
            href="#contact"
            className="relative py-2 transition duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-center after:scale-x-0 after:bg-[#287fca] after:transition-transform after:duration-200 hover:text-[#287fca] hover:after:scale-x-100"
          >
            {text.nav.contact}
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onLanguageChange}
            className="inline-flex min-w-14 items-center justify-center rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-[#00182e] transition duration-200 hover:border-[#287fca] hover:bg-[#f4f9fd] hover:text-[#287fca]"
          >
            {language === "he" ? "EN" : "עברית"}
          </button>

          <a
            href="https://wa.me/972544777277"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center justify-center rounded-full bg-[#287fca] px-6 py-3 text-sm font-bold !text-white shadow-[0_10px_25px_rgba(40,127,202,0.18)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#1f6fb5] sm:inline-flex"
          >
            {text.hero.primary}
          </a>
        </div>
      </div>
    </header>
  );
}