import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Footer } from "~/components/Footer";
import { useDarkMode } from "~/hooks/useDarkMode";
import { privacyContent, type Language } from "./content";

const LANGUAGES: { id: Language; label: string }[] = [
  { id: "de", label: "Deutsch" },
  { id: "en", label: "English" },
];

const linkClass =
  "break-words text-indigo-600 underline hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300";

export function PrivacyPage() {
  const { isDark, toggleDarkMode } = useDarkMode();
  const [language, setLanguage] = useState<Language>(() =>
    navigator.language.toLowerCase().startsWith("de") ? "de" : "en",
  );
  const content = privacyContent[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = `${content.title} | Malware Visualizer`;
  }, [language, content.title]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-gray-700 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-300">
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <a href="/" className={linkClass}>
            {content.back}
          </a>
          <div className="flex items-center gap-2">
            {LANGUAGES.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                lang={id}
                aria-pressed={language === id}
                onClick={() => setLanguage(id)}
                className={`rounded-md px-3 py-1.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none ${
                  language === id
                    ? "bg-indigo-600 text-white"
                    : "hover:bg-gray-200 dark:hover:bg-slate-800"
                }`}
              >
                {label}
              </button>
            ))}
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={content.toggleTheme}
              title={content.toggleTheme}
              className="rounded-md p-2 hover:bg-gray-200 focus:ring-2 focus:ring-indigo-500 focus:outline-none dark:hover:bg-slate-800"
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <h1 className="text-3xl font-bold break-words hyphens-auto text-gray-900 dark:text-white">
          {content.title}
        </h1>
        <p className="mt-2 text-sm">{content.updated}</p>

        {content.sections.map((section, index) => (
          <section key={section.title} className="mt-8 space-y-3 leading-7">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              {index + 1}. {section.title}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.list && (
              <ul className="list-disc space-y-1 pl-6">
                {section.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {section.links?.map(({ label, url }) => (
              <p key={url}>
                <a href={url} rel="noreferrer" className={linkClass}>
                  {label}
                </a>
              </p>
            ))}
          </section>
        ))}
      </main>
      <Footer />
    </div>
  );
}
