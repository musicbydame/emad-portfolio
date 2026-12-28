"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { ArrowLeftIcon, ArrowRightIcon, BrandLinkIcon } from "@/components/icons";
import { SHORT_LABEL } from "@/components/work";
import { featuredProjects as projects, getMedia, isDownload, projectLinkHref } from "@/content/projects";

const HEADER = 64;
/** Where the preview pins. Matches `top` on .split-preview in globals.css. */
const PIN = 80;
/** How long a screenshot, or a clip that has finished, stays up before the preview moves on. */
const IDLE_MS = 6000;
/** Scrolling faster than this (px per ms) waits until it slows down before switching. */
const FAST = 1.5;

const galleries = projects.map(getMedia);

const isSplit = () => window.matchMedia("(min-width: 48rem)").matches;
const prefersStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function ProjectSplit({
  onPreview,
  paused,
}: {
  onPreview: (slug: string, shot: number, trigger: HTMLElement) => void;
  /** Holds the preview still while the enlarged one covers the page. */
  paused: boolean;
}) {
  const logos = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const thumbs = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const swipeStart = useRef<number | null>(null);

  const [{ index, shot }, setCurrent] = useState({ index: 0, shot: 0 });
  const [visible, setVisible] = useState(false);
  /** The project whose clip has loaded. Set after a pause, so passing projects don't download. */
  const [clip, setClip] = useState<string | null>(null);
  /** The project whose clip has played through, or can't play. */
  const [finished, setFinished] = useState<string | null>(null);

  const project = projects[index];
  const media = galleries[index];
  const active = media[shot];
  const links = project.download ? project.links : project.links.filter((link, i) => i === 0 || isDownload(link.href));

  const showProject = useCallback((next: number) => {
    setCurrent((now) => (now.index === next ? now : { index: next, shot: 0 }));
  }, []);
  const step = useCallback((delta: number) => {
    setCurrent((now) => {
      const count = galleries[now.index].length;
      return { ...now, shot: (now.shot + delta + count) % count };
    });
  }, []);

  // A project keeps the preview until its logo has all but left the screen. Then the logo
  // nearest the middle takes over. The same rule works in both directions.
  useEffect(() => {
    let settle: number;
    let last = { y: window.scrollY, time: performance.now() };

    const update = () => {
      if (!isSplit() || !logos.current) return;
      const tiles = [...logos.current.children];
      const middle = (HEADER + window.innerHeight) / 2;
      const currentTile = tiles.findIndex((tile) => tile.hasAttribute("aria-current"));
      const boxes = tiles.map((tile) => tile.getBoundingClientRect());

      const box = boxes[currentTile];
      if (box) {
        const seen = Math.min(box.bottom, window.innerHeight) - Math.max(box.top, HEADER);
        if (seen / box.height > 0.35) return;
      }
      const distance = (b: DOMRect) => Math.abs(b.top + b.height / 2 - middle);
      showProject(boxes.reduce((best, b, i) => (distance(b) < distance(boxes[best]) ? i : best), 0));
    };
    const onScroll = () => {
      const now = { y: window.scrollY, time: performance.now() };
      const speed = Math.abs(now.y - last.y) / Math.max(1, now.time - last.time);
      last = now;
      window.clearTimeout(settle);
      settle = window.setTimeout(update, 120);
      if (speed < FAST) update();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.clearTimeout(settle);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [showProject]);

  useEffect(() => {
    if (!preview.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(preview.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || prefersStill()) return;
    const timer = window.setTimeout(() => setClip(project.slug), 350);
    return () => window.clearTimeout(timer);
  }, [project.slug, visible]);

  useEffect(() => {
    if (visible && !paused && shot === 0) {
      video.current?.play().catch((error: DOMException) => {
        // Autoplay can be blocked even when muted. The still stays up, so don't wait for an ending.
        if (error.name === "NotAllowedError") setFinished(clip);
      });
    } else video.current?.pause();
  }, [clip, visible, paused, shot]);

  // Moves on after six seconds without input. A clip plays to its end before the six seconds start.
  // Any input in the preview, or scrolling, restarts the wait.
  const holding = shot === 0 && finished !== project.slug;
  useEffect(() => {
    const panel = preview.current;
    if (!panel || !visible || paused || holding || prefersStill()) return;
    let timer: number;
    const wait = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => (document.hidden ? wait() : step(1)), IDLE_MS);
    };
    wait();
    const inputs = ["pointermove", "pointerdown", "keydown", "focusin"] as const;
    inputs.forEach((name) => panel.addEventListener(name, wait, { passive: true }));
    window.addEventListener("scroll", wait, { passive: true });
    return () => {
      window.clearTimeout(timer);
      inputs.forEach((name) => panel.removeEventListener(name, wait));
      window.removeEventListener("scroll", wait);
    };
  }, [index, shot, visible, paused, holding, step]);

  // Keep the current thumbnail in view. Scrolls the row only, never the page.
  useEffect(() => {
    const row = thumbs.current;
    const thumb = row?.children[shot] as HTMLElement | undefined;
    if (row && thumb) row.scrollTo({ left: thumb.offsetLeft - (row.clientWidth - thumb.offsetWidth) / 2, behavior: "smooth" });
  }, [index, shot]);

  const choose = (next: number, logo: HTMLElement) => {
    showProject(next);
    if (!isSplit() || !logos.current || !preview.current) {
      logos.current?.scrollTo({ left: logo.offsetLeft - (logos.current.clientWidth - logo.offsetWidth) / 2, behavior: "smooth" });
      return;
    }
    // Center the logo, staying within the stretch where the preview is pinned.
    const start = logos.current.getBoundingClientRect().top + window.scrollY - PIN;
    const end = start + logos.current.offsetHeight - preview.current.offsetHeight;
    const box = logo.getBoundingClientRect();
    const centered = box.top + box.height / 2 + window.scrollY - (HEADER + window.innerHeight) / 2;
    window.scrollTo({ top: Math.min(end, Math.max(start, centered)) });
  };

  const onSwipeEnd = (e: PointerEvent) => {
    if (swipeStart.current === null) return;
    const moved = e.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(moved) > 40) step(moved < 0 ? 1 : -1);
  };

  return (
    <div className="split">
      <div ref={logos} role="group" aria-label="Projects" className="split-logos">
        {projects.map((item, i) => (
          <button
            key={item.slug}
            type="button"
            aria-label={item.title}
            aria-current={i === index || undefined}
            data-project={item.slug}
            className="split-logo brand"
            onClick={(e) => choose(i, e.currentTarget)}
          >
            <Image src={item.mark} alt="" />
          </button>
        ))}
      </div>

      <div ref={preview} className="split-preview">
        <div className="split-frame">
          <div
            className="split-stage"
            onPointerDown={(e) => {
              swipeStart.current = e.pointerType === "touch" ? e.clientX : null;
            }}
            onPointerUp={onSwipeEnd}
            onPointerCancel={() => {
              swipeStart.current = null;
            }}
          >
            {projects.map((item, i) => (
              <div
                key={item.slug}
                className="split-layer"
                data-place={i === index ? "current" : i < index ? "before" : "after"}
                aria-hidden={i !== index}
              >
                <div className="split-track" style={{ "--shot": i === index ? shot : 0 } as CSSProperties}>
                  {/* Other projects keep only their still, ready to slide in. */}
                  {galleries[i].slice(0, i === index ? undefined : 1).map((slide, n) => (
                    <div key={slide.label} className="split-slide" aria-hidden={n !== shot}>
                      <Image
                        src={slide.img}
                        alt={slide.alt}
                        fill
                        sizes="(min-width: 96rem) 80rem, (min-width: 48rem) 84vw, 94vw"
                        className="object-cover"
                        style={{ objectPosition: slide.focus ?? "top" }}
                      />
                      {slide.video && i === index && clip === item.slug && (
                        <video
                          ref={video}
                          src={slide.video}
                          autoPlay
                          muted
                          playsInline
                          aria-hidden
                          tabIndex={-1}
                          onPlay={() => setFinished(null)}
                          onEnded={() => setFinished(item.slug)}
                          onError={() => setFinished(item.slug)}
                          onPlaying={(e) => {
                            e.currentTarget.dataset.playing = "";
                          }}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button
              type="button"
              aria-label={`Enlarge ${project.title}: ${active.label}`}
              aria-haspopup="dialog"
              className="absolute inset-0 cursor-zoom-in rounded-[inherit] focus-visible:outline-offset-[-4px]"
              onClick={(e) => onPreview(project.slug, shot, e.currentTarget)}
            />
            <button type="button" aria-label="Previous screenshot" className="split-arrow left-0" onClick={() => step(-1)}>
              <ArrowLeftIcon className="size-7" />
            </button>
            <button type="button" aria-label="Next screenshot" className="split-arrow right-0" onClick={() => step(1)}>
              <ArrowRightIcon className="size-7" />
            </button>
          </div>
        </div>

        <div
          ref={thumbs}
          role="group"
          aria-label={`${project.title} video and screenshots`}
          className="split-thumbs no-scrollbar relative -mx-1 flex min-w-0 gap-2 overflow-x-auto p-1"
        >
          {media.map((item, n) => (
            <button
              key={`${project.slug}-${item.label}`}
              type="button"
              aria-label={item.video ? "Video" : item.label}
              aria-pressed={n === shot}
              title={item.video ? "Video" : item.label}
              onClick={() => setCurrent({ index, shot: n })}
              className="relative h-12 w-[4.75rem] shrink-0 cursor-pointer overflow-hidden rounded-md opacity-60 transition-opacity duration-(--dur-base) hover:opacity-100 aria-pressed:opacity-100 aria-pressed:ring-2 aria-pressed:ring-accent aria-pressed:ring-offset-1"
            >
              <Image src={item.img} alt="" fill sizes="80px" className="object-cover object-top" />
              {item.video && (
                <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-midnight/45 text-sm text-surface">
                  ▶
                </span>
              )}
            </button>
          ))}
        </div>

        <div key={project.slug} className="split-text split-actions flex flex-wrap gap-2 max-sm:[&>a]:px-2">
          <Link
            href={`/work/${project.slug}`}
            transitionTypes={["nav-forward"]}
            className="inline-flex min-h-11 items-center gap-2 rounded-control bg-accent px-4 text-[0.9375rem] font-medium text-surface transition-colors duration-(--dur-fast) hover:bg-accent-hover"
          >
            Case study
            <ArrowRightIcon className="hidden size-4 min-[22rem]:block" />
          </Link>
          {links.map((link) => (
            <a
              key={link.href}
              href={projectLinkHref(project, link.href)}
              title={link.label}
              target={isDownload(link.href) ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-control border border-line-strong bg-surface px-4 text-[0.9375rem] font-medium transition-colors duration-(--dur-fast) hover:border-accent/60 hover:text-accent-ink"
            >
              <BrandLinkIcon href={link.href} className="size-4" />
              <span className={project.download && !isDownload(link.href) ? "sr-only" : undefined}>
                {project.download && isDownload(link.href) ? "Download" : link.label}
              </span>
            </a>
          ))}
        </div>

        <div className="split-caption grid gap-x-8 gap-y-2 lg:grid-cols-[auto_minmax(0,1fr)]">
          <div key={project.slug} className="split-text">
            <h3 className="font-display text-xl leading-6 font-bold tracking-tight">{project.title}</h3>
            <p className="text-[0.9375rem] leading-6 text-muted">{SHORT_LABEL[project.slug] ?? project.role}</p>
          </div>
          <p
            key={`${project.slug}-${shot}`}
            className="split-text min-h-12 max-w-[95ch] text-base leading-6 text-muted max-md:min-h-[7.5rem]"
          >
            <span className="font-semibold text-ink">{active.label}.</span> {active.text}
          </p>
        </div>
      </div>
    </div>
  );
}
