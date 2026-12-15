import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70svh] items-center justify-center px-4 pt-24 pb-16 text-center">
      <div>
        <p className="font-mono text-sm tracking-[0.2em] text-blue-700 uppercase dark:text-blue-400">404</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
          <span className="gradient-text">Page not found</span>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-slate-600 dark:text-slate-300">
          The link may be out of date. Everything on this site is on the home page.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-purple-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110"
        >
          <ArrowLeft className="size-5" aria-hidden="true" />
          Back to the home page
        </Link>
      </div>
    </section>
  );
}
