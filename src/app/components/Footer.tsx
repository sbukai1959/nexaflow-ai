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
      className="relative overflow-hidden border-t border-[#168cff]/15 bg-[#020817] text-white"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#0787ff]/10 blur-[110px]" />
        <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#35d7ff]/7 blur-[110px]" />

        <div
          className="absolute inset-0 opacity-[0.1]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(41,139,255,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(41,139,255,.045) 1px, transparent 1px)",
            backgroundSize: "58px 58px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-10 sm:px-6 sm:pb-14 sm:pt-12 lg:px-8 lg:pb-16 lg:pt-14">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.9fr_1fr] lg:gap-10">
          <div>
            <a
              href="#top"
              className="group inline-flex items-center gap-3"
              aria-label="NexaFlow"
            >
              <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-[#35d7ff]/30 bg-gradient-to-br from-[#0b97ff] via-[#0876e8] to-[#0346a3] text-base font-black shadow-[0_0_24px_rgba(7,135,255,0.2)] transition duration-300 group-hover:shadow-[0_0_36px_rgba(7,135,255,0.34)] sm:h-12 sm:w-12 sm:rounded-2xl sm:text-lg">
                <span className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
                <span className="relative">N</span>
              </span>

              <span>
                <span className="block text-lg font-extrabold tracking-tight text-white sm:text-xl">
                  Nexa<span className="text-[#159cff]">Flow</span>
                </span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8edcff] sm:text-xs">
                  Connect. Automate. Grow.
                </span>
              </span>
            </a>

            <p className="mt-5 max-w-md text-sm leading-7 text-slate-300">
              {content.description}
            </p>

            <a
              href="#top"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#168cff]/25 bg-white/[0.04] px-4 py-2.5 text-sm font-bold text-slate-200 transition hover:border-[#35d7ff]/40 hover:bg-[#0787ff]/10 hover:text-white"
            >
              <ArrowUpIcon />
              {content.backToTop}
            </a>
          </div>

          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-[0.16em] text-white">
              {content.navigationTitle}
            </h3>

            <nav className="mt-4 space-y-2.5">
              {navigationLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-sm text-slate-400 transition hover:text-[#8edcff]"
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

            <div className="mt-4 space-y-2.5">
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

            <div className="mt-4 space-y-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 rounded-2xl border border-[#168cff]/18 bg-white/[0.035] p-3.5 transition hover:border-[#35d7ff]/35 hover:bg-[#0787ff]/10"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#168cff]/20 bg-[#0787ff]/12 text-[#8edcff] transition group-hover:shadow-[0_0_20px_rgba(7,135,255,0.22)]">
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
                className="group flex items-center gap-3 rounded-2xl border border-[#168cff]/18 bg-white/[0.035] p-3.5 transition hover:border-[#35d7ff]/35 hover:bg-[#0787ff]/10"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#168cff]/20 bg-[#0787ff]/12 text-[#8edcff] transition group-hover:shadow-[0_0_20px_rgba(7,135,255,0.22)]">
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

        <div className="mt-10 border-t border-[#168cff]/15 pt-6">
          <div className="flex flex-col gap-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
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
