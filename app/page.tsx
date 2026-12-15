import {
  Activity,
  ArrowRight,
  Award,
  Boxes,
  BrainCircuit,
  Briefcase,
  Check,
  ChevronDown,
  Cloud,
  Code2,
  Database,
  Download,
  ExternalLink,
  FileText,
  FolderGit2,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  Rocket,
  Send,
  Server,
  type LucideIcon,
} from "lucide-react";
import { CopyEmail } from "@/components/copy-email";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import {
  credentials,
  experience,
  featuredWork,
  focusAreas,
  heroStats,
  projects,
  skillGroups,
  work,
  type Credential,
  type FocusArea,
  type SkillGroup,
} from "@/content/profile";
import { site } from "@/content/site";

const focusIcons: Record<FocusArea["icon"], LucideIcon> = { ai: BrainCircuit, backend: Server, cloud: Cloud };
const skillIcons: Record<SkillGroup["icon"], LucideIcon> = {
  code: Code2,
  ai: BrainCircuit,
  database: Database,
  cloud: Cloud,
  activity: Activity,
  globe: Globe,
};

const container = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const alt = "bg-linear-to-b from-slate-50 to-white py-20 sm:py-28 dark:from-ink-950 dark:to-ink-900";
const primaryButton =
  "group inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-purple-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:shadow-xl hover:shadow-blue-600/30 hover:brightness-110";
const secondaryButton =
  "group inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/70 px-6 py-3 text-base font-semibold text-slate-800 backdrop-blur transition hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-100 dark:hover:border-blue-500 dark:hover:text-blue-300";

function Chips({ items, label }: { items: string[]; label: string }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={label}>
      {items.map((item) => (
        <li key={item} className="chip">
          {item}
        </li>
      ))}
    </ul>
  );
}

function ResultBadge({ children }: { children: string }) {
  return (
    <p className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800 ring-1 ring-emerald-600/15 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-400/20">
      <Check className="size-3.5" aria-hidden="true" />
      {children}
    </p>
  );
}

