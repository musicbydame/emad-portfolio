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
import { ProjectIntro } from "@/components/project-intro";
import { ProjectSplit } from "@/components/project-split";
import { SHORT_LABEL } from "@/components/work";
import { getMedia, isDownload, projects } from "@/content/projects";

export function ProjectGallery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [shotIdx, setShotIdx] = useState(0);

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const selectedIndex = projects.findIndex((p) => p.slug === selectedSlug);
  const selectedProject = selectedIndex >= 0 ? projects[selectedIndex] : null;

  const activeShots = useMemo(
    () => (selectedProject ? getMedia(selectedProject) : []),
    [selectedProject],
  );

  // Every download keeps its label; the rest shrink to icons after the first link.
  const links = selectedProject?.links ?? [];
  const labelledLinks = links.filter((link, i) => i === 0 || isDownload(link.href));
  const iconLinks = links.filter((link) => !labelledLinks.includes(link));

  const safeShotIdx = shotIdx < activeShots.length ? shotIdx : 0;

  const shot = activeShots[safeShotIdx];

  const stepShot = (delta: number) =>
    setShotIdx((curr) => (curr + delta + activeShots.length) % activeShots.length);

  const openModal = (slug: string, shot: number, trigger: HTMLElement) => {
    lastTriggerRef.current = trigger;
    setSelectedSlug(slug);
    setShotIdx(shot);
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
      <section id="work" aria-labelledby="gallery-heading" className="mx-auto w-full max-w-[96rem] scroll-mt-24 px-(--gutter) md:mt-4">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 id="gallery-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
            Selected work
          </h2>
          <Link
            href="/work"
            transitionTypes={["nav-forward"]}
            className="inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-medium text-muted transition-colors duration-(--dur-fast) hover:text-accent-ink"
          >
            All work
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>
        <ProjectSplit onPreview={openModal} paused={selectedProject !== null} />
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
            className="preview-panel animate-modal flex max-h-full flex-col overflow-y-auto rounded-panel bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 p-3 sm:px-4">
              <span
                className="brand grid size-11 shrink-0 place-items-center rounded-lg ring-1 ring-line ring-inset"
                data-project={selectedProject.slug}
              >
                <Image src={selectedProject.mark} alt="" className="size-6" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 id="modal-project-title" className="truncate font-display text-xl leading-tight font-bold tracking-tight">
                  {selectedProject.title}
                </h3>
                <p className="truncate text-sm text-muted">
                  {SHORT_LABEL[selectedProject.slug] ?? selectedProject.role}
                </p>
              </div>
              <button type="button" aria-label="Previous project" onClick={() => stepProject(-1)} className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line bg-canvas text-ink transition-colors duration-(--dur-fast) hover:border-accent hover:text-accent-ink max-sm:hidden">
                <ArrowLeftIcon className="size-4" />
              </button>
              <button type="button" aria-label="Next project" onClick={() => stepProject(1)} className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line bg-canvas text-ink transition-colors duration-(--dur-fast) hover:border-accent hover:text-accent-ink max-sm:hidden">
                <ArrowRightIcon className="size-4" />
              </button>
              <button ref={closeBtnRef} type="button" aria-label="Close preview" onClick={closeModal} className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line bg-canvas text-ink transition-colors duration-(--dur-fast) hover:border-accent hover:text-accent-ink">
                <CloseIcon className="size-4.5" />
              </button>
            </div>

            <div className="brand relative aspect-video w-full shrink-0 overflow-hidden" data-project={selectedProject.slug}>
              {shot.video ? (
                <ProjectIntro
                  key={selectedProject.slug}
                  slug={selectedProject.slug}
                  title={selectedProject.title}
                  poster={selectedProject.preview.src}
                  src={selectedProject.video ? undefined : `/media/${selectedProject.slug}/preview.mp4`}
                />
              ) : (
                <Image
                  key={`${selectedProject.slug}-${safeShotIdx}`}
                  src={shot.img}
                  alt={shot.alt}
                  fill
                  sizes="(min-width: 76rem) 76rem, 96vw"
                  className="object-contain"
                />
              )}
            </div>

            <div className="flex items-center gap-2 border-b border-line p-3 sm:px-4">
              <div className="no-scrollbar -m-1 flex min-w-0 flex-1 gap-2 overflow-x-auto p-1">
                {activeShots.map((item, idx) => (
                  <button
                    key={`${item.label}-${idx}`}
                    type="button"
                    aria-label={item.label}
                    aria-pressed={idx === safeShotIdx}
                    title={item.label}
                    onClick={() => setShotIdx(idx)}
                    className="relative h-11 w-[4.5rem] shrink-0 cursor-pointer overflow-hidden rounded-md opacity-60 transition-opacity duration-(--dur-fast) hover:opacity-100 aria-pressed:opacity-100 aria-pressed:ring-2 aria-pressed:ring-accent aria-pressed:ring-offset-1"
                  >
                    <Image src={item.img} alt="" fill sizes="72px" className="object-cover object-top" />
                    {item.video && (
                      <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-midnight/45 text-sm text-surface">
                        ▶
                      </span>
                    )}
                  </button>
                ))}
              </div>
              <button type="button" aria-label="Previous media" onClick={() => stepShot(-1)} className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line bg-canvas text-ink transition-colors duration-(--dur-fast) hover:border-accent hover:text-accent-ink">
                <ArrowLeftIcon className="size-4" />
              </button>
              <button type="button" aria-label="Next media" onClick={() => stepShot(1)} className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line bg-canvas text-ink transition-colors duration-(--dur-fast) hover:border-accent hover:text-accent-ink">
                <ArrowRightIcon className="size-4" />
              </button>
            </div>

            <div className="flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
              <p className="max-w-[58ch] text-[0.9375rem] leading-normal text-muted">
                <span className="font-semibold text-ink">{shot.label}.</span> {shot.text}
              </p>
                <div className="flex flex-wrap items-center gap-2 lg:shrink-0 lg:flex-nowrap">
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
        </dialog>
      ) : null}
    </>
  );
}
