"use client";

import Image from "next/image";
import Link from "next/link";
import { startTransition, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CloseIcon,
  ExpandIcon,
} from "@/components/icons";
import { groups, type Project, type Shot } from "@/content/projects";

type Filter = "All" | (typeof groups)[number];
const filters: Filter[] = ["All", ...groups];

function getProjectShots(project: Project): (Shot & { label: string })[] {
  const list: (Shot & { label: string })[] = [
    { ...project.cover, label: "Overview" },
  ];
  for (const section of project.sections) {
    for (const shot of section.shots) {
      list.push({
        ...shot,
        label: shot.name ?? section.title,
      });
    }
  }
  return list;
}

export function ProjectGallery({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [activeSlug, setActiveSlug] = useState<string>(projects[0].slug);
  const [shotIdx, setShotIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const visibleProjects = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.group === filter)),
    [filter, projects],
  );

  const activeProject = useMemo(() => {
    const found = visibleProjects.find((p) => p.slug === activeSlug);
    return found ?? visibleProjects[0] ?? projects[0];
  }, [visibleProjects, activeSlug, projects]);

  const activeIndex = useMemo(
    () => Math.max(0, visibleProjects.findIndex((p) => p.slug === activeProject.slug)),
    [visibleProjects, activeProject.slug],
  );

  const shots = useMemo(() => getProjectShots(activeProject), [activeProject]);
  const safeShotIdx = shotIdx < shots.length ? shotIdx : 0;
  const currentShot = shots[safeShotIdx];

  const selectProject = (slug: string) => {
    startTransition(() => {
      setActiveSlug(slug);
      setShotIdx(0);
    });
  };

  const selectFilter = (next: Filter) => {
    startTransition(() => {
      setFilter(next);
      const nextList = next === "All" ? projects : projects.filter((p) => p.group === next);
      if (nextList.length > 0 && !nextList.some((p) => p.slug === activeSlug)) {
        setActiveSlug(nextList[0].slug);
        setShotIdx(0);
      }
    });
  };

  const stepProject = (delta: number) => {
    const nextIdx = (activeIndex + delta + visibleProjects.length) % visibleProjects.length;
    selectProject(visibleProjects[nextIdx].slug);
  };

  const openLightbox = (trigger: HTMLButtonElement | null) => {
    lastTriggerRef.current = trigger;
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowRight") {
        setShotIdx((curr) => (curr + 1) % shots.length);
      } else if (e.key === "ArrowLeft") {
        setShotIdx((curr) => (curr - 1 + shots.length) % shots.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen, shots.length]);

  const countFor = (f: Filter) =>
    f === "All" ? projects.length : projects.filter((p) => p.group === f).length;

  const stackItems = activeProject.stack.split(",").map((item) => item.trim());

  return (
    <>
      <section aria-labelledby="gallery-heading" className="shell mt-14 md:mt-20">
        {/* Top bar: heading + category filters + archive link */}
        <div
          className="flex flex-col justify-between gap-5 border-b border-line pb-5 lg:flex-row lg:items-end"
          data-sc-in
        >
          <div>
            <h2
              id="gallery-heading"
              className="text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.06] font-extrabold tracking-[-0.03em] text-ink"
            >
              Selected work
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="tablist"
              aria-label="Filter gallery by category"
              className="flex flex-wrap items-center gap-1.5"
            >
              {filters.map((f) => {
                const isSelected = filter === f;
                return (
                  <button
                    key={f}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => selectFilter(f)}
                    className={`inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg px-3.5 text-[0.875rem] font-medium transition-colors duration-(--dur-fast) ${
                      isSelected
                        ? "bg-ink text-surface"
                        : "border border-line bg-surface text-muted hover:border-accent hover:text-ink"
                    }`}
                  >
                    <span>{f}</span>
                    <span
                      className={`tabular-nums text-[0.75rem] ${
                        isSelected ? "text-surface/75" : "text-muted/75"
                      }`}
                    >
                      {countFor(f)}
                    </span>
                  </button>
                );
              })}
            </div>

            <Link
              href="/work"
              transitionTypes={["nav-forward"]}
              className="ml-1 inline-flex min-h-10 items-center gap-1 px-2 text-[0.875rem] font-semibold text-accent-ink transition-colors duration-(--dur-fast) hover:text-accent-hover"
            >
              Full archive
              <ArrowUpRightIcon className="size-4" />
            </Link>
          </div>
        </div>

        {/* Interactive Exhibition Dock: Selectable Project Strip */}
        <div className="mt-6">
          <div className="no-scrollbar flex gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-6 lg:overflow-visible lg:pb-0">
            {visibleProjects.map((project) => {
              const isSelected = project.slug === activeProject.slug;
              const thumbPos = project.slug === "music-by-dame" ? "object-center" : "object-top";
              return (
                <button
                  key={project.slug}
                  type="button"
                  onClick={() => selectProject(project.slug)}
                  aria-pressed={isSelected}
                  className={`group flex w-[13.5rem] shrink-0 cursor-pointer flex-col overflow-hidden rounded-card border text-left transition-colors duration-(--dur-fast) lg:w-auto ${
                    isSelected
                      ? "border-accent bg-surface shadow-(--shadow-card) ring-1 ring-accent/25"
                      : "border-line bg-surface/75 opacity-80 hover:border-line-strong hover:bg-surface hover:opacity-100"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-bezel">
                    <Image
                      src={project.cover.img}
                      alt=""
                      fill
                      sizes="(min-width: 64rem) 16vw, 220px"
                      className={`work-media-img object-cover ${thumbPos}`}
                    />
                  </div>
                  <div className="flex items-baseline justify-between gap-2 px-3 py-2.5">
                    <span
                      className={`truncate font-display text-[0.9375rem] font-bold tracking-[-0.015em] ${
                        isSelected ? "text-accent-ink" : "text-ink group-hover:text-accent-ink"
                      }`}
                    >
                      {project.title}
                    </span>
                    <span className="shrink-0 text-[0.75rem] font-medium text-muted tabular-nums">
                      {project.year}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Main Stage */}
        <div className="mt-5 overflow-hidden rounded-panel border border-line bg-surface shadow-(--shadow-card)">
          <div className="grid lg:grid-cols-12">
            {/* Left 7 cols: Live Multi-Screen Showcase */}
            <div className="flex flex-col border-b border-line bg-canvas/65 p-4 sm:p-6 lg:col-span-7 lg:border-r lg:border-b-0">
              <button
                type="button"
                onClick={(e) => openLightbox(e.currentTarget)}
                aria-label={`Inspect ${currentShot.label} full screen`}
                data-sc-tilt="3"
                className="group relative block w-full cursor-zoom-in overflow-hidden rounded-card border border-line bg-bezel text-left shadow-(--shadow-card)"
              >
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    key={`${activeProject.slug}-${safeShotIdx}`}
                    src={currentShot.img}
                    alt={currentShot.alt}
                    fill
                    loading="eager"
                    sizes="(min-width: 64rem) 52vw, 96vw"
                    className="object-contain"
                  />
                </div>
              </button>

              {/* Active Screenshot Caption & Prev/Next Controls */}
              <div className="mt-4 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[0.9rem] font-semibold text-ink">
                    {currentShot.label}
                    <span className="ml-2 font-normal text-muted tabular-nums">
                      {safeShotIdx + 1} / {shots.length}
                    </span>
                  </p>
                  <p className="mt-1 text-[0.875rem] leading-relaxed text-muted">
                    {currentShot.caption ?? activeProject.summary}
                  </p>
                </div>

                {shots.length > 1 ? (
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Previous screenshot"
                      onClick={() =>
                        setShotIdx((curr) => (curr - 1 + shots.length) % shots.length)
                      }
                      className="inline-flex size-10 cursor-pointer items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors duration-(--dur-fast) hover:border-accent hover:text-accent-ink"
                    >
                      <ArrowLeftIcon className="size-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next screenshot"
                      onClick={() => setShotIdx((curr) => (curr + 1) % shots.length)}
                      className="inline-flex size-10 cursor-pointer items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors duration-(--dur-fast) hover:border-accent hover:text-accent-ink"
                    >
                      <ArrowRightIcon className="size-4" />
                    </button>
                  </div>
                ) : null}
              </div>

              {/* Inline Multi-Screen Selector Tabs */}
              {shots.length > 1 ? (
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-4">
                  {shots.map((shot, idx) => {
                    const active = idx === safeShotIdx;
                    return (
                      <button
                        key={`${shot.label}-${idx}`}
                        type="button"
                        onClick={() => setShotIdx(idx)}
                        className={`min-h-9 cursor-pointer rounded-md px-3 text-[0.8125rem] font-medium transition-colors duration-(--dur-fast) ${
                          active
                            ? "bg-ink text-surface"
                            : "border border-line bg-surface text-muted hover:border-accent hover:text-ink"
                        }`}
                      >
                        {shot.label}
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </div>

            {/* Right 5 cols: Full Engineering Dossier */}
            <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[0.8125rem] font-semibold text-accent-ink">
                    {activeProject.role}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      aria-label="Previous project"
                      onClick={() => stepProject(-1)}
                      className="inline-flex size-9 cursor-pointer items-center justify-center rounded-md border border-line bg-canvas text-ink transition-colors duration-(--dur-fast) hover:border-accent hover:text-accent-ink"
                    >
                      <ArrowLeftIcon className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next project"
                      onClick={() => stepProject(1)}
                      className="inline-flex size-9 cursor-pointer items-center justify-center rounded-md border border-line bg-canvas text-ink transition-colors duration-(--dur-fast) hover:border-accent hover:text-accent-ink"
                    >
                      <ArrowRightIcon className="size-3.5" />
                    </button>
                  </div>
                </div>

                <h3 className="mt-2 font-display text-[clamp(1.65rem,2.6vw,2.15rem)] leading-[1.06] font-extrabold tracking-[-0.03em] text-ink">
                  {activeProject.title}
                </h3>

                <p className="mt-3 text-[0.95rem] leading-[1.62] text-ink/90">
                  {activeProject.intro}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-line pt-4 text-[0.875rem] leading-[1.52] text-muted">
                  {activeProject.highlights.slice(0, 3).map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-xs bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {stackItems.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md bg-surface-subtle px-2.5 py-1 text-[0.8125rem] font-medium text-ink/85"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-line pt-5">
                <Link
                  href={`/work/${activeProject.slug}`}
                  transitionTypes={["nav-forward"]}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-accent px-5 text-[0.9375rem] font-semibold text-surface transition-colors duration-(--dur-fast) hover:bg-accent-hover"
                >
                  Open full case study
                  <ArrowRightIcon className="size-4" />
                </Link>

                {activeProject.links[0] ? (
                  <a
                    href={activeProject.links[0].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-4 text-[0.9375rem] font-medium text-ink transition-colors duration-(--dur-fast) hover:border-accent hover:text-accent-ink"
                  >
                    {activeProject.links[0].label}
                    <ArrowUpRightIcon className="size-4" />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox */}
      {lightboxOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProject.title} screenshot viewer`}
          className="fixed inset-0 z-50 flex flex-col bg-midnight/92 p-4 sm:p-6 md:p-8"
          onClick={closeLightbox}
        >
          <div
            className="mx-auto flex w-full max-w-[86rem] items-center justify-between gap-4 pb-4 text-surface"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-[0.9rem] font-medium text-surface/90 tabular-nums">
              {activeProject.title} — {currentShot.label} ({safeShotIdx + 1} / {shots.length})
            </p>
            <div className="flex items-center gap-2">
              {shots.length > 1 ? (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setShotIdx((curr) => (curr - 1 + shots.length) % shots.length)
                    }
                    className="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg border border-surface/20 bg-surface/10 text-surface transition-colors duration-(--dur-fast) hover:bg-accent"
                  >
                    <ArrowLeftIcon className="size-4.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => setShotIdx((curr) => (curr + 1) % shots.length)}
                    className="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg border border-surface/20 bg-surface/10 text-surface transition-colors duration-(--dur-fast) hover:bg-accent"
                  >
                    <ArrowRightIcon className="size-4.5" />
                  </button>
                </>
              ) : null}
              <button
                ref={closeBtnRef}
                type="button"
                aria-label="Close viewer"
                onClick={closeLightbox}
                className="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg border border-surface/20 bg-surface/10 text-surface transition-colors duration-(--dur-fast) hover:bg-accent"
              >
                <CloseIcon className="size-4.5" />
              </button>
            </div>
          </div>

          <div
            className="mx-auto flex min-h-0 flex-1 w-full max-w-[86rem] items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={currentShot.img}
              alt={currentShot.alt}
              sizes="95vw"
              className="max-h-full w-auto rounded-card object-contain shadow-2xl"
            />
          </div>

          {currentShot.caption ? (
            <p
              className="mx-auto mt-4 max-w-[66ch] text-center text-[0.9375rem] text-surface/85"
              onClick={(e) => e.stopPropagation()}
            >
              {currentShot.caption}
            </p>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
