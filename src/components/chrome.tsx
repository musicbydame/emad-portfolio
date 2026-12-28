"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChicagoClock } from "@/components/chicago-clock";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  GlobeIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  SoundCloudIcon,
  SpotifyIcon,
} from "@/components/icons";
import { site } from "@/content/site";

export function Header() {
  const pathname = usePathname();
  const isWork = pathname === "/work" || pathname.startsWith("/work/");

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="sticky top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur-md"
    >
      <div className="shell flex h-16 items-center gap-5">
        <Link
          href="/"
          transitionTypes={["nav-back"]}
          aria-label={`${site.name} home`}
          title={`${site.name} — Home`}
          className="group inline-flex size-11 items-center justify-center rounded-control border border-transparent text-ink transition-[color,background-color,border-color,box-shadow,transform] duration-(--dur-fast) hover:border-line hover:bg-surface hover:shadow-[0_1px_2px_rgb(14_19_31/0.06)] active:scale-[0.97]"
        >
          <svg viewBox="16 40 224 176" fill="currentColor" className="h-[1.625rem] w-auto" aria-hidden="true">
            <path d="M16 40h139l-27.42 47-5-12H77L50 67l18 18v27h45l-18.67 32H68v27l-18 18 27-8h63l15-15v50H16l15-16V56Z" />
            <path d="M166 40h74l-16 16v46h-37V72l-57.75 99H89.58Z" />
            <path d="M224 121v79l16 16h-68l15-16v-42Z" />
            <path
              className="fill-accent transition-colors duration-(--dur-fast) group-hover:fill-accent-hover"
              d="M174.17 112H220l-32 32h-32.5Z"
            />
          </svg>
        </Link>
        <ChicagoClock className="hidden border-l border-line-strong pl-5 text-sm text-muted sm:inline" />

        <nav aria-label="Main" className="ml-auto flex items-center gap-5 text-[0.9375rem] font-medium sm:gap-9">
          <Link
            href={pathname === "/" ? "/#work" : "/work"}
            aria-current={isWork ? "page" : undefined}
            className="inline-flex min-h-11 items-center hover:text-accent-ink aria-[current]:text-accent-ink"
          >
            Work
          </Link>
          <Link href="/#about" className="inline-flex min-h-11 items-center hover:text-accent-ink">
            About
          </Link>
          <a href="#contact" className="inline-flex min-h-11 items-center gap-1 hover:text-accent-ink">
            Contact
            <ArrowUpRightIcon className="size-4" />
          </a>
        </nav>
      </div>
    </header>
  );
}

function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-line-strong bg-surface px-4 text-[0.875rem] font-medium text-ink transition-colors duration-(--dur-fast) hover:border-accent hover:text-accent-ink"
      aria-live="polite"
    >
      {copied ? (
        <>
          <CheckIcon className="size-4 text-accent-ink" />
          Email copied
        </>
      ) : (
        <>
          <CopyIcon className="size-4 text-muted" />
          Copy address
        </>
      )}
    </button>
  );
}

export function Footer() {
  const linkClass =
    "inline-flex min-h-11 items-center gap-2 rounded-control px-2.5 text-[0.9375rem] font-medium text-muted transition-[color,background-color] duration-(--dur-fast) hover:bg-accent-soft/70 hover:text-accent-ink";

  return (
    <footer id="contact" className="mt-24 scroll-mt-20 border-t border-line bg-surface md:mt-32">
      <div className="shell py-14 md:py-20">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <h2 className="text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.06] font-bold tracking-[-0.025em]">
              Write to me
            </h2>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-5 text-[0.9375rem] font-medium text-surface transition-colors duration-(--dur-fast) hover:bg-accent-hover"
              >
                <MailIcon className="size-4" />
                {site.email}
              </a>
              <CopyEmailButton />
            </div>
          </div>

          <ul className="-mx-2.5 flex flex-wrap items-center gap-x-1.5 gap-y-1">
            <li>
              <Link href="/work" className={linkClass}>
                All work
              </Link>
            </li>
            <li>
              <a href={site.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <GitHubIcon className="size-4" />
                GitHub
              </a>
            </li>
            <li>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <LinkedInIcon className="size-4" />
                LinkedIn
              </a>
            </li>
            <li>
              <a href={site.music} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <GlobeIcon className="size-4" />
                musicbydame.com
              </a>
            </li>
            <li>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <InstagramIcon className="size-4" />
                Instagram
              </a>
            </li>
            <li>
              <a href={site.spotify} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <SpotifyIcon className="size-4" />
                Spotify
              </a>
            </li>
            <li>
              <a href={site.soundcloud} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <SoundCloudIcon className="size-4" />
                SoundCloud
              </a>
            </li>
          </ul>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-line pt-6 text-[0.8125rem] text-muted sm:flex-row sm:items-center">
          <p className="font-medium text-ink/80">{site.name}</p>
          <div className="flex items-center gap-5">
            <ChicagoClock />
            <span className="tabular-nums">© 2026</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
