"use client";

import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Process from "./components/Process";
import { ROICalculator } from "./components/ROICalculator";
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
      dir={language === "he" ? "rtl" : "ltr"}
      className="min-h-screen bg-[#050816]"
    >
      <Header
        language={language}
        onLanguageChange={toggleLanguage}
      />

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

      <Services
        badge={text.services.badge}
        title={text.services.title}
        description={text.services.description}
        items={text.services.items}
      />

      <Process
        badge={text.process.badge}
        title={text.process.title}
        description={text.process.description}
        steps={text.process.steps}
      />

      <ROICalculator
        badge={text.roi.badge}
        title={text.roi.title}
        description={text.roi.description}
        labels={text.roi.labels}
      />
    </main>
  );
}