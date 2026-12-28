import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { CaseStudyGallery } from "@/components/case-study-gallery";
import { Header } from "@/components/chrome";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons";
import { projects } from "@/content/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug)!;
  return { title: p.title, description: p.summary };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  const p = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <Header />
      <ViewTransition
        enter={{
          "nav-forward": "nav-forward",
          "nav-back": "nav-back",
          default: "none",
        }}
        exit={{
          "nav-forward": "nav-forward",
          "nav-back": "nav-back",
          default: "none",
        }}
        default="none"
      >
        <main id="main" className="shell pt-8 pb-8 md:pt-12">
          <div className="rise" style={{ "--i": 0 } as React.CSSProperties}>
            <Link
              href="/work"
              transitionTypes={["nav-back"]}
              className="inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-muted transition-colors duration-(--dur-fast) hover:text-accent-ink"
            >
              <ArrowLeftIcon className="size-4" />
              All work
            </Link>

            <div className="mt-5 grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <h1 className="text-[clamp(2.35rem,5.4vw,4.35rem)] leading-[1.0] font-extrabold tracking-[-0.035em] text-ink">
                  {p.title}
                </h1>
                <p className="mt-4 max-w-[56ch] text-[1.125rem] leading-[1.55] text-muted md:text-[1.2rem]">
                  {p.intro}
                </p>
              </div>

              {p.links.length > 0 ? (
                <ul className="flex flex-wrap items-center gap-2.5 lg:col-span-5 lg:justify-end">
                  {p.links.map((l, i) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          i === 0
                            ? "inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-accent px-5 text-[0.9375rem] font-medium text-surface transition-colors duration-(--dur-fast) hover:bg-accent-hover"
                            : "inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-4 text-[0.9375rem] font-medium text-ink transition-colors duration-(--dur-fast) hover:border-accent hover:text-accent-ink"
                        }
                      >
                        {l.label}
                        <ArrowUpRightIcon className="size-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            {/* Structured project facts */}
            <dl className="mt-8 grid gap-6 rounded-card border border-line bg-surface p-6 sm:grid-cols-2 lg:grid-cols-4">
              {p.facts.map(([term, detail]) => (
                <div key={term}>
                  <dt className="text-[0.8125rem] font-semibold text-accent-ink">{term}</dt>
                  <dd className="mt-1 text-[0.9375rem] leading-snug text-ink/90">{detail}</dd>
                </div>
              ))}
            </dl>

            {/* Engineering & product highlights */}
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {p.highlights.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 rounded-card border border-line bg-surface/75 px-5 py-4 text-[0.9375rem] leading-relaxed text-muted"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-xs bg-accent"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <CaseStudyGallery
            slug={p.slug}
            cover={p.cover}
            note={p.note}
            sections={p.sections}
          />

          {/* Previous / Next Project Navigation */}
          <nav
            aria-label="Project navigation"
            className="mt-24 grid gap-4 border-t border-line pt-10 sm:grid-cols-2 md:mt-32"
          >
            <Link
              href={`/work/${prev.slug}`}
              transitionTypes={["nav-back"]}
              className="group flex flex-col rounded-card border border-line bg-surface p-6 transition-colors duration-(--dur-fast) hover:border-accent"
            >
              <span className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-muted">
                <ArrowLeftIcon className="size-3.5 transition-transform duration-(--dur-fast) group-hover:-translate-x-0.5" />
                Previous project
              </span>
              <span className="mt-2 font-display text-[1.375rem] leading-tight font-bold tracking-[-0.02em] text-ink transition-colors duration-(--dur-fast) group-hover:text-accent-ink">
                {prev.title}
              </span>
              <span className="mt-1 text-[0.875rem] text-muted">{prev.role}</span>
            </Link>

            <Link
              href={`/work/${next.slug}`}
              transitionTypes={["nav-forward"]}
              className="group flex flex-col items-end rounded-card border border-line bg-surface p-6 text-right transition-colors duration-(--dur-fast) hover:border-accent"
            >
              <span className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-muted">
                Next project
                <ArrowRightIcon className="size-3.5 transition-transform duration-(--dur-fast) group-hover:translate-x-0.5" />
              </span>
              <span className="mt-2 font-display text-[1.375rem] leading-tight font-bold tracking-[-0.02em] text-ink transition-colors duration-(--dur-fast) group-hover:text-accent-ink">
                {next.title}
              </span>
              <span className="mt-1 text-[0.875rem] text-muted">{next.role}</span>
            </Link>
          </nav>
        </main>
      </ViewTransition>
    </>
  );
}
