import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import heroChicago from "@media/hero-chicago-blue.jpg";
import portrait from "@media/portrait-front.webp";
import { Header } from "@/components/chrome";
import { HeroSculpture } from "@/components/hero-sculpture";
import {
  GitHubIcon,
  GlobeIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  SoundCloudIcon,
  SpotifyIcon,
} from "@/components/icons";
import { ProjectGallery } from "@/components/project-gallery";
import { site } from "@/content/site";

const profiles = [
  { name: "GitHub", url: site.github, Icon: GitHubIcon },
  { name: "LinkedIn", url: site.linkedin, Icon: LinkedInIcon },
  { name: "Instagram", url: site.instagram, Icon: InstagramIcon },
  { name: "Spotify", url: site.spotify, Icon: SpotifyIcon },
  { name: "SoundCloud", url: site.soundcloud, Icon: SoundCloudIcon },
];

const aboutLinks = [
  { name: "GitHub", url: site.github, Icon: GitHubIcon },
  { name: "LinkedIn", url: site.linkedin, Icon: LinkedInIcon },
  { name: "musicbydame.com", url: site.music, Icon: GlobeIcon },
  { name: "Spotify", url: site.spotify, Icon: SpotifyIcon },
  { name: "SoundCloud", url: site.soundcloud, Icon: SoundCloudIcon },
  { name: "Instagram", url: site.instagram, Icon: InstagramIcon },
];

