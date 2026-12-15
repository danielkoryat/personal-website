import { ArrowUp, Mail } from "lucide-react";
import { site } from "@/content/site";
import { GitHubIcon, LinkedInIcon } from "./icons";

const iconLink =
  "inline-flex size-10 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-ink-950">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="text-lg font-bold">
              <span className="gradient-text">{site.name}</span>
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{site.role}</p>
          </div>
          <ul className="flex items-center gap-1">
            <li>
              <a href={`mailto:${site.email}`} className={iconLink} aria-label="Email">
                <Mail className="size-5" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={site.github} className={iconLink} aria-label="GitHub" rel="me noopener">
                <GitHubIcon className="size-5" />
              </a>
            </li>
            <li>
              <a href={site.linkedin} className={iconLink} aria-label="LinkedIn" rel="me noopener">
                <LinkedInIcon className="size-5" />
              </a>
            </li>
            <li>
              <a href="#top" className={iconLink} aria-label="Back to top">
                <ArrowUp className="size-5" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
        <p className="mt-8 border-t border-slate-200 pt-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
          © {new Date().getFullYear()} {site.name}. Built with Next.js and Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
