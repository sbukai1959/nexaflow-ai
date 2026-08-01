"use client";

import { FormEvent, useMemo, useState } from "react";

type Language = "he" | "en";

type ContactProps = {
  language?: Language;
};

type FormState = {
  name: string;
  business: string;
  phone: string;
  email: string;
  challenge: string;
};

const WHATSAPP_NUMBER = "972500000000";
const CONTACT_EMAIL = "hello@nexaflow.ai";

const contactContent = {
  he: {
    eyebrow: "בואו נתחיל",
    title: "ספרו לנו איזה תהליך מעכב את העסק",
    subtitle:
      "נבדוק יחד היכן אפשר לחסוך זמן, לצמצם עבודה ידנית ולבנות מערכת שעובדת בצורה חכמה יותר.",
    formTitle: "השאירו פרטים",
    formSubtitle: "נחזור אליכם תוך יום עסקים אחד.",
    name: "שם מלא",
    namePlaceholder: "איך קוראים לכם?",
    business: "שם העסק",
    businessPlaceholder: "שם החברה או העסק",
    phone: "טלפון",
    phonePlaceholder: "050-0000000",
    email: "אימייל",
    emailPlaceholder: "name@company.com",
    challenge: "איזה תהליך תרצו לשפר?",
    challengePlaceholder:
      "ספרו בקצרה מה גוזל זמן, יוצר טעויות או דורש יותר מדי עבודה ידנית...",
    submit: "שליחת פרטים",
    sending: "פותח WhatsApp...",
    required: "נא למלא שם וטלפון",
    privacy: "הפרטים שלכם נשמרים לצורך יצירת קשר בלבד.",
    directTitle: "מעדיפים לדבר ישירות?",
    whatsappTitle: "WhatsApp",
    whatsappText: "שלחו הודעה ונחזור אליכם בהקדם.",
    emailTitle: "אימייל",
    responseTitle: "זמן תגובה",
    responseText: "עד יום עסקים אחד",
    benefitsTitle: "מה קורה אחרי שפונים?",
    benefits: [
      {
        title: "שיחת היכרות קצרה",
        text: "נבין את העסק, המערכות והתהליך שדורש שיפור.",
      },
      {
        title: "זיהוי הזדמנויות",
        text: "נאתר היכן אוטומציה ו־AI יכולים לייצר את הערך הגבוה ביותר.",
      },
      {
        title: "הצעה ברורה",
        text: "תקבלו היקף עבודה, לוח זמנים והצעת מחיר ללא התחייבות.",
      },
    ],
    whatsappMessage: "שלום NexaFlow, אשמח לבדוק פתרון אוטומציה לעסק שלי.",
  },
  en: {
    eyebrow: "Let us get started",
    title: "Tell us which process is slowing your business down",
    subtitle:
      "Together, we will identify where you can save time, reduce manual work and build a smarter operating system.",
    formTitle: "Leave your details",
    formSubtitle: "We will get back to you within one business day.",
    name: "Full name",
    namePlaceholder: "What is your name?",
    business: "Business name",
    businessPlaceholder: "Company or business name",
    phone: "Phone",
    phonePlaceholder: "050-0000000",
    email: "Email",
    emailPlaceholder: "name@company.com",
    challenge: "Which process would you like to improve?",
    challengePlaceholder:
      "Briefly describe what consumes time, creates errors or requires too much manual work...",
    submit: "Send details",
    sending: "Opening WhatsApp...",
    required: "Please enter your name and phone number",
    privacy: "Your details are used only to contact you.",
    directTitle: "Prefer to talk directly?",
    whatsappTitle: "WhatsApp",
    whatsappText: "Send us a message and we will respond shortly.",
    emailTitle: "Email",
    responseTitle: "Response time",
    responseText: "Within one business day",
    benefitsTitle: "What happens after you contact us?",
    benefits: [
      {
        title: "Short discovery call",
        text: "We learn about your business, systems and the process that needs improvement.",
      },
      {
        title: "Opportunity mapping",
        text: "We identify where automation and AI can create the highest value.",
      },
      {
        title: "A clear proposal",
        text: "You receive scope, timeline and pricing with no obligation.",
      },
    ],
    whatsappMessage:
      "Hello NexaFlow, I would like to explore an automation solution for my business.",
  },
};

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="h-5 w-5 shrink-0"
    >
      <circle cx="10" cy="10" r="9" className="fill-blue-50" />
      <path
        d="m6.7 10.2 2.1 2.1 4.6-4.8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-[#8edcff]"
      />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-6 w-6"
    >
      <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z" />
      <path d="M8.5 8.5c.5 3 2 4.5 5 5" />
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
      className="h-6 w-6"
    >
      <path d="M4 6h16v12H4z" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-6 w-6"
    >
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v5l3 2" />
    </svg>
  );
}

