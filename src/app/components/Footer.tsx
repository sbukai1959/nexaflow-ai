"use client";

type Language = "he" | "en";

type FooterProps = {
  language?: Language;
};

const WHATSAPP_NUMBER = "972500000000";
const CONTACT_EMAIL = "hello@nexaflow.ai";

const footerContent = {
  he: {
    description:
      "NexaFlow עוזרת לעסקים לחבר מערכות, לצמצם עבודה ידנית ולבנות תהליכים חכמים שמאפשרים לצוות להתמקד בצמיחה.",
    navigationTitle: "ניווט",
    servicesTitle: "פתרונות",
    contactTitle: "יצירת קשר",
    links: {
      home: "ראשי",
      services: "שירותים",
      process: "איך זה עובד",
      roi: "מחשבון ROI",
      pricing: "מסלולים",
      contact: "צור קשר",
    },
    services: [
      "אוטומציות עסקיות",
      "אינטגרציות בין מערכות",
      "סוכני AI לעסקים",
      "Monday, Make ו־n8n",
    ],
    whatsapp: "WhatsApp",
    email: "אימייל",
    response: "מענה תוך יום עסקים",
    rights: "כל הזכויות שמורות.",
    privacy: "מדיניות פרטיות",
    terms: "תנאי שימוש",
    backToTop: "חזרה למעלה",
    whatsappMessage:
      "שלום NexaFlow, אשמח לקבל פרטים על פתרון אוטומציה לעסק שלי.",
  },
  en: {
    description:
      "NexaFlow helps businesses connect systems, reduce manual work and build smarter processes so teams can focus on growth.",
    navigationTitle: "Navigation",
    servicesTitle: "Solutions",
    contactTitle: "Contact",
    links: {
      home: "Home",
      services: "Services",
      process: "How it works",
      roi: "ROI Calculator",
      pricing: "Plans",
      contact: "Contact",
    },
    services: [
      "Business automation",
      "System integrations",
      "AI agents for business",
      "Monday, Make and n8n",
    ],
    whatsapp: "WhatsApp",
    email: "Email",
    response: "Response within one business day",
    rights: "All rights reserved.",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    backToTop: "Back to top",
    whatsappMessage:
      "Hello NexaFlow, I would like more information about an automation solution for my business.",
  },
};

function ArrowUpIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-4 w-4"
    >
      <path d="M10 16V4M5 9l5-5 5 5" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-5 w-5"
    >
      <path d="M4 6h16v12H4z" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function MessageIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-5 w-5"
    >
      <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z" />
      <path d="M8.5 8.5c.5 3 2 4.5 5 5" />
    </svg>
  );
}

export default function Footer({ language = "he" }: FooterProps) {
  const content = footerContent[language];
  const isHebrew = language === "he";
  const currentYear = new Date().getFullYear();

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    content.whatsappMessage,
  )}`;

  const navigationLinks = [
    { label: content.links.home, href: "#top" },
    { label: content.links.services, href: "#services" },
    { label: content.links.process, href: "#process" },
    { label: content.links.roi, href: "#roi" },
    { label: content.links.pricing, href: "#pricing" },
    { label: content.links.contact, href: "#contact" },
  ];

  return (
    <footer
      dir={isHebrew ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-slate-950 text-white"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-blue-700/10 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.9fr_1fr]">
          <div>
            <a
              href="#top"
              className="inline-flex items-center gap-3"
              aria-label="NexaFlow"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-lg font-black shadow-lg shadow-blue-600/20">
                N
              </span>

              <span>
                <span className="block text-xl font-extrabold tracking-tight">
                  NexaFlow
                </span>
                <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-blue-300">
                  Connect. Automate. Grow.
                </span>
              </span>
            </a>

            <p className="mt-6 max-w-md text-sm leading-7 text-slate-300">
              {content.description}
            </p>

            <a
              href="#top"
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2.5 text-sm font-bold text-slate-200 transition hover:bg-white/[0.1] hover:text-white"
            >
              <ArrowUpIcon />
              {content.backToTop}
            </a>
          </div>

          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-[0.16em] text-white">
              {content.navigationTitle}
            </h3>

            <nav className="mt-5 space-y-3">
              {navigationLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-sm text-slate-400 transition hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-[0.16em] text-white">
              {content.servicesTitle}
            </h3>

            <div className="mt-5 space-y-3">
              {content.services.map((service) => (
                <p key={service} className="text-sm text-slate-400">
                  {service}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-[0.16em] text-white">
              {content.contactTitle}
            </h3>

            <div className="mt-5 space-y-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-4 transition hover:bg-white/[0.1]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600/20 text-blue-300">
                  <MessageIcon />
                </span>

                <span>
                  <span className="block text-sm font-extrabold text-white">
                    {content.whatsapp}
                  </span>
                  <span className="mt-1 block text-xs text-slate-400">
                    {content.response}
                  </span>
                </span>
              </a>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-4 transition hover:bg-white/[0.1]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600/20 text-blue-300">
                  <MailIcon />
                </span>

                <span>
                  <span className="block text-sm font-extrabold text-white">
                    {content.email}
                  </span>
                  <span className="mt-1 block break-all text-xs text-slate-400">
                    {CONTACT_EMAIL}
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-7">
          <div className="flex flex-col gap-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {currentYear} NexaFlow. {content.rights}
            </p>

            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <a href="#" className="transition hover:text-slate-300">
                {content.privacy}
              </a>
              <a href="#" className="transition hover:text-slate-300">
                {content.terms}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
