"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, ViewTransition, type PointerEvent } from "react";
import { ArrowUpRightIcon, BrandLinkIcon } from "@/components/icons";
import { isDownload, type Project } from "@/content/projects";

const SHORT_LABEL: Record<string, string> = {
  "chained-up-audio": "Audio plug-in suite",
  syncopate: "Mac reel editor",
  phrasewax: "Sample digger",
  dame: "House producer and DJ project",
  simmer: "AI agent monitor for Mac",
  "dame-terminal": "macOS operations hub",
  kenning: "IT exam trainer",
};

export function Work({
  project,
  eager,
  wide = false,
  onPreview,
}: {
  project: Project;
  eager: boolean;
  wide?: boolean;
  onPreview?: (slug: string, trigger: HTMLElement) => void;
}) {
  const [playing, setPlaying] = useState(false);
  const hoverTimer = useRef<number>(undefined);

  const stopVideo = () => {
    window.clearTimeout(hoverTimer.current);
    setPlaying(false);
  };
  const startVideo = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Wait briefly so sweeping across the grid doesn't download every video.
    hoverTimer.current = window.setTimeout(() => setPlaying(true), 150);
  };
  const hoverVideo = project.video && {
    onPointerEnter: startVideo,
    onPointerLeave: stopVideo,
    onClick: stopVideo,
  };

  const cover = (
    <ViewTransition name={`cover-${project.slug}`} share="morph" default="none">
      <span className="project-cover" data-project={project.slug}>
        <Image
          src={project.cover.img}
          alt={project.cover.alt}
          sizes={
            wide
              ? "(min-width: 82rem) 42rem, (min-width: 48rem) 50vw, 90vw"
              : "(min-width: 82rem) 34rem, (min-width: 48rem) 44vw, 90vw"
          }
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          className="work-media-img"
        />
        {playing && (
          <video
            src={`/media/${project.slug}/intro.mp4`}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden
            tabIndex={-1}
            onPlaying={(e) => {
              e.currentTarget.dataset.playing = "";
            }}
          />
        )}
      </span>
    </ViewTransition>
  );

  const media = onPreview ? (
    <button
      type="button"
      className="relative z-10 block w-full cursor-zoom-in rounded-card"
      aria-label={`Preview ${project.title}`}
      onClick={(e) => onPreview(project.slug, e.currentTarget)}
    >
      {cover}
    </button>
  ) : (
    cover
  );

  const externalLinks = project.links.length > 0 && (
    <ul
      aria-label={`${project.title} links`}
      className={`relative z-20 flex flex-wrap items-center gap-2 ${wide ? "mt-5" : "mt-3"}`}
    >
      {project.links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target={isDownload(link.href) ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-control border border-line bg-canvas px-3 text-sm font-medium text-muted transition-[color,background-color,border-color,transform] duration-(--dur-fast) hover:border-accent/45 hover:bg-accent-soft/70 hover:text-accent-ink motion-safe:hover:-translate-y-0.5 active:translate-y-0"
          >
            <BrandLinkIcon href={link.href} className="size-4" />
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );

  if (wide) {
    return (
      <article {...hoverVideo} className="relative md:col-span-2 md:grid md:grid-cols-[1.15fr_1fr] md:items-center md:gap-8 md:rounded-panel md:border md:border-line md:bg-surface md:p-5 md:shadow-(--shadow-card) md:transition-colors md:duration-(--dur-fast) md:hover:border-accent/45">
        <div>{media}</div>
        <div className="mt-4 md:mt-0 md:pr-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl leading-tight font-bold tracking-tight md:text-3xl">
                <Link
                  href={`/work/${project.slug}`}
                  transitionTypes={["nav-forward"]}
                  className="after:absolute after:inset-0 after:rounded-card md:after:rounded-panel hover:text-accent-ink"
                >
                  {project.title}
                  <ArrowUpRightIcon className="ml-1 inline size-5 align-baseline text-accent-ink md:size-6" />
                </Link>
              </h3>
              <p className="mt-1 text-[0.9375rem] font-medium text-accent-ink">
                {SHORT_LABEL[project.slug] ?? project.role}
              </p>
            </div>
            <span className="pt-1 text-sm whitespace-nowrap text-muted tabular-nums">{project.year}</span>
          </div>
          <p className="mt-3 max-w-[46ch] text-[0.9375rem] leading-relaxed text-muted">
            {onPreview ? project.spotlight : project.summary}
          </p>
          <p className="mt-3 text-sm font-medium text-ink/75">{project.stack}</p>
          {externalLinks}
        </div>
      </article>
    );
  }

  return (
    <article {...hoverVideo} className="relative">
      {media}
      <div className="mt-4 flex items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl leading-tight font-bold tracking-tight">
            <Link
              href={`/work/${project.slug}`}
              transitionTypes={["nav-forward"]}
              className="after:absolute after:inset-0 after:rounded-card hover:text-accent-ink"
            >
              {project.title}
              <ArrowUpRightIcon className="ml-1 inline size-5 align-baseline text-accent-ink" />
            </Link>
          </h3>
          <p className="mt-1 text-[0.9375rem] text-muted">{SHORT_LABEL[project.slug] ?? project.role}</p>
        </div>
        <span className="text-sm whitespace-nowrap text-muted tabular-nums">{project.year}</span>
      </div>
      <div className="project-detail">
        <div>
          <p className={onPreview ? undefined : "hidden"}>{project.spotlight}</p>
          <p className="mt-2 text-sm font-medium">{project.stack}</p>
        </div>
      </div>
      {!onPreview && <p className="mt-3 max-w-[56ch] text-muted">{project.summary}</p>}
      {!onPreview && externalLinks}
    </article>
  );
}

export function WorkIndex({ items }: { items: Project[] }) {
  return (
    <div className="index-list divide-y divide-line border-y border-line">
      {items.map((project) => (
        <Link
          key={project.slug}
          href={`/work/${project.slug}`}
          transitionTypes={["nav-forward"]}
          className="index-row group grid min-h-14 grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 px-2 py-4 transition-colors hover:bg-surface sm:grid-cols-[minmax(11rem,1.2fr)_minmax(10rem,1.2fr)_minmax(9rem,1fr)_auto]"
        >
          <span className="font-display text-[1.0625rem] font-semibold tracking-[-0.015em] text-ink transition-colors duration-(--dur-fast) group-hover:text-accent-ink">
            {project.title}
          </span>
          <span className="hidden text-[0.9375rem] text-muted sm:block">
            {project.role}
          </span>
          <span className="hidden text-[0.875rem] text-muted/85 md:block">
            {project.stack}
          </span>
          <span className="inline-flex items-center justify-end gap-2 text-[0.8125rem] font-medium text-muted">
            <span className="whitespace-nowrap tabular-nums">{project.year}</span>
            <ArrowUpRightIcon className="size-4 text-muted/65 transition-transform duration-(--dur-fast) ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-ink" />
          </span>
        </Link>
      ))}
    </div>
  );
}
