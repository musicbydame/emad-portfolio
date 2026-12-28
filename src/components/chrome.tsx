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
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  SpotifyIcon,
} from "@/components/icons";
import { site } from "@/content/site";

export function Header() {
  const pathname = usePathname();
  const isWork = pathname === "/work" || pathname.startsWith("/work/");

  const navLinkClass = (active: boolean) =>
    `relative inline-flex min-h-11 items-center px-2 text-[0.9375rem] font-medium transition-colors duration-(--dur-fast) ${
      active
        ? "text-accent-ink after:absolute after:inset-x-2 after:bottom-2.5 after:h-0.5 after:bg-accent"
        : "text-muted hover:text-ink"
    }`;

  return (
    /* tells-ok: glass sticky top bar scrolls directly over live content */
    <header
      style={{ viewTransitionName: "site-header" }}
      className="sticky top-0 z-40 border-b border-line bg-canvas/88 backdrop-blur-md"
    >
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          transitionTypes={["nav-back"]}
          className="group inline-flex min-h-11 items-center text-ink"
        >
          <span className="font-display text-[1.1875rem] font-extrabold tracking-[-0.04em] uppercase transition-colors duration-(--dur-fast) group-hover:text-accent-ink">
            {site.name}
            <span className="text-accent">.</span>
          </span>
        </Link>

        <nav aria-label="Main" className="flex items-center gap-2 sm:gap-5">
          <Link
            href="/work"
            aria-current={isWork ? "page" : undefined}
            className={navLinkClass(isWork)}
          >
            Work
          </Link>
          <Link href="/#about" className={navLinkClass(false)}>
            About
          </Link>
          <a href={`mailto:${site.email}`} className={`${navLinkClass(false)} sm:hidden`}>
            Email
          </a>
        </nav>

        <div className="hidden items-center gap-5 sm:flex">
          <ChicagoClock className="hidden text-[0.8125rem] font-medium text-muted md:inline" />
          <a
            href={`mailto:${site.email}`}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-ink px-4 text-[0.875rem] font-medium text-surface transition-colors duration-(--dur-fast) hover:bg-accent"
          >
            <MailIcon className="size-4" />
            Email me
          </a>
        </div>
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
    "inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-medium text-muted transition-colors duration-(--dur-fast) hover:text-accent-ink";

  return (
    <footer className="mt-24 border-t border-line bg-surface md:mt-32">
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

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-1">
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
                Music by Dame
                <ArrowUpRightIcon className="size-3.5" />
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
                SoundCloud
                <ArrowUpRightIcon className="size-3.5" />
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