export default function Contact({ language = "he" }: ContactProps) {
  const content = contactContent[language];
  const isHebrew = language === "he";

  const [form, setForm] = useState<FormState>({
    name: "",
    business: "",
    phone: "",
    email: "",
    challenge: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const whatsappUrl = useMemo(() => {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      content.whatsappMessage,
    )}`;
  }, [content.whatsappMessage]);

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name.trim() || !form.phone.trim()) {
      setError(content.required);
      return;
    }

    setError("");
    setSubmitting(true);

    const message = [
      content.whatsappMessage,
      "",
      `${content.name}: ${form.name}`,
      `${content.business}: ${form.business || "-"}`,
      `${content.phone}: ${form.phone}`,
      `${content.email}: ${form.email || "-"}`,
      `${content.challenge}:`,
      form.challenge || "-",
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message,
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitting(false);
  };

  const inputClassName =
    "w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-base text-white outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#35d7ff] focus:bg-[#0a1d36] focus:ring-4 focus:ring-[#168cff]/20";

  return (
    <section
      id="contact"
      dir={isHebrew ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-[#04101f] pt-16 pb-20 text-white sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#35d7ff]/35 to-transparent" />
        <div className="absolute -left-40 top-24 h-96 w-96 rounded-full bg-[#0787ff]/12 blur-[120px]" />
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

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
          <div className="rounded-[30px] border border border-[#168cff]/20 bg-gradient-to-br from-[#0b213d]/95 via-[#091a31]/95 to-[#061225]/95 p-5 shadow-[0_28px_90px_rgba(0,0,0,.30)] sm:p-8 lg:p-10">
            <div>
              <h3 className="text-2xl font-extrabold text-white">
                {content.formTitle}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                {content.formSubtitle}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-bold text-slate-300">
                    {content.name}
                  </span>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(event) =>
                      handleChange("name", event.target.value)
                    }
                    placeholder={content.namePlaceholder}
                    className={inputClassName}
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-bold text-slate-300">
                    {content.business}
                  </span>
                  <input
                    type="text"
                    value={form.business}
                    onChange={(event) =>
                      handleChange("business", event.target.value)
                    }
                    placeholder={content.businessPlaceholder}
                    className={inputClassName}
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-bold text-slate-300">
                    {content.phone}
                  </span>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(event) =>
                      handleChange("phone", event.target.value)
                    }
                    placeholder={content.phonePlaceholder}
                    className={inputClassName}
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-bold text-slate-300">
                    {content.email}
                  </span>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(event) =>
                      handleChange("email", event.target.value)
                    }
                    placeholder={content.emailPlaceholder}
                    className={inputClassName}
                  />
                </label>
              </div>

              <label className="mt-6 block">
                <span className="mb-2 block text-sm font-bold text-slate-300">
                  {content.challenge}
                </span>
                <textarea
                  rows={4}
                  value={form.challenge}
                  onChange={(event) =>
                    handleChange("challenge", event.target.value)
                  }
                  placeholder={content.challengePlaceholder}
                  className={`${inputClassName} resize-none`}
                />
              </label>

              {error && (
                <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                  {error}
                </p>
              )}

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-12 w-full sm:w-auto items-center justify-center rounded-2xl bg-gradient-to-r from-[#0787ff] to-[#0567d8] px-7 py-3 text-sm font-extrabold text-white shadow-[0_18px_50px_rgba(7,135,255,.24)] transition hover:-translate-y-0.5 hover:from-[#159cff] hover:to-[#0787ff] focus:outline-none focus:ring-4 focus:ring-[#168cff]/20 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? content.sending : content.submit}
                </button>

                <p className="text-xs leading-5 text-slate-500">
                  {content.privacy}
                </p>
              </div>
            </form>
          </div>

          <div className="space-y-6">
            <div className="rounded-[30px] border border-slate-200 bg-slate-950 p-6 text-white shadow-[0_24px_70px_rgba(15,23,42,0.16)] sm:p-8">
              <h3 className="text-2xl font-extrabold">{content.directTitle}</h3>

              <div className="mt-7 space-y-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition hover:bg-white/[0.1]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white">
                    <WhatsAppIcon />
                  </span>
                  <span>
                    <span className="block text-sm font-extrabold text-white">
                      {content.whatsappTitle}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-slate-300">
                      {content.whatsappText}
                    </span>
                  </span>
                </a>

                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition hover:bg-white/[0.1]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white">
                    <MailIcon />
                  </span>
                  <span>
                    <span className="block text-sm font-extrabold text-white">
                      {content.emailTitle}
                    </span>
                    <span className="mt-1 block text-xs text-slate-300">
                      {CONTACT_EMAIL}
                    </span>
                  </span>
                </a>

                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white">
                    <ClockIcon />
                  </span>
                  <span>
                    <span className="block text-sm font-extrabold text-white">
                      {content.responseTitle}
                    </span>
                    <span className="mt-1 block text-xs text-slate-300">
                      {content.responseText}
                    </span>
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-[30px] border border-[#168cff]/20 bg-gradient-to-br from-[#0a1d36] to-[#07172b] p-6 sm:p-8">
              <h3 className="text-xl font-extrabold text-white">
                {content.benefitsTitle}
              </h3>

              <div className="mt-6 space-y-5">
                {content.benefits.map((benefit) => (
                  <div key={benefit.title} className="flex items-start gap-3">
                    <CheckIcon />
                    <div>
                      <p className="text-sm font-extrabold text-white">
                        {benefit.title}
                      </p>
                      <p className="mt-1 text-sm leading-6 text-slate-300">
                        {benefit.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
