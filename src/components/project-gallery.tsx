"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  BrandLinkIcon,
  CloseIcon,
} from "@/components/icons";
import { WorkArchive } from "@/components/work-archive";
import { ProjectIntro } from "@/components/project-intro";
import { isDownload, projects, type Project, type Shot } from "@/content/projects";

type Media = Shot & { label: string; video?: true };

function getProjectShots(project: Project): Media[] {
  const list: Media[] = [{ ...project.cover, label: "Overview" }];
  if (project.video) list.unshift({ ...project.cover, label: "Intro video", video: true });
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

export function ProjectGallery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [shotIdx, setShotIdx] = useState(0);

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const selectedIndex = projects.findIndex((p) => p.slug === selectedSlug);
  const selectedProject = selectedIndex >= 0 ? projects[selectedIndex] : null;

  const activeShots = useMemo(
    () => (selectedProject ? getProjectShots(selectedProject) : []),
    [selectedProject],
  );

  // Every download keeps its label; the rest shrink to icons after the first link.
  const links = selectedProject?.links ?? [];
  const labelledLinks = links.filter((link, i) => i === 0 || isDownload(link.href));
  const iconLinks = links.filter((link) => !labelledLinks.includes(link));

  const safeShotIdx = shotIdx < activeShots.length ? shotIdx : 0;

  const openModal = (slug: string, trigger: HTMLElement) => {
    lastTriggerRef.current = trigger;
    setSelectedSlug(slug);
    setShotIdx(0);
  };

  const closeModal = () => {
    setSelectedSlug(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  const stepProject = (delta: number) => {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + delta + projects.length) % projects.length;
    setSelectedSlug(projects[nextIdx].slug);
    setShotIdx(0);
  };

  useEffect(() => {
    if (!selectedProject) return;
    dialogRef.current?.showModal();
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLVideoElement) return;
      if (e.key === "ArrowRight") {
        setShotIdx((curr) => (curr + 1) % activeShots.length);
      } else if (e.key === "ArrowLeft") {
        setShotIdx((curr) => (curr - 1 + activeShots.length) % activeShots.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject, activeShots.length]);

  return (
    <>
      <section id="work" aria-labelledby="gallery-heading" className="shell scroll-mt-24 md:mt-4">
        <WorkArchive onPreview={openModal} />
      </section>

      {selectedProject ? (
        <dialog
          ref={dialogRef}
          aria-labelledby="modal-project-title"
          className="animate-scrim fixed inset-0 z-50 m-0 h-dvh max-h-none w-full max-w-none items-center justify-center bg-midnight/78 p-3 text-ink backdrop-blur-sm open:flex sm:p-6"
          onClick={closeModal}
          onCancel={closeModal}
        >
          <div
            className="animate-modal flex max-h-[92dvh] w-full max-w-[76rem] flex-col overflow-hidden rounded-panel border border-line-strong bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Pop-Up Header with In-Modal Project Switcher */}
            <div className="flex items-center justify-between gap-4 border-b border-line px-3 py-3 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    aria-label="Previous project"
                    onClick={() => stepProject(-1)}
                    className="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg border border-line bg-canvas text-ink transition-colors duration-(--dur-fast) hover:border-accent hover:text-accent-ink"
                  >
                    <ArrowLeftIcon className="size-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project"
                    onClick={() => stepProject(1)}
                    className="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg border border-line bg-canvas text-ink transition-colors duration-(--dur-fast) hover:border-accent hover:text-accent-ink"
                  >
                    <ArrowRightIcon className="size-4" />
                  </button>
                </div>

                <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <h3
                    id="modal-project-title"
                    className="truncate font-display text-[1.3rem] leading-tight font-extrabold tracking-[-0.025em] text-ink sm:text-[1.55rem]"
                  >
                    {selectedProject.title}
                  </h3>
                  <span className="hidden text-[0.875rem] font-medium text-accent-ink sm:inline">
                    {selectedProject.role}
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <span className="hidden text-[0.8125rem] font-medium text-muted tabular-nums md:inline">
                  {selectedIndex + 1} / {projects.length}
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  aria-label="Close pop-up"
                  onClick={closeModal}
                  className="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg border border-line bg-canvas text-ink transition-colors duration-(--dur-fast) hover:border-accent hover:text-accent-ink"
                >
                  <CloseIcon className="size-4.5" />
                </button>
              </div>
            </div>

            {/* Pop-Up Body */}
            <div key={selectedProject.slug} className="grid min-h-0 flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12 lg:overflow-hidden">
              <div className="flex min-w-0 flex-col border-b border-line bg-canvas/75 p-4 sm:p-6 lg:col-span-7 lg:overflow-y-auto lg:border-r lg:border-b-0">
                <div className="relative aspect-video shrink-0 overflow-hidden rounded-card border border-line bg-bezel shadow-(--shadow-card)">
                  {activeShots[safeShotIdx].video ? (
                    <ProjectIntro
                      slug={selectedProject.slug}
                      title={selectedProject.title}
                      poster={selectedProject.cover.img.src}
                    />
                  ) : (
                    <Image
                      key={`${selectedProject.slug}-${safeShotIdx}`}
                      src={activeShots[safeShotIdx].img}
                      alt={activeShots[safeShotIdx].alt}
                      fill
                      sizes="(min-width: 64rem) 50vw, 94vw"
                      className="object-contain"
                    />
                  )}
                </div>

                {/* Active Screen Info + Arrows */}
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[0.9rem] font-semibold text-ink">
                      {activeShots[safeShotIdx].label}
                      <span className="ml-2 font-normal text-muted tabular-nums">
                        {safeShotIdx + 1} / {activeShots.length}
                      </span>
                    </p>
                    {activeShots[safeShotIdx].caption ? (
                      <p className="mt-1 text-[0.875rem] leading-relaxed text-muted">
                        {activeShots[safeShotIdx].caption}
                      </p>
                    ) : null}
                  </div>

                  {activeShots.length > 1 ? (
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        aria-label="Previous media"
                        onClick={() =>
                          setShotIdx(
                            (curr) => (curr - 1 + activeShots.length) % activeShots.length,
                          )
                        }
                        className="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors duration-(--dur-fast) hover:border-accent hover:text-accent-ink"
                      >
                        <ArrowLeftIcon className="size-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next media"
                        onClick={() =>
                          setShotIdx((curr) => (curr + 1) % activeShots.length)
                        }
                        className="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors duration-(--dur-fast) hover:border-accent hover:text-accent-ink"
                      >
                        <ArrowRightIcon className="size-4" />
                      </button>
                    </div>
                  ) : null}
                </div>

                {/* Media thumbnails */}
                {activeShots.length > 1 ? (
                  <div className="no-scrollbar mt-4 flex gap-2.5 overflow-x-auto pb-1">
                    {activeShots.map((shot, idx) => {
                      const active = idx === safeShotIdx;
                      return (
                        <button
                          key={`${shot.label}-${idx}`}
                          aria-pressed={active}
                          type="button"
                          onClick={() => setShotIdx(idx)}
                          className={`group flex w-28 shrink-0 cursor-pointer flex-col overflow-hidden rounded-lg border text-left transition-colors duration-(--dur-fast) ${
                            active
                              ? "border-accent bg-surface ring-1 ring-accent/30"
                              : "border-line bg-surface/80 opacity-75 hover:border-line-strong hover:opacity-100"
                          }`}
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-bezel">
                            <Image
                              src={shot.img}
                              alt=""
                              fill
                              sizes="120px"
                              className="object-cover object-top"
                            />
                            {shot.video && (
                              <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-midnight/60 text-xl text-surface">
                                ▶
                              </span>
                            )}
                          </div>
                          <span
                            className={`truncate px-2 py-1 text-[0.75rem] font-medium ${
                              active ? "text-accent-ink" : "text-muted"
                            }`}
                          >
                            {shot.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : null}
              </div>

              {/* Right 5 cols: Clear Technical Details & Pinned Action Bar */}
              <div className="flex min-h-0 flex-col lg:col-span-5">
                <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-6">
                  <p className="text-[0.925rem] leading-[1.6] text-ink/90">
                    {selectedProject.intro}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-line pt-4 text-[0.85rem] leading-[1.5] text-muted">
                    {selectedProject.highlights.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 size-1.5 shrink-0 rounded-xs bg-accent"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <dl className="mt-4 grid grid-cols-2 gap-3.5 border-t border-line pt-4">
                    {selectedProject.facts.map(([term, detail]) => (
                      <div key={term}>
                        <dt className="text-[0.75rem] font-semibold text-accent-ink">
                          {term}
                        </dt>
                        <dd className="mt-0.5 text-[0.8125rem] leading-snug text-ink/90">
                          {detail}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2 border-t border-line bg-surface px-5 py-4 sm:px-6">
                  <Link
                    href={`/work/${selectedProject.slug}`}
                    transitionTypes={["nav-forward"]}
                    onClick={closeModal}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-accent px-5 text-[0.9375rem] font-semibold text-surface transition-colors duration-(--dur-fast) hover:bg-accent-hover"
                  >
                    Full case study
                    <ArrowRightIcon className="size-4" />
                  </Link>

                  {labelledLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target={isDownload(link.href) ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line-strong bg-surface px-4 text-[0.9375rem] font-medium text-ink transition-[color,background-color,border-color,transform] duration-(--dur-fast) hover:border-accent/60 hover:bg-accent-soft/60 hover:text-accent-ink motion-safe:hover:-translate-y-0.5 active:translate-y-0"
                    >
                      <BrandLinkIcon href={link.href} className="size-4" />
                      {link.label}
                      {!isDownload(link.href) && <ArrowUpRightIcon className="size-3.5 opacity-70" />}
                    </a>
                  ))}

                  {iconLinks.length > 0 ? (
                    <ul aria-label={`${selectedProject.title} links`} className="flex flex-wrap items-center gap-1.5">
                      {iconLinks.map((link) => (
                        <li key={link.href}>
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={link.label}
                            title={link.label}
                            className="inline-flex size-11 items-center justify-center rounded-control border border-line bg-canvas text-ink/85 transition-[color,background-color,border-color,transform] duration-(--dur-fast) hover:border-accent/50 hover:bg-accent-soft/75 hover:text-accent-ink motion-safe:hover:-translate-y-0.5 active:translate-y-0"
                          >
                            <BrandLinkIcon href={link.href} className="size-4.5" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </dialog>
      ) : null}
    </>
  );
}
