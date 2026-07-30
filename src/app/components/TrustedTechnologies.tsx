import type { ReactNode } from "react";

type Language = "he" | "en";

type TrustedTechnologiesProps = {
  language: Language;
};

type Technology = {
  name: string;
  category: string;
  icon: ReactNode;
};

const content = {
  he: {
    badge: "הטכנולוגיות שלנו",
    title: "מתחברים לכלים שהעסק שלכם כבר מכיר",
    description:
      "אנחנו בונים פתרונות חכמים באמצעות פלטפורמות מובילות, ומחברים ביניהן בהתאם לצרכים ולתהליכי העבודה של הארגון.",
    disclaimer:
      "שמות המוצרים והמותגים שייכים לבעליהם. הצגתם אינה מעידה על שותפות רשמית או הסמכה מטעמם.",
    technologies: [
      {
        name: "OpenAI",
        category: "Artificial Intelligence",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <circle cx="12" cy="12" r="3" />
            <path d="M12 3.5a4.5 4.5 0 0 1 4.3 5.8 4.5 4.5 0 0 1 1.1 8.3 4.5 4.5 0 0 1-7 2.5 4.5 4.5 0 0 1-6.7-4.6 4.5 4.5 0 0 1 1.9-8 4.5 4.5 0 0 1 6.4-4z" />
          </svg>
        ),
      },
      {
        name: "Monday.com",
        category: "Work Management",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <rect x="3" y="4" width="18" height="16" rx="3" />
            <path d="M7.5 9h9M7.5 13h6M7.5 17h4" />
          </svg>
        ),
      },
      {
        name: "Make",
        category: "Workflow Automation",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <circle cx="6" cy="12" r="2.5" />
            <circle cx="18" cy="6" r="2.5" />
            <circle cx="18" cy="18" r="2.5" />
            <path d="M8.5 11l7-4M8.5 13l7 4" />
          </svg>
        ),
      },
      {
        name: "n8n",
        category: "Workflow Automation",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <circle cx="5" cy="12" r="2" />
            <circle cx="12" cy="6" r="2" />
            <circle cx="19" cy="12" r="2" />
            <circle cx="12" cy="18" r="2" />
            <path d="m6.5 10.5 4-3M13.5 7.5l4 3M17.5 13.5l-4 3M10.5 16.5l-4-3" />
          </svg>
        ),
      },
      {
        name: "Microsoft",
        category: "Business Ecosystem",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <rect x="3" y="3" width="8" height="8" rx="1" />
            <rect x="13" y="3" width="8" height="8" rx="1" />
            <rect x="3" y="13" width="8" height="8" rx="1" />
            <rect x="13" y="13" width="8" height="8" rx="1" />
          </svg>
        ),
      },
      {
        name: "Google",
        category: "Cloud & Productivity",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <circle cx="12" cy="12" r="8" />
            <path d="M20 12h-8M12 12v4" />
          </svg>
        ),
      },
      {
        name: "WhatsApp",
        category: "Business Communication",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <path d="M20 11.5a8 8 0 0 1-11.7 7.1L4 20l1.4-4.1A8 8 0 1 1 20 11.5z" />
            <path d="M9 8.5c.5 2.8 2 4.3 4.8 5.2" />
            <path d="M9.2 8.2 8.5 9.6M14.1 13.6l1.5-.6" />
          </svg>
        ),
      },
      {
        name: "Power BI",
        category: "Business Intelligence",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <rect x="4" y="12" width="3" height="8" rx="1" />
            <rect x="10.5" y="8" width="3" height="12" rx="1" />
            <rect x="17" y="4" width="3" height="16" rx="1" />
          </svg>
        ),
      },
    ] as Technology[],
  },

  en: {
    badge: "Our Technologies",
    title: "Connecting the tools your business already knows",
    description:
      "We build intelligent solutions using leading platforms and connect them according to your organization’s needs and workflows.",
    disclaimer:
      "All product and brand names belong to their respective owners. Their appearance does not imply an official partnership or certification.",
    technologies: [
      {
        name: "OpenAI",
        category: "Artificial Intelligence",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <circle cx="12" cy="12" r="3" />
            <path d="M12 3.5a4.5 4.5 0 0 1 4.3 5.8 4.5 4.5 0 0 1 1.1 8.3 4.5 4.5 0 0 1-7 2.5 4.5 4.5 0 0 1-6.7-4.6 4.5 4.5 0 0 1 1.9-8 4.5 4.5 0 0 1 6.4-4z" />
          </svg>
        ),
      },
      {
        name: "Monday.com",
        category: "Work Management",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <rect x="3" y="4" width="18" height="16" rx="3" />
            <path d="M7.5 9h9M7.5 13h6M7.5 17h4" />
          </svg>
        ),
      },
      {
        name: "Make",
        category: "Workflow Automation",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <circle cx="6" cy="12" r="2.5" />
            <circle cx="18" cy="6" r="2.5" />
            <circle cx="18" cy="18" r="2.5" />
            <path d="M8.5 11l7-4M8.5 13l7 4" />
          </svg>
        ),
      },
      {
        name: "n8n",
        category: "Workflow Automation",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <circle cx="5" cy="12" r="2" />
            <circle cx="12" cy="6" r="2" />
            <circle cx="19" cy="12" r="2" />
            <circle cx="12" cy="18" r="2" />
            <path d="m6.5 10.5 4-3M13.5 7.5l4 3M17.5 13.5l-4 3M10.5 16.5l-4-3" />
          </svg>
        ),
      },
      {
        name: "Microsoft",
        category: "Business Ecosystem",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <rect x="3" y="3" width="8" height="8" rx="1" />
            <rect x="13" y="3" width="8" height="8" rx="1" />
            <rect x="3" y="13" width="8" height="8" rx="1" />
            <rect x="13" y="13" width="8" height="8" rx="1" />
          </svg>
        ),
      },
      {
        name: "Google",
        category: "Cloud & Productivity",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <circle cx="12" cy="12" r="8" />
            <path d="M20 12h-8M12 12v4" />
          </svg>
        ),
      },
      {
        name: "WhatsApp",
        category: "Business Communication",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <path d="M20 11.5a8 8 0 0 1-11.7 7.1L4 20l1.4-4.1A8 8 0 1 1 20 11.5z" />
            <path d="M9 8.5c.5 2.8 2 4.3 4.8 5.2" />
            <path d="M9.2 8.2 8.5 9.6M14.1 13.6l1.5-.6" />
          </svg>
        ),
      },
      {
        name: "Power BI",
        category: "Business Intelligence",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <rect x="4" y="12" width="3" height="8" rx="1" />
            <rect x="10.5" y="8" width="3" height="12" rx="1" />
            <rect x="17" y="4" width="3" height="16" rx="1" />
          </svg>
        ),
      },
    ] as Technology[],
  },
};

