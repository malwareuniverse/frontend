import { House, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-slate-800">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-6 text-sm text-gray-600 sm:px-6 lg:px-8 dark:text-slate-400">
        <a
          href="/"
          className="inline-flex items-center gap-2 hover:text-indigo-600 dark:hover:text-indigo-400"
        >
          <House className="h-4 w-4 shrink-0" aria-hidden="true" />
          Malwareuniverse
        </a>
        <a
          href="/datenschutz/"
          className="inline-flex items-center gap-2 hover:text-indigo-600 dark:hover:text-indigo-400"
        >
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          Datenschutzerklärung / Privacy Policy
        </a>
      </div>
    </footer>
  );
}
