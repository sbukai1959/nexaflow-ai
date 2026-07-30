"use client";

import { useState } from "react";
import { translations } from "../data/translations";

type Language = "he" | "en";

export default function Header() {
  const [language, setLanguage] = useState<Language>("he");
  const text = translations[language];

  function toggleLanguage() {
    setLanguage((current) => (current === "he" ? "en" : "he"));
  }

  return (
    <header
      dir={language === "he" ? "rtl" : "ltr"}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/75 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/30 bg-gradient-to-br from-blue-500/30 to-cyan-400/10">
            <span className="text-xl font-black text-cyan-300">N</span>
          </div>

          <div>
            <div className="text-xl font-bold text-white">NexaFlow</div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-slate-400">
              Connect. Automate. Grow.
            </div>
          </div>
        </a>

        <nav className="hidden items-center gap-8 text-sm text-slate-300 lg:flex">
          <a href="#services" className="transition hover:text-white">
            {text.nav.services}
          </a>

          <a href="#process" className="transition hover:text-white">
            {text.nav.process}
          </a>

          <a href="#pricing" className="transition hover:text-white">
            {text.nav.pricing}
          </a>

          <a href="#contact" className="transition hover:text-white">
            {text.nav.contact}
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleLanguage}
            className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-cyan-300/40 hover:bg-white/10"
          >
            {language === "he" ? "EN" : "עברית"}
          </button>

          <a
            href="https://wa.me/972544777277"
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full bg-white px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:scale-[1.03] sm:inline-flex"
          >
            {text.hero.primary}
          </a>
        </div>
      </div>
    </header>
  );
}
