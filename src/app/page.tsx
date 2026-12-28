import Image from "next/image";
import Link from "next/link";
import portrait from "@media/portrait-front.webp";
import { Header } from "@/components/chrome";
import { Work } from "@/components/work";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

const bySlug = (slug: string) => projects.find((p) => p.slug === slug)!;

export default function Home() {
  return (
    <>
      <Header home />
      <main id="main">
        <section className="page pt-4 md:pt-2">
          <h1 className="name-size -ml-[0.03em]">{site.name}</h1>
          <div className="mt-10 flex flex-col gap-6 md:mt-12 md:flex-row md:items-end md:justify-between">
            <p className="max-w-[46ch] text-xl leading-snug md:text-2xl">
              I build software and produce electronic music in Chicago. I’m also involved in IT and IT training.
            </p>
            <a href={`mailto:${site.email}`} className="inline-flex min-h-12 items-center self-start rounded-md bg-ink px-6 font-semibold text-wall hover:bg-magenta md:self-auto">
              Email me
            </a>
          </div>
        </section>

        <section aria-labelledby="work" className="page mt-20 md:mt-24">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
            <h2 id="work" className="head-size">Selected work</h2>
            <Link href="/work" className="link inline-flex min-h-11 items-center">All {projects.length} projects</Link>
          </div>
          <div className="grid gap-x-10 gap-y-20 md:grid-cols-12 md:gap-y-32">
            <Work project={bySlug("chained-up-audio")} eager sizes="(min-width: 100rem) 93rem, 95vw" className="md:col-span-12" />
            <Work project={bySlug("syncopate")} sizes="(min-width: 48rem) 56vw, 95vw" className="md:col-span-7" />
            <Work project={bySlug("kenning")} sizes="(min-width: 48rem) 40vw, 95vw" className="md:col-span-5 md:self-end" />
            <Work project={bySlug("music-by-dame")} sizes="(min-width: 100rem) 93rem, 95vw" className="md:col-span-12" />
          </div>
        </section>

        <section id="about" aria-labelledby="about-title" className="page mt-32 grid scroll-mt-8 gap-10 md:mt-48 md:grid-cols-12">
          <Image src={portrait} alt="Emad in round sunglasses and an open shirt against a magenta backdrop" sizes="(min-width: 48rem) 40vw, 95vw" className="w-full md:col-span-5" />
          <div className="md:col-span-6 md:col-start-7 md:self-end">
            <h2 id="about-title" className="head-size">About</h2>
            <div className="mt-8 max-w-[60ch] space-y-5">
              <p>
                I grew up on dance music in Chicago, and I release and play it as Dame. Outside of my own records I mix and
                master for other producers and teach one-on-one Ableton lessons.
              </p>
              <p>
                Most of the software here is for people who do the same work: plug-ins for heavy low end, a sample digger, and a
                reel editor that syncs the clean audio for you.
              </p>
              <p>
                The other side is IT and IT training. That’s where Kenning fits, an exam prep app Bo Hubbard and I came up with
                that makes you practice the task instead of memorizing the answer.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
