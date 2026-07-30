"use client";

import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import { translations } from "./data/translations";

type Language = "he" | "en";

export default function Home() {
  const [language] = useState<Language>("he");
  const text = translations[language];

  return (
    <main dir={language === "he" ? "rtl" : "ltr"}>
      <Header />

      <Hero
        title1={text.hero.title1}
        title2={text.hero.title2}
        description={text.hero.description}
        primary={text.hero.primary}
        secondary={text.hero.secondary}
      />
    </main>
  );
}