export default function TrustedTechnologies({
  language,
}: TrustedTechnologiesProps) {
  const text = content[language];

  return (
    <section
      id="technologies"
      className="relative overflow-hidden bg-white py-28 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-[#247cc9]/20 bg-white px-5 py-2 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#ef4036]" />

            <span className="text-sm font-semibold tracking-wide text-[#247cc9]">
              {text.badge}
            </span>
          </div>

          <h2 className="mt-7 text-4xl font-extrabold tracking-tight text-[#10243a] sm:text-5xl lg:text-6xl">
            {text.title}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            {text.description}
          </p>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {text.technologies.map((technology) => (
            <article
              key={technology.name}
              className="group relative flex min-h-[180px] flex-col justify-between overflow-hidden rounded-[24px] border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#247cc9]/35 hover:shadow-[0_20px_55px_rgba(16,36,58,0.09)]"
            >
              <div className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[#247cc9] transition-transform duration-300 group-hover:scale-x-100" />

              <div className="flex h-13 w-13 items-center justify-center rounded-2xl border border-[#247cc9]/15 bg-[#247cc9]/5 text-[#247cc9] transition-all duration-300 group-hover:border-[#247cc9]/30 group-hover:bg-[#247cc9] group-hover:text-white">
                {technology.icon}
              </div>

              <div className="mt-8">
                <h3 className="text-xl font-bold tracking-tight text-[#10243a]">
                  {technology.name}
                </h3>

                <p className="mt-2 text-sm font-medium text-slate-500">
                  {technology.category}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-3xl border-t border-slate-200 pt-7 text-center">
          <p className="text-xs leading-6 text-slate-400">{text.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}
