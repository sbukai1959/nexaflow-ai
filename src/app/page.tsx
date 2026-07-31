"use client";

import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import AutomationSolutions from "./components/AutomationSolutions";
import Process from "./components/Process";
import { translations } from "./data/translations";
import Contact from "./components/Contact";
import CaseStudy from "./components/CaseStudy";
import { ROICalculator } from "./components/ROICalculator";
import Pricing from "./components/Pricing";
import Footer from "./components/Footer";
import FAQ from "./components/FAQ";

type Language = "he" | "en";

export default function Home() {
  const [language, setLanguage] = useState<Language>("he");
  const text = translations[language];

  function toggleLanguage() {
    setLanguage((current) => (current === "he" ? "en" : "he"));
  }

  return (
    <main
      dir={language === "he" ? "rtl" : "ltr"}
      className="min-h-screen bg-white"
    >
      <Header language={language} onLanguageChange={toggleLanguage} />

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

      <Services language={language} />

      <AutomationSolutions language={language} />

      <Process language={language} />

      <CaseStudy language={language} />

      <ROICalculator language={language} />

      <Pricing language={language} />

      <Contact language={language} />
      <FAQ language={language} />
      <Footer language={language} />
    </main>
  );
}