/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16 sm:pt-28">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="animate-blob absolute top-20 left-4 size-64 rounded-full bg-blue-400 opacity-20 blur-3xl sm:left-10 sm:size-80 dark:opacity-25" />
        <div className="animate-blob absolute top-40 right-4 size-64 rounded-full bg-purple-400 opacity-20 blur-3xl [animation-delay:6s] sm:right-10 sm:size-80 dark:opacity-25" />
        <div className="animate-blob absolute bottom-0 left-1/3 size-64 rounded-full bg-pink-400 opacity-15 blur-3xl [animation-delay:12s] sm:size-80" />
        <div className="bg-grid absolute inset-0" />
      </div>

      <div className={container}>
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div className="animate-rise order-2 text-center lg:order-1 lg:text-left">
            <h1 id="hero-title" className="text-5xl leading-[1.05] font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
              <span className="gradient-text">{site.name}</span>
            </h1>
            <p className="mt-4 text-xl font-semibold text-slate-800 sm:text-2xl md:text-3xl dark:text-slate-100">
              Backend Engineer <span className="text-slate-400 dark:text-slate-500">·</span> AI Systems
            </p>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0 dark:text-slate-300">
              {site.intro}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <a href="#work" className={primaryButton}>
                See my work
                <ArrowRight className="size-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
              <a href={site.resumePdf} download className={secondaryButton}>
                <Download className="size-5 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                Download résumé
              </a>
            </div>

            <ul className="mt-6 flex items-center justify-center gap-2 lg:justify-start">
              {[
                { href: site.github, label: "GitHub", icon: <GitHubIcon className="size-5" /> },
                { href: site.linkedin, label: "LinkedIn", icon: <LinkedInIcon className="size-5" /> },
                { href: `mailto:${site.email}`, label: "Email", icon: <Mail className="size-5" aria-hidden="true" /> },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    aria-label={link.label}
                    rel={link.href.startsWith("http") ? "me noopener" : undefined}
                    className="inline-flex size-11 items-center justify-center rounded-xl border border-slate-200 bg-white/70 text-slate-600 transition hover:-translate-y-0.5 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-blue-300"
                  >
                    {link.icon}
                  </a>
                </li>
              ))}
            </ul>

            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
              {heroStats.map((stat) => (
                <div key={stat.label} className="flex flex-col text-center lg:text-left">
                  <dt className="mt-1 text-xs leading-snug text-slate-500 sm:text-sm dark:text-slate-400">{stat.label}</dt>
                  <dd className="order-first text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums sm:text-4xl dark:text-white">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="animate-rise order-1 lg:order-2 [animation-delay:150ms]">
            <div className="relative mx-auto size-60 sm:size-80 lg:size-96">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-full bg-[conic-gradient(from_180deg,#3b82f6,#a855f7,#ec4899,#3b82f6)] opacity-75 blur-[3px]"
              />
              <div className="absolute inset-0 overflow-hidden rounded-full bg-white shadow-2xl ring-4 ring-white dark:bg-slate-900 dark:ring-ink-900">
                <picture>
                  <source
                    type="image/webp"
                    srcSet="/images/daniel-koryat-320.webp 320w, /images/daniel-koryat-640.webp 640w"
                    sizes="(min-width: 1024px) 384px, (min-width: 640px) 320px, 240px"
                  />
                  <img
                    src="/images/daniel-koryat-640.jpg"
                    srcSet="/images/daniel-koryat-320.jpg 320w, /images/daniel-koryat-640.jpg 640w"
                    sizes="(min-width: 1024px) 384px, (min-width: 640px) 320px, 240px"
                    alt="Daniel Koryat"
                    width={640}
                    height={640}
                    fetchPriority="high"
                    className="size-full object-cover"
                  />
                </picture>
              </div>
              {[
                { label: "Py", title: "Python", pos: "-right-2 top-6", color: "bg-blue-600", delay: "0s" },
                { label: "AI", title: "LLMs and RAG", pos: "-right-6 top-1/2 sm:-right-8", color: "bg-purple-600", delay: "1.1s" },
                { label: "AWS", title: "AWS", pos: "-left-4 bottom-8", color: "bg-orange-700", delay: "0.55s" },
              ].map((badge) => (
                <div
                  key={badge.label}
                  aria-hidden="true"
                  title={badge.title}
                  style={{ animationDelay: badge.delay }}
                  className={`animate-float absolute ${badge.pos} rounded-2xl bg-white p-2 shadow-xl ring-1 ring-black/5 dark:bg-slate-800 dark:ring-white/10`}
                >
                  <div className={`flex size-10 items-center justify-center rounded-xl text-xs font-bold text-white ${badge.color}`}>
                    {badge.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 hidden justify-center sm:flex">
          <a
            href="#about"
            aria-label="Scroll to the next section"
            className="animate-float inline-flex size-11 items-center justify-center rounded-full text-slate-400 transition-colors hover:text-slate-700 dark:hover:text-slate-200"
          >
            <ChevronDown className="size-6" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function About() {
  return (
    <section aria-labelledby="about-title" id="about" className="py-20 sm:py-28">
      <div className={container}>
        <SectionHeading
          id="about-title"
          icon={Layers}
          eyebrow="Focus"
          title="What I Do"
          description="The three areas I work in on a production AI platform."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {focusAreas.map((area, index) => {
            const Icon = focusIcons[area.icon];
            return (
              <article
                key={area.title}
                data-reveal
                style={{ "--reveal-delay": `${index * 100}ms` } as React.CSSProperties}
                className="surface card-hover p-6 sm:p-8"
              >
                <div className="icon-tile size-12">
                  <Icon className="size-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">{area.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-300">{area.text}</p>
                <div className="mt-5">
                  <Chips items={area.tags} label={`${area.title} technologies`} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Work() {
  return (
    <section
      aria-labelledby="work-title"
      id="work"
      className={alt}
    >
      <div className={container}>
        <SectionHeading
          id="work-title"
          icon={Rocket}
          eyebrow="Production"
          title="Selected Work"
          description="A few of the systems I built. The résumé has the full list."
        />

        <article data-reveal className="surface relative overflow-hidden p-6 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-purple-500/10 blur-3xl"
          />
          <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-center">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-blue-700 uppercase dark:text-blue-400">Featured</p>
              <h3 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">{featuredWork.title}</h3>
              <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">{featuredWork.text}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <ResultBadge>{featuredWork.result}</ResultBadge>
              </div>
              <div className="mt-5">
                <Chips items={featuredWork.tags} label="Technologies" />
              </div>
            </div>

            {featuredWork.flow ? (
              <figure className="rounded-2xl border border-slate-200 bg-white/80 p-5 sm:p-6 dark:border-slate-700/60 dark:bg-ink-950/60">
                <figcaption className="mb-4 font-mono text-xs text-slate-500 dark:text-slate-400">
                  How a question is answered
                </figcaption>
                <ol className="flex flex-col items-stretch gap-2">
                  {featuredWork.flow.map((step, index) => (
                    <li key={step.label} className="flex flex-col items-center gap-2">
                      {step.parallel ? (
                        <div className="grid w-full grid-cols-2 gap-2">
                          {step.parallel.map((branch) => (
                            <div
                              key={branch.label}
                              className="rounded-xl border border-blue-200 bg-blue-50 px-3 py-2.5 text-center dark:border-blue-500/30 dark:bg-blue-500/10"
                            >
                              <p className="text-sm font-semibold text-blue-900 dark:text-blue-100">{branch.label} search</p>
                              <p className="font-mono text-xs text-blue-700 dark:text-blue-300">{branch.detail}</p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div
                          className={`w-full rounded-xl px-3 py-2.5 text-center ${
                            index === featuredWork.flow!.length - 1
                              ? "bg-linear-to-r from-blue-600 to-purple-600 text-white"
                              : "border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/60"
                          }`}
                        >
                          <p
                            className={`text-sm font-semibold ${
                              index === featuredWork.flow!.length - 1 ? "" : "text-slate-900 dark:text-slate-100"
                            }`}
                          >
                            {step.label}
                          </p>
                          {step.detail ? (
                            <p className="font-mono text-xs text-slate-500 dark:text-slate-400">{step.detail}</p>
                          ) : null}
                        </div>
                      )}
                      {index < featuredWork.flow!.length - 1 ? (
                        <ChevronDown className="size-4 text-slate-400" aria-hidden="true" />
                      ) : null}
                    </li>
                  ))}
                </ol>
              </figure>
            ) : null}
          </div>
        </article>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {work.map((item, index) => (
            <article
              key={item.title}
              data-reveal
              style={{ "--reveal-delay": `${index * 100}ms` } as React.CSSProperties}
              className="surface card-hover flex flex-col p-6"
            >
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{item.title}</h3>
              <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-slate-600 dark:text-slate-300">{item.text}</p>
              <div className="mt-5">
                <ResultBadge>{item.result}</ResultBadge>
              </div>
              <div className="mt-4">
                <Chips items={item.tags} label="Technologies" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Experience() {
  return (
    <section aria-labelledby="experience-title" id="experience" className="py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="experience-title" icon={Briefcase} eyebrow="Career" title="Experience" />

        <article data-reveal className="surface p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="icon-tile size-12 shrink-0">
                <Briefcase className="size-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">{experience.role}</h3>
                <p className="mt-1 text-slate-700 dark:text-slate-200">
                  <span className="font-semibold">{experience.company}</span>
                  <span className="text-slate-400 dark:text-slate-500"> · </span>
                  {experience.context}
                </p>
              </div>
            </div>
            <p className="text-sm font-medium whitespace-nowrap text-slate-500 sm:pt-1.5 dark:text-slate-400">
              {experience.period}
            </p>
          </div>
          <p className="mt-5 leading-relaxed text-slate-600 sm:pl-16 dark:text-slate-300">{experience.description}</p>
          <p className="mt-5 sm:pl-16">
            <a
              href={site.resumePdf}
              download
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 underline-offset-4 hover:underline dark:text-blue-400"
            >
              <Download className="size-4" aria-hidden="true" />
              Full details in my résumé (PDF)
            </a>
          </p>
        </article>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Skills() {
  return (
    <section
      aria-labelledby="skills-title"
      id="skills"
      className="py-20 sm:py-28"
    >
      <div className={container}>
        <SectionHeading
          id="skills-title"
          icon={Boxes}
          eyebrow="Toolkit"
          title="Technical Skills"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = skillIcons[group.icon];
            return (
              <article
                key={group.title}
                data-reveal
                style={{ "--reveal-delay": `${(index % 3) * 100}ms` } as React.CSSProperties}
                className="surface card-hover p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="icon-tile size-10">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{group.title}</h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={group.title}>
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Projects() {
  return (
    <section aria-labelledby="projects-title" id="projects" className={alt}>
      <div className={container}>
        <SectionHeading
          id="projects-title"
          icon={FolderGit2}
          eyebrow="Open source"
          title="Side Projects"
          description="Two products I build and run on my own. Both are live and open source."
        />
        <div className="grid gap-8 lg:grid-cols-2">
          {projects.map((project, index) => (
            <article
              key={project.name}
              data-reveal
              style={{ "--reveal-delay": `${index * 120}ms` } as React.CSSProperties}
              className="surface card-hover group flex flex-col overflow-hidden"
            >
              <a
                href={project.live}
                tabIndex={-1}
                aria-hidden="true"
                className="relative block aspect-[8/5] overflow-hidden border-b border-slate-200 bg-slate-100 dark:border-slate-700/60 dark:bg-slate-800"
              >
                <picture>
                  <source type="image/webp" srcSet={`${project.image}.webp`} />
                  <img
                    src={`${project.image}.jpg`}
                    alt=""
                    width={800}
                    height={500}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </picture>
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-emerald-700 shadow-sm backdrop-blur dark:bg-slate-900/85 dark:text-emerald-300">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  Live
                </span>
              </a>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{project.name}</h3>
                <p className="mt-1 font-medium text-blue-700 dark:text-blue-400">{project.tagline}</p>
                <div className="mt-3 flex-1">
                  <p className="leading-relaxed text-slate-600 dark:text-slate-300">{project.text}</p>
                  {project.highlights && (
                    <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.highlights.map((point) => (
                        <li key={point} className="flex gap-2">
                          <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-blue-500" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="mt-5">
                  <Chips items={project.tags} label={`${project.name} technologies`} />
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={project.live}
                    className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                  >
                    <ExternalLink className="size-4" aria-hidden="true" />
                    Open {project.name}
                  </a>
                  <a
                    href={project.code}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-blue-400 hover:text-blue-700 dark:border-slate-600 dark:text-slate-100 dark:hover:border-blue-500 dark:hover:text-blue-300"
                  >
                    <GitHubIcon className="size-4" />
                    Source code
                    <span className="sr-only"> for {project.name}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Certificates() {
  const icons: Record<Credential["icon"], LucideIcon> = { cap: GraduationCap, award: Award, cloud: Cloud };
  return (
    <section aria-labelledby="certificates-title" id="certificates" className={alt}>
      <div className={container}>
        <SectionHeading
          id="certificates-title"
          icon={Award}
          eyebrow="Learning"
          title="Certificates & Courses"
        />
        <ul className="grid gap-6 md:grid-cols-3">
          {credentials.map((item, index) => {
            const Icon = icons[item.icon];
            return (
              <li
                key={item.name}
                data-reveal
                style={{ "--reveal-delay": `${index * 100}ms` } as React.CSSProperties}
                className="surface card-hover flex flex-col p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="icon-tile size-12">
                    <Icon className="size-6" aria-hidden="true" />
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    {item.kind}
                  </span>
                </div>
                <h3 className="mt-5 text-lg leading-snug font-bold text-slate-900 dark:text-white">{item.name}</h3>
                <p className="mt-1 font-medium text-blue-700 dark:text-blue-400">{item.issuer}</p>
                <p className="mt-auto pt-4 text-sm text-slate-500 dark:text-slate-400">
                  {item.date}
                  {item.note ? ` · ${item.note}` : ""}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Contact() {
  const channels = [
    {
      icon: <LinkedInIcon className="size-6" />,
      label: "LinkedIn",
      value: "in/daniel-koryat",
      href: site.linkedin,
    },
    {
      icon: <GitHubIcon className="size-6" />,
      label: "GitHub",
      value: "danielkoryat",
      href: site.github,
    },
  ];

  return (
    <section
      aria-labelledby="contact-title"
      id="contact"
      className="py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="contact-title"
          icon={Send}
          eyebrow="Contact"
          title="Get in Touch"
          description="Email is the fastest way to reach me."
        />

        <div data-reveal className="surface relative overflow-hidden p-6 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-blue-500/10 blur-3xl"
          />
          <div className="flex flex-col items-center gap-4 text-center">
            <a href={`mailto:${site.email}`} className={primaryButton}>
              <Mail className="size-5" aria-hidden="true" />
              {site.email}
            </a>
            <CopyEmail email={site.email} />
          </div>

          <ul className="mx-auto mt-10 grid max-w-2xl gap-4 sm:grid-cols-2">
            {channels.map((channel) => (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  rel={channel.href.startsWith("http") ? "me noopener" : undefined}
                  className="card-hover flex items-center gap-4 rounded-xl border border-slate-200 bg-white/80 p-4 dark:border-slate-700/60 dark:bg-slate-800/40"
                >
                  <span className="icon-tile size-11 shrink-0">{channel.icon}</span>
                  <span className="min-w-0">
                    <span className="block text-sm text-slate-500 dark:text-slate-400">{channel.label}</span>
                    <span className="block truncate font-semibold text-slate-900 dark:text-white">{channel.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mx-auto mt-6 flex max-w-2xl flex-col items-center justify-between gap-4 rounded-xl border border-dashed border-slate-300 p-5 sm:flex-row dark:border-slate-700">
            <div className="flex items-center gap-3">
              <FileText className="size-6 text-blue-700 dark:text-blue-400" aria-hidden="true" />
              <p className="font-semibold text-slate-900 dark:text-white">Résumé</p>
            </div>
            <div className="flex gap-3">
              <a
                href={site.resumePdf}
                download
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
              >
                <Download className="size-4" aria-hidden="true" />
                Résumé (PDF)
              </a>
              <a
                href={site.resumeDocx}
                download
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-blue-400 hover:text-blue-700 dark:border-slate-600 dark:text-slate-100 dark:hover:border-blue-500 dark:hover:text-blue-300"
              >
                <Download className="size-4" aria-hidden="true" />
                Résumé (Word)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Work />
      <Experience />
      <Projects />
      <Skills />
      <Certificates />
      <Contact />
    </>
  );
}
