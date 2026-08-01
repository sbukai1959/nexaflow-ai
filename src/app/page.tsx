"use client";

import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import AutomationSolutions from "./components/AutomationSolutions";
import Process from "./components/Process";
import Contact from "./components/Contact";
import CaseStudy from "./components/CaseStudy";
import { ROICalculator } from "./components/ROICalculator";
import Pricing from "./components/Pricing";
import Footer from "./components/Footer";
import FAQ from "./components/FAQ";
import Reveal from "./components/Reveal";
import { translations } from "./data/translations";

type Language = "he" | "en";

export default function Home() {
  const [language, setLanguage] = useState<Language>("he");
  const text = translations[language];

  function toggleLanguage() {
    setLanguage((current) => (current === "he" ? "en" : "he"));
  }

  return (
    <main
      id="top"
      dir={language === "he" ? "rtl" : "ltr"}
      className="min-h-screen overflow-x-hidden bg-[#020817]"
    >
      <Header language={language} onLanguageChange={toggleLanguage} />

      <Reveal duration={850} distance={18}>
        <Hero
          language={language}
          title1={text.hero.title1}
          title2={text.hero.title2}
          description={text.hero.description}
          primary={text.hero.primary}
          secondary={text.hero.secondary}
          stats={text.hero.stats}
          workflow={text.hero.workflow}
          steps={text.hero.steps}
        />
      </Reveal>

      <Reveal>
        <Services language={language} />
      </Reveal>

      <Reveal delay={80}>
        <AutomationSolutions language={language} />
      </Reveal>

      <Reveal delay={80}>
        <Process language={language} />
      </Reveal>

      <Reveal delay={80}>
        <CaseStudy language={language} />
      </Reveal>

      <Reveal delay={80}>
        <ROICalculator language={language} />
      </Reveal>

      <Reveal delay={80}>
        <Pricing language={language} />
      </Reveal>

      <Reveal delay={80}>
        <Contact language={language} />
      </Reveal>

      <Reveal delay={80}>
        <FAQ language={language} />
      </Reveal>

      <Footer language={language} />
    </main>
  );
}
