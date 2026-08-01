"use client";

import { useState } from "react";

type Language = "he" | "en";

type FAQProps = {
  language?: Language;
};

type FAQItem = {
  question: string;
  answer: string;
};

const faqContent = {
  he: {
    eyebrow: "שאלות נפוצות",
    title: "כל מה שחשוב לדעת לפני שמתחילים",
    subtitle:
      "ריכזנו את השאלות הנפוצות ביותר על תהליך העבודה, ההטמעה, התמיכה וההתאמה לעסק שלכם.",
    items: [
      {
        question: "כמה זמן לוקח להקים מערכת אוטומציה?",
        answer:
          "משך ההקמה תלוי בהיקף התהליך ובמספר המערכות שצריך לחבר. תהליך ממוקד יכול לעלות לאוויר בתוך מספר שבועות, בעוד שמערכת רחבה עם כמה מחלקות ואינטגרציות דורשת תכנון והטמעה מדורגים. כבר לאחר שיחת האפיון נוכל להציג לוח זמנים ברור.",
      },
      {
        question: "האם צריך להחליף את המערכות שאנחנו כבר משתמשים בהן?",
        answer:
          "ברוב המקרים לא. המטרה היא לחבר בין המערכות הקיימות ולגרום להן לעבוד יחד בצורה חכמה יותר. אנחנו עובדים עם מערכות כמו Monday, Make, CRM, ERP, WhatsApp, Google Workspace וכלים נוספים, בהתאם לצרכים של העסק.",
      },
      {
        question: "אפשר להתחיל מתהליך אחד בלבד?",
        answer:
          "בהחלט. לעיתים זו הדרך הנכונה ביותר להתחיל. בוחרים תהליך אחד שגוזל זמן, יוצר טעויות או מעכב את הצוות, בונים עבורו פתרון מדויק ורק לאחר שרואים תוצאה ממשיכים לתהליכים נוספים.",
      },
      {
        question: "מה קורה אחרי שהמערכת עולה לאוויר?",
        answer:
          "לאחר העלייה לאוויר אנחנו מבצעים בדיקות, הדרכה לצוות ומעקב אחר העבודה בפועל. לפי הצורך אנו ממשיכים בשיפורים, התאמות, תחזוקה והרחבת המערכת כך שתמשיך להתאים לעסק גם כשהוא גדל.",
      },
      {
        question: "האם הפתרון מתאים גם לעסקים קטנים?",
        answer:
          "כן. לא כל עסק צריך מערכת גדולה. גם אוטומציה ממוקדת יכולה לחסוך שעות עבודה, להפחית טעויות ולשפר את השירות. ההתאמה נעשית לפי היקף הפעילות, התקציב והמטרה העסקית.",
      },
      {
        question: "איך יודעים אילו תהליכים כדאי להפוך לאוטומטיים?",
        answer:
          "במהלך האפיון אנחנו ממפים את העבודה הקיימת ומזהים תהליכים שחוזרים על עצמם, דורשים הזנת מידע ידנית, תלויים במעקב אנושי או גורמים לעיכובים. לאחר מכן מדרגים אותם לפי החיסכון האפשרי, ההשפעה העסקית ומורכבות ההקמה.",
      },
      {
        question: "האם המידע של העסק נשאר מאובטח?",
        answer:
          "אבטחת מידע נלקחת בחשבון כבר בשלב התכנון. אנחנו מצמצמים הרשאות, משתמשים בחיבורים מאובטחים ומגדירים גישה לפי תפקידים. רמת האבטחה המדויקת מותאמת למערכות, לסוג המידע ולדרישות הארגון.",
      },
      {
        question: "האם יש התחייבות ארוכת טווח?",
        answer:
          "מבנה ההתקשרות נקבע בהתאם לפרויקט ולרמת התמיכה הנדרשת. ניתן להתחיל בפרויקט ממוקד, ובהמשך לבחור אם להוסיף תחזוקה, תמיכה והרחבות. הכול מוצג מראש בצורה ברורה בהצעת המחיר.",
      },
      {
        question: "כמה עולה פתרון אוטומציה?",
        answer:
          "המחיר משתנה לפי מספר התהליכים, המערכות והאינטגרציות הנדרשות. לאחר שיחת אפיון קצרה תקבלו הצעה מדויקת שמפרטת את היקף העבודה, לוח הזמנים והעלויות, ללא התחייבות.",
      },
    ] as FAQItem[],
    ctaTitle: "יש לכם שאלה שלא מופיעה כאן?",
    ctaText:
      "נשמח להבין את התהליך שלכם ולבדוק איפה אפשר לחסוך זמן, לצמצם עבודה ידנית ולשפר שליטה.",
    ctaButton: "דברו איתנו",
  },
  en: {
    eyebrow: "Frequently asked questions",
    title: "Everything you need to know before getting started",
    subtitle:
      "Answers to the most common questions about our process, implementation, support and fit for your business.",
    items: [
      {
        question: "How long does it take to build an automation system?",
        answer:
          "The timeline depends on the scope of the process and the number of systems involved. A focused workflow may go live within a few weeks, while a broader system with several departments and integrations is delivered in phases. After discovery, we provide a clear timeline.",
      },
      {
        question: "Do we need to replace the systems we already use?",
        answer:
          "Usually not. The goal is to connect your existing systems and help them work together more effectively. We integrate platforms such as Monday, Make, CRM, ERP, WhatsApp, Google Workspace and other tools based on your needs.",
      },
      {
        question: "Can we begin with only one process?",
        answer:
          "Absolutely. In many cases, that is the best way to start. We select one process that consumes time, creates errors or delays the team, build a focused solution and expand only after the value is proven.",
      },
      {
        question: "What happens after the system goes live?",
        answer:
          "After launch, we test the solution, train the team and monitor real-world usage. When needed, we continue with improvements, maintenance and expansion so the system keeps supporting the business as it grows.",
      },
      {
        question: "Is the service suitable for small businesses?",
        answer:
          "Yes. Not every business needs a large system. A focused automation can still save hours, reduce errors and improve service. The solution is adapted to your activity level, budget and business goal.",
      },
      {
        question: "How do we know which processes should be automated?",
        answer:
          "During discovery, we map the existing workflow and identify repetitive tasks, manual data entry, processes that depend on human follow-up and recurring bottlenecks. We then prioritize opportunities by potential savings, business impact and implementation complexity.",
      },
      {
        question: "Is our business data secure?",
        answer:
          "Security is considered from the planning stage. We minimize permissions, use secure connections and define access by role. The exact security approach is adapted to your systems, data type and organizational requirements.",
      },
      {
        question: "Is there a long-term commitment?",
        answer:
          "The engagement structure depends on the project and the level of ongoing support required. You can begin with a focused project and later decide whether to add maintenance, support or expansion. Everything is presented clearly in the proposal.",
      },
      {
        question: "How much does an automation solution cost?",
        answer:
          "Pricing depends on the number of processes, systems and integrations involved. After a short discovery call, you receive a clear proposal covering scope, timeline and cost, with no obligation.",
      },
    ] as FAQItem[],
    ctaTitle: "Have a question that is not listed here?",
    ctaText:
      "Tell us about your process and we will help identify where you can save time, reduce manual work and improve control.",
    ctaButton: "Talk to us",
  },
};

