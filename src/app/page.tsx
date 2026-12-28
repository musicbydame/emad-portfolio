import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import stageBlue from "@media/music-by-dame/stage-blue.webp";
import portrait from "@media/portrait-front.webp";
import { AcousticField } from "@/components/acoustic-field";
import { Header } from "@/components/chrome";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  SpotifyIcon,
} from "@/components/icons";
import { ProjectGallery } from "@/components/project-gallery";
import { ScrollCraftRoot } from "@/components/scrollcraft-root";
import { WorkIndex } from "@/components/work";
import { projects } from "@/content/projects";
import { capabilities, site } from "@/content/site";

export default function Home() {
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
        <ScrollCraftRoot>
          <div data-sc-progress aria-hidden="true" />
          <main id="main">
            {/* Act 1: Crisp studio header + Dark-blue color-graded layered photographic hero */}
            <section
              data-sc-act="flow"
              aria-label="Introduction"
              className="shell pt-8 pb-8 md:pt-12 md:pb-12"
            >
              <div
                className="rise grid gap-6 lg:grid-cols-12 lg:items-end"
                style={{ "--i": 0 } as React.CSSProperties}
              >
                <div className="lg:col-span-7">
                  <h1 className="text-[clamp(2.5rem,6.4vw,5.25rem)] leading-[0.94] font-extrabold tracking-[-0.042em] text-ink">
                    Audio software, native Mac tools, and club records.
                  </h1>
                </div>

                <div className="lg:col-span-5 lg:pb-1">
                  <p className="max-w-[44ch] text-[1.0625rem] leading-[1.58] text-muted">
                    Chicago engineer and producer behind Chained Up Audio, Syncopate, Phrasewax,
                    Kenning, and Music by Dame.
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <a
                      href={`mailto:${site.email}`}
                      data-sc-magnet="0.2"
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-5 text-[0.9375rem] font-semibold text-surface transition-colors duration-(--dur-fast) hover:bg-accent-hover"
                    >
                      <MailIcon className="size-4" />
                      Email me
                    </a>
                    <Link
                      href="/work"
                      transitionTypes={["nav-forward"]}
                      className="inline-flex min-h-11 items-center rounded-lg border border-line-strong bg-surface px-4 text-[0.9375rem] font-medium text-ink transition-colors duration-(--dur-fast) hover:border-accent hover:text-accent-ink"
                    >
                      All {projects.length} builds
                    </Link>

                    <ul className="flex items-center gap-1.5">
                      <li>
                        <a
                          href={site.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="GitHub"
                          title="GitHub"
                          className="inline-flex size-11 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors duration-(--dur-fast) hover:border-accent hover:text-accent-ink"
                        >
                          <GitHubIcon className="size-[18px]" />
                        </a>
                      </li>
                      <li>
                        <a
                          href={site.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="LinkedIn"
                          title="LinkedIn"
                          className="inline-flex size-11 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors duration-(--dur-fast) hover:border-accent hover:text-accent-ink"
                        >
                          <LinkedInIcon className="size-[18px]" />
                        </a>
                      </li>
                      <li>
                        <a
                          href={site.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Instagram"
                          title="Instagram"
                          className="inline-flex size-11 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors duration-(--dur-fast) hover:border-accent hover:text-accent-ink"
                        >
                          <InstagramIcon className="size-[18px]" />
                        </a>
                      </li>
                      <li>
                        <a
                          href={site.spotify}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Spotify"
                          title="Spotify"
                          className="inline-flex size-11 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors duration-(--dur-fast) hover:border-accent hover:text-accent-ink"
                        >
                          <SpotifyIcon className="size-[18px]" />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Layered Dark-Blue Color-Graded Photographic Stage */}
              <div
                className="rise relative mt-8 overflow-hidden rounded-panel border border-line-strong bg-midnight shadow-(--shadow-hero) md:mt-10"
                style={{ "--i": 1 } as React.CSSProperties}
              >
                <div className="relative h-[clamp(20rem,52vh,35rem)] w-full overflow-hidden">
                  {/* Plane 1: Parallaxed deep midnight-blue warehouse stage photograph */}
                  <div
                    data-sc-parallax="-0.75"
                    className="absolute -inset-y-12 inset-x-0"
                  >
                    <Image
                      src={stageBlue}
                      alt="Emad Ahang performing live as Dame behind the decks facing a blue-lit Chicago warehouse crowd"
                      fill
                      loading="eager"
                      fetchPriority="high"
                      sizes="(min-width: 82rem) 78rem, 96vw"
                      className="photo-grade-blue object-cover object-[50%_58%]"
                    />
                  </div>

                  {/* Subtle sapphire atmospheric tone wash */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(110%_90%_at_55%_35%,rgba(29,94,255,0.16),rgba(7,13,30,0.52)_100%)]"
                  />

                  {/* Plane 2: Interactive mid-ground cobalt acoustic wave field */}
                  <div
                    data-sc-parallax="-0.25"
                    className="absolute inset-x-0 bottom-4 z-10 opacity-85"
                  >
                    <AcousticField
                      tone="dark"
                      className="h-[clamp(8rem,18vh,11.5rem)] [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
                    />
                  </div>

                  {/* Directional scrim strictly behind the bottom-left caption */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(to_top_right,rgba(7,13,30,0.92)_0%,rgba(7,13,30,0.55)_30%,transparent_62%)]"
                  />

                  {/* Plane 3: Foreground anchored editorial credit */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-wrap items-end justify-between gap-4 p-5 sm:p-7">
                    <div>
                      <p className="font-display text-[1.125rem] font-bold tracking-[-0.02em] text-surface sm:text-[1.25rem]">
                        Emad Ahang
                      </p>
                      <p className="mt-0.5 text-[0.875rem] text-blue-200/90">
                        Chicago warehouse floor, C++17 DSP, Swift 6, Rust, and IT training
                      </p>
                    </div>
                    <p className="hidden text-[0.8125rem] font-medium text-blue-200/80 sm:block">
                      Live decks and studio tools
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Act 2 (Peak): Interactive Scroll-Craft Horizontal Exhibition Gallery */}
            <ProjectGallery projects={projects} />

            {/* Act 3: Capabilities & Tech Stack (Flow + Staggered Entry) */}
            <section
              aria-labelledby="capabilities-heading"
              className="shell mt-16 md:mt-20"
            >
              <div className="mb-8 border-b border-line pb-4" data-sc-in>
                <h2
                  id="capabilities-heading"
                  className="text-[clamp(1.625rem,3vw,2.35rem)] leading-[1.08] font-bold tracking-[-0.025em]"
                >
                  What I build with
                </h2>
              </div>

              <div
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
                data-sc-in
                data-sc-stagger="65"
              >
                {capabilities.map((cap) => (
                  <div
                    key={cap.area}
                    className="flex flex-col justify-between rounded-card border border-line bg-surface p-6"
                  >
                    <div>
                      <h3 className="text-[1.125rem] leading-snug font-bold tracking-[-0.015em] text-ink">
                        {cap.area}
                      </h3>
                      <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">
                        {cap.detail}
                      </p>
                    </div>
                    <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-4">
                      {cap.tools.map((tool) => (
                        <li
                          key={tool}
                          className="rounded-md bg-surface-subtle px-2.5 py-1 text-[0.8125rem] font-medium text-ink/85"
                        >
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Act 4: About (Clip-Path Wipe Reveal + Narrative) */}
            <section
              id="about"
              data-sc-act="flow"
              aria-labelledby="about-heading"
              className="shell mt-20 scroll-mt-24 md:mt-28"
            >
              <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
                <div className="md:col-span-5">
                  <div
                    data-sc-reveal="up"
                    data-sc-reveal-at="0.05 0.45"
                    className="overflow-hidden rounded-panel border border-line bg-surface p-2 shadow-(--shadow-card)"
                  >
                    <div className="overflow-hidden rounded-[calc(var(--radius-panel)-8px)] bg-midnight">
                      <Image
                        src={portrait}
                        alt="Emad Ahang in round sunglasses against a studio backdrop"
                        sizes="(min-width: 48rem) 38vw, 94vw"
                        className="h-auto w-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                <div className="md:col-span-7" data-sc-in>
                  <h2
                    id="about-heading"
                    className="text-[clamp(1.625rem,3vw,2.35rem)] leading-[1.08] font-bold tracking-[-0.025em]"
                  >
                    About
                  </h2>

                  <div className="mt-6 max-w-[60ch] space-y-4 text-[1.0625rem] leading-[1.65] text-ink/90">
                    <p>
                      I grew up on dance music in Chicago, and I release and play it as Dame. Outside
                      of my own records I mix and master for other producers and teach one-on-one
                      Ableton lessons.
                    </p>
                    <p>
                      Most of the software here solves bottlenecks from my own studio and live setup:
                      C++17 plug-ins for heavy low end, a Rust/Tauri sample digger, a native Mac reel
                      editor that locks master audio to phone video, and an internal Swift operations
                      hub.
                    </p>
                    <p>
                      The other half of my work is IT and IT training. Bo Hubbard and I built Kenning
                      as an offline-first certification trainer that drills hands-on firewall, log,
                      and network tasks instead of rote multiple choice.
                    </p>
                  </div>

                  <dl className="mt-8 grid gap-x-8 gap-y-4 border-t border-line pt-6 sm:grid-cols-2">
                    <div>
                      <dt className="text-[0.8125rem] font-semibold text-accent-ink">Releases</dt>
                      <dd className="mt-1 text-[0.9375rem] text-muted">
                        Glitchd Records, Divided Souls, Decypher Digital
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[0.8125rem] font-semibold text-accent-ink">
                        Chicago rooms
                      </dt>
                      <dd className="mt-1 text-[0.9375rem] text-muted">
                        Spybar, PRYSM, Sound-Bar, Cermak Hall, Concord Music Hall
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </section>

            {/* Quick Index Ledger */}
            <section aria-labelledby="archive-heading" className="shell mt-20 md:mt-28">
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-4">
                <h2
                  id="archive-heading"
                  className="text-[clamp(1.375rem,2.4vw,1.85rem)] leading-[1.12] font-bold tracking-[-0.02em]"
                >
                  Complete index
                </h2>
                <p className="text-[0.875rem] text-muted">
                  Direct links to all six full case studies
                </p>
              </div>
              <WorkIndex items={projects} />
            </section>
          </main>
        </ScrollCraftRoot>
      </ViewTransition>
    </>
  );
}
