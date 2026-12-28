import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { CaseStudyGallery } from "@/components/case-study-gallery";
import { ProjectIntro } from "@/components/project-intro";
import { Header } from "@/components/chrome";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, BrandLinkIcon } from "@/components/icons";
import { isDownload, projects } from "@/content/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug)!;
  const title = p.slug === "dame" ? `${p.title} — ${p.role}` : p.title;
  return { title, description: p.summary };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  const p = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  const { download } = p;
  const actions = (
    <ul className={`flex flex-wrap items-center gap-2.5 ${download ? "my-5" : "lg:col-span-5 lg:justify-end"}`}>
      {p.links.map((l, i) => (
        <li key={l.href}>
          <a
            href={l.href}
            target={isDownload(l.href) ? undefined : "_blank"}
            rel="noopener noreferrer"
            className={
              i === 0
                ? "inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-5 text-[0.9375rem] font-medium text-surface transition-[background-color,transform] duration-(--dur-fast) hover:bg-accent-hover motion-safe:hover:-translate-y-0.5 active:translate-y-0"
                : "inline-flex min-h-11 items-center gap-2 rounded-lg border border-line-strong bg-surface px-4 text-[0.9375rem] font-medium text-ink shadow-[0_1px_2px_rgb(14_19_31/0.04)] transition-[color,background-color,border-color,transform] duration-(--dur-fast) hover:border-accent/60 hover:bg-accent-soft/65 hover:text-accent-ink motion-safe:hover:-translate-y-0.5 active:translate-y-0"
            }
          >
            <BrandLinkIcon href={l.href} className="size-4" />
            {l.label}
            {!isDownload(l.href) && <ArrowUpRightIcon className="size-3.5 opacity-75" />}
          </a>
        </li>
      ))}
    </ul>
  );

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
        <main id="main" className="shell pt-4 pb-8">
          <div className="rise" style={{ "--i": 0 } as React.CSSProperties}>
            <Link
              href="/work"
              transitionTypes={["nav-back"]}
              className="inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-muted transition-colors duration-(--dur-fast) hover:text-accent-ink"
            >
              <ArrowLeftIcon className="size-4" />
              All work
            </Link>

            {p.video ? (
              <div className="media-plate mx-auto mt-4 max-w-[120svh]">
                <ProjectIntro key={p.slug} slug={p.slug} title={p.title} poster={p.cover.img.src} />
              </div>
            ) : null}

            <div className="mt-5 grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <h1 className="text-[clamp(2.35rem,5.4vw,4.35rem)] leading-[1.0] font-extrabold tracking-[-0.035em] text-ink">
                  {p.title}
                </h1>
                <p className="mt-2.5 font-display text-lg font-semibold tracking-[-0.02em] text-accent-ink md:text-xl">
                  {p.role}
                </p>
                <p className="mt-4 max-w-[56ch] text-[1.125rem] leading-[1.55] text-muted md:text-[1.2rem]">
                  {p.summary}
                </p>
              </div>

              {!download && p.links.length > 0 && actions}
            </div>

            {download && (
              <section
                id="download"
                aria-labelledby="download-title"
                className="mt-8 grid scroll-mt-20 gap-8 rounded-panel border border-line bg-surface p-5 text-muted sm:p-8 lg:grid-cols-2 lg:gap-12"
              >
                <div>
                  <h2 id="download-title" className="text-3xl font-bold tracking-tight">
                    Download {download.app}
                  </h2>
                  <p className="mt-2">Latest version (ZIP). {download.details}</p>
                  {actions}
                  <p>{download.note}</p>
                  <p className="mt-4"><strong className="text-ink">Updated often.</strong> {download.updates}</p>
                </div>
                <div>
                  <h3 className="text-xl font-bold tracking-tight">This is an unsigned macOS app</h3>
                  <p className="mt-2">Apple hasn’t signed or checked it, so your Mac may block it the first time. Only continue if you trust the download.</p>
                  <ol className="my-4 list-decimal space-y-2 pl-5 marker:font-semibold marker:text-accent-ink [&_strong]:text-ink">
                    <li>Unzip the download and drag <strong>{download.app}</strong> into your <strong>Applications</strong> folder.</li>
                    <li>Open it. If macOS says it can’t verify the app, click <strong>Done</strong>. Choosing <strong>Move to Trash</strong> removes the app.</li>
                    <li>Open <strong>System Settings</strong>, click <strong>Privacy &amp; Security</strong> and scroll down to <strong>Security</strong>.</li>
                    <li>Next to the message about {download.app}, click <strong>Open Anyway</strong>.</li>
                    <li>Confirm that you want to open it, and enter your Mac password if asked.</li>
                  </ol>
                  <p className="text-sm">No Open Anyway button? Try to open the app again, then go straight back to Privacy &amp; Security.</p>
                </div>
              </section>
            )}
          </div>

          <CaseStudyGallery
            slug={p.slug}
            cover={p.cover}
            note={p.note}
            sections={p.sections}
          >
            <section aria-labelledby="overview" className="mt-12 grid gap-8 lg:grid-cols-[22rem_1fr] lg:gap-12">
              <div>
                <h2 id="overview" className="text-3xl font-bold tracking-tight">Overview</h2>
                <dl className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                  {p.facts.map(([term, detail]) => (
                    <div key={term}>
                      <dt className="text-sm font-semibold text-accent-ink">{term}</dt>
                      <dd className="mt-1 text-[0.9375rem] leading-snug">{detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div>
                <p className="max-w-[65ch] text-lg leading-relaxed">{p.intro}</p>
                <ul className="mt-6 max-w-[72ch] divide-y divide-line text-muted">
                  {p.highlights.map((item) => (
                    <li key={item} className="py-4">{item}</li>
                  ))}
                </ul>
              </div>
            </section>
          </CaseStudyGallery>

          {/* Previous / Next Project Navigation */}
          <nav
            aria-label="Project navigation"
            className="mt-24 grid gap-4 border-t border-line pt-10 sm:grid-cols-2 md:mt-32"
          >
            <Link
              href={`/work/${prev.slug}`}
              transitionTypes={["nav-back"]}
              className="group flex flex-col py-4"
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
