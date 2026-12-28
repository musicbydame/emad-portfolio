import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/chrome";
import { projects } from "@/content/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug)!;
  return { title: p.title, description: p.summary };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <Header />
      <main id="main" className="page">
        <h1 className="title-size mt-8 md:mt-12">{p.title}</h1>
        <div className="mt-8 grid gap-8 md:mt-12 md:grid-cols-12">
          <p className="max-w-[52ch] text-xl leading-snug md:col-span-7 md:text-2xl">{p.intro}</p>
          {p.links.length > 0 && (
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 md:col-span-5 md:justify-end md:self-end">
              {p.links.map((l, i) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className={
                      i === 0
                        ? "inline-flex min-h-12 items-center rounded-md bg-ink px-6 font-semibold text-wall hover:bg-magenta"
                        : "link inline-flex min-h-12 items-center"
                    }
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <Image src={p.cover.img} alt={p.cover.alt} loading="eager" fetchPriority="high" sizes="(min-width: 100rem) 93rem, 95vw" className="frame mt-12 md:mt-16" />
        {p.note && <p className="mt-4 text-base text-muted">{p.note}</p>}

        <dl className="mt-12 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {p.facts.map(([term, detail]) => (
            <div key={term}>
              <dt className="font-semibold">{term}</dt>
              <dd className="mt-1 text-muted">{detail}</dd>
            </div>
          ))}
        </dl>

        {p.sections.map((s) => (
          <section key={s.title} className="mt-24 md:mt-36">
            <div className="grid gap-x-10 gap-y-5 md:grid-cols-12">
              <h2 className="head-size md:col-span-6">{s.title}</h2>
              <p className="max-w-[60ch] md:col-span-6">{s.body}</p>
            </div>
            <div className={`mt-10 grid gap-x-10 gap-y-14 ${s.shots.length > 1 ? "md:grid-cols-2" : ""}`}>
              {/* With an odd count the first shot takes the full width, so the last row is never half empty. */}
              {s.shots.map((shot) => (
                <figure key={shot.alt} className={s.shots.length % 2 ? "md:first:col-span-full" : undefined}>
                  <Image src={shot.img} alt={shot.alt} sizes={s.shots.length % 2 && shot === s.shots[0] ? "(min-width: 100rem) 93rem, 95vw" : "(min-width: 48rem) 48vw, 95vw"} className="frame" />
                  {shot.caption && (
                    <figcaption className="mt-4 max-w-[58ch] text-muted">
                      {shot.name && <strong className="font-semibold text-ink">{shot.name}. </strong>}
                      {shot.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        ))}

        <nav aria-label="Next project" className="mt-32 md:mt-48">
          <Link href={`/work/${next.slug}`} className="group block">
            <span className="text-muted">Next project</span>
            <span className="head-size mt-2 block font-display leading-none font-extrabold group-hover:text-magenta">{next.title}</span>
          </Link>
        </nav>
      </main>
    </>
  );
}