function PlusIcon({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#35d7ff]/30 bg-white text-[#0787ff] shadow-[0_0_18px_rgba(53,215,255,0.12)] transition duration-300"
    >
      <span className="absolute h-0.5 w-4 rounded-full bg-current" />
      <span
        className={`absolute h-4 w-0.5 rounded-full bg-current transition-transform duration-300 ${
          open ? "rotate-90 opacity-0" : ""
        }`}
      />
    </span>
  );
}

export default function FAQ({ language = "he" }: FAQProps) {
  const content = faqContent[language];
  const isHebrew = language === "he";
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      dir={isHebrew ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-[#04101f] pt-16 pb-20 text-white sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#35d7ff]/35 to-transparent" />
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#0787ff]/12 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#35d7ff]/8 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(41,139,255,.05) 1px, transparent 1px),linear-gradient(90deg, rgba(41,139,255,.05) 1px, transparent 1px)",
            backgroundSize: "58px 58px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-[#8edcff]">
            {content.eyebrow}
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {content.title}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            {content.subtitle}
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-4xl space-y-3.5">
          {content.items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <article
                key={item.question}
                className={`overflow-hidden rounded-2xl border bg-gradient-to-br from-[#0b213d]/95 via-[#091a31]/95 to-[#061225]/95 transition duration-300 ${
                  isOpen
                    ? "border-[#35d7ff]/35 shadow-[0_24px_70px_rgba(7,135,255,.16)]"
                    : "border-[#168cff]/20 shadow-[0_12px_40px_rgba(0,0,0,.18)] hover:border-[#35d7ff]/35"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setOpenIndex((current) =>
                        current === index ? null : index,
                      )
                    }
                    className="flex min-h-[76px] w-full items-center justify-between gap-4 px-5 py-4 text-start sm:min-h-0 sm:gap-5 sm:px-7 sm:py-6"
                  >
                    <span className="text-base font-extrabold leading-7 text-white sm:text-lg">
                      {item.question}
                    </span>

                    <PlusIcon open={isOpen} />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-[#168cff]/15 px-5 py-4 text-sm leading-7 text-slate-300 sm:px-7 sm:py-6 sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mx-auto mt-10 max-w-4xl rounded-[28px] border border-[#168cff]/20 bg-gradient-to-r from-[#0a1d36] to-[#07172b] p-6 text-center shadow-[0_20px_60px_rgba(15,23,42,0.07)] sm:p-8">
          <h3 className="text-2xl font-extrabold text-white">
            {content.ctaTitle}
          </h3>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            {content.ctaText}
          </p>

          <a
            href="#contact"
            className="mt-6 inline-flex min-h-12 items-center justify-center rounded-2xl bg-gradient-to-r from-[#0787ff] to-[#0567d8] px-7 py-3 text-sm font-extrabold text-white shadow-[0_18px_50px_rgba(7,135,255,.24)] transition hover:-translate-y-0.5 hover:from-[#159cff] hover:to-[#0787ff] focus:outline-none focus:ring-4 focus:ring-[#168cff]/20"
          >
            {content.ctaButton}
          </a>
        </div>
      </div>
    </section>
  );
}