const inlineLinkClass =
  "font-medium text-ink underline decoration-accent/55 underline-offset-4 transition-colors duration-(--dur-fast) hover:decoration-accent hover:text-accent-ink";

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
        <main id="main">
          <section
            aria-label="Introduction"
            className="shell grid items-center gap-y-8 pt-10 pb-8 md:grid-cols-[1.15fr_1fr] md:py-12"
          >
            <div className="rise">
              <h1 className="text-[clamp(2.5rem,14vw,6.5rem)] leading-none font-extrabold tracking-[-0.05em] [word-spacing:0.045em] md:text-[min(7.9vw,6.5rem)]">
                {site.name}<span className="text-accent">.</span>
              </h1>
              <p className="mt-4 text-balance! font-display text-[clamp(1rem,4.8vw,1.875rem)] leading-tight font-semibold tracking-[-0.03em] text-accent-ink md:text-[min(2.4vw,1.875rem)]">
                IT technician, AI-assisted software engineer &amp; music producer
              </p>
              <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-muted lg:text-lg">
                I’m based in Chicago, where I build Mac apps and audio plug-ins. I produce music and DJ as{" "}
                <a
                  href={site.music}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={inlineLinkClass}
                >
                  DAME
                </a>. I’m studying for CompTIA A+ and pursuing a career in IT.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-3 sm:gap-x-4">
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-control bg-accent px-4 font-medium max-[370px]:px-3 max-[370px]:text-sm text-surface transition-colors duration-(--dur-fast) hover:bg-accent-hover sm:px-5"
                >
                  <MailIcon className="size-5 max-[370px]:hidden" />
                  Email me
                </a>
                <a
                  href="/emad-ahang-resume.pdf"
                  target="_blank"
                  className="inline-flex min-h-11 items-center rounded-control border border-line-strong bg-surface px-4 font-medium max-[370px]:px-3 max-[370px]:text-sm text-ink transition-colors duration-(--dur-fast) hover:border-accent/60 hover:bg-accent-soft/65 hover:text-accent-ink sm:px-5"
                >
                  Resume
                </a>
                <ul aria-label="Social and music profiles" className="flex flex-wrap items-center gap-2">
                  {profiles.map(({ name, url, Icon }) => (
                    <li key={name}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={name}
                        title={name}
                        className="inline-flex size-11 items-center justify-center rounded-control border border-line bg-surface text-ink/85 shadow-[0_1px_2px_rgb(14_19_31/0.05)] transition-[color,background-color,border-color,transform,box-shadow] duration-(--dur-fast) hover:border-accent/45 hover:bg-accent-soft/75 hover:text-accent-ink hover:shadow-[0_4px_12px_-6px_rgb(29_94_255/0.35)] motion-safe:hover:-translate-y-0.5 active:translate-y-0"
                      >
                        <Icon className="size-5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="relative w-full max-w-md justify-self-center md:max-w-none">
              <HeroSculpture className="aspect-[1.45] w-full md:aspect-[1.32]" />
              <p aria-hidden="true" className="pointer-events-none absolute -bottom-4 right-0 flex items-center gap-1 text-xs text-muted md:bottom-0">
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-4">
                  <path d="M2 10h16M6 6l-4 4 4 4m8-8 4 4-4 4" />
                </svg>
                Drag to rotate
              </p>
            </div>
          </section>

          <ProjectGallery />

          <section
            id="about"
            aria-labelledby="about-heading"
            className="shell mt-20 scroll-mt-24 md:mt-28"
          >
            <div className="grid items-center gap-8 border-t border-line pt-12 md:grid-cols-2 md:gap-12">
              <div>
                <div className="flex items-center gap-5">
                  <Image
                    src={portrait}
                    alt="Emad Ahang"
                    sizes="80px"
                    className="size-20 rounded-full object-cover object-top"
                  />
                  <h2 id="about-heading" className="font-display text-4xl font-bold tracking-tight">
                    About me
                  </h2>
                </div>
                <p className="mt-6 max-w-[50ch] text-lg leading-relaxed">
                  I’m Emad, an AI-assisted software engineer, music producer, and DJ based in Chicago.
                  I’m studying for my CompTIA A+ certification and training in
                  hands-on IT support as I work toward a career in the field.
                </p>
                <p className="mt-4 max-w-[50ch] leading-relaxed text-muted">
                  Bo Hubbard and I built{" "}
                  <Link href="/work/kenning" transitionTypes={["nav-forward"]} className={inlineLinkClass}>
                    Kenning
                  </Link>, an offline app for people studying for IT certifications. I wrote
                  the A+ course and built a feature that gives you a fresh version
                  of a question you missed, so you can practice the skill without
                  memorizing the answer.
                </p>
                <p className="mt-4 max-w-[50ch] leading-relaxed text-muted">
                  I produce tech house in Ableton Live and DJ under the name{" "}
                  <Link href="/work/dame" transitionTypes={["nav-forward"]} className={inlineLinkClass}>
                    DAME
                  </Link>.
                  Some of my software starts in the studio. I’ve built a{" "}
                  <Link href="/work/chained-up-audio" transitionTypes={["nav-forward"]} className={inlineLinkClass}>
                    suite of seven C++ plug-ins
                  </Link>{" "}
                  for mixing, sound design, vocal warping, and sample digging, plus a{" "}
                  <Link href="/work/syncopate" transitionTypes={["nav-forward"]} className={inlineLinkClass}>
                    Mac app
                  </Link>{" "}
                  that syncs phone footage of my sets to the original tracks.
                </p>
                <h3 className="mt-8 font-display text-xl font-bold tracking-tight">IT support</h3>
                <p className="mt-2 max-w-[50ch] leading-relaxed text-muted">
                  I train under a senior IT administrator at a medical office in Chicago,
                  helping keep the practice’s workstations and day-to-day tech running.
                  I troubleshoot hardware, firmware, and Windows issues, handle system
                  recovery and routine maintenance, and document fixes for the team.
                </p>
                <ul aria-label="Links" className="mt-6 flex flex-wrap items-center gap-2">
                  {aboutLinks.map(({ name, url, Icon }) => (
                    <li key={name}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 rounded-control border border-line bg-surface px-3 text-sm font-medium text-muted shadow-[0_1px_2px_rgb(14_19_31/0.04)] transition-[color,background-color,border-color,transform] duration-(--dur-fast) hover:border-accent/45 hover:bg-accent-soft/70 hover:text-accent-ink motion-safe:hover:-translate-y-0.5 active:translate-y-0"
                      >
                        <Icon className="size-4" />
                        {name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <Image
                src={heroChicago}
                alt="Chicago skyline at night reflected across Lake Michigan"
                sizes="(min-width: 82rem) 37rem, (min-width: 48rem) 46vw, 96vw"
                className="h-auto w-full rounded-card"
              />
            </div>
          </section>
        </main>
      </ViewTransition>
    </>
  );
}
