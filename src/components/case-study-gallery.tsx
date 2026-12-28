"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useMemo, useRef, useState, ViewTransition } from "react";
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from "@/components/icons";

type ShotItem = {
  img: StaticImageData;
  alt: string;
  name?: string;
  caption?: string;
};

type SectionItem = {
  title: string;
  body: string;
  shots: ShotItem[];
};

export function CaseStudyGallery({
  slug,
  cover,
  note,
  sections,
  children,
}: {
  children: React.ReactNode;
  slug: string;
  cover: ShotItem;
  note?: string;
  sections: SectionItem[];
}) {
  const { allShots, sectionStarts } = useMemo(() => {
    const list: (ShotItem & { sectionTitle?: string })[] = [cover];
    const starts: number[] = [];
    for (const s of sections) {
      starts.push(list.length);
      for (const shot of s.shots) {
        list.push({ ...shot, sectionTitle: s.title });
      }
    }
    return { allShots: list, sectionStarts: starts };
  }, [cover, sections]);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeShotIds, setActiveShotIds] = useState<Record<string, string>>({});
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const openLightbox = (index: number, trigger: HTMLButtonElement | null) => {
    lastTriggerRef.current = trigger;
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  const isOpen = lightboxIndex !== null;
  useEffect(() => {
    if (!isOpen) return;
    dialogRef.current?.showModal();
    closeButtonRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setLightboxIndex((curr) => (curr === null ? null : (curr + 1) % allShots.length));
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((curr) =>
          curr === null ? null : (curr - 1 + allShots.length) % allShots.length,
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, allShots.length]);

  // Track which shot in each multi-shot section is closest to viewport focus
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-shot-id]"));
    if (els.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const sec = el.dataset.sectionTitle;
            const id = el.dataset.shotId;
            if (sec && id) {
              setActiveShotIds((prev) => (prev[sec] === id ? prev : { ...prev, [sec]: id }));
            }
          }
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: 0.05 },
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

  return (
    <>
      {/* Hero Cover Frame */}
      <div className="rise mt-10 md:mt-12" style={{ "--i": 1 } as React.CSSProperties}>
        <div className="media-plate p-2">
          <ViewTransition name={`cover-${slug}`} share="morph" default="none">
            <button
              type="button"
              onClick={(e) => openLightbox(0, e.currentTarget)}
              aria-label="Inspect full-size cover image"
              className="media-plate-inner block w-full cursor-zoom-in bg-bezel text-left"
            >
              <Image
                src={cover.img}
                alt={cover.alt}
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 82rem) 78rem, 96vw"
                className="h-auto w-full"
              />
            </button>
          </ViewTransition>
        </div>
        {note ? <p className="mt-3 text-[0.875rem] text-muted">{note}</p> : null}
      </div>

      {children}

      {/* Sticky Split-Screen Chapters */}
      <div className="mt-12 space-y-16 md:mt-16 md:space-y-24">
        {sections.map((section, sectionIdx) => {
          const startIdx = sectionStarts[sectionIdx] ?? 1;
          const namedShots = section.shots.filter((s) => Boolean(s.name));
          const activeId = activeShotIds[section.title] ?? `${section.title}-0`;

          return (
            <section
              key={section.title}
              aria-labelledby={`section-${section.title}`}
              className="grid gap-10 border-t border-line pt-10 lg:grid-cols-[minmax(17rem,22rem)_minmax(0,1fr)] lg:gap-12 lg:pt-14"
            >
              {/* Sticky narrative & shot index */}
              <div className="lg:sticky lg:top-24 lg:self-start">
                <h2
                  id={`section-${section.title}`}
                  className="text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.1] font-bold tracking-[-0.025em] text-ink"
                >
                  {section.title}
                </h2>
                <p className="mt-4 max-w-[44ch] text-[0.975rem] leading-[1.65] text-muted">
                  {section.body}
                </p>

                {namedShots.length > 1 ? (
                  <nav
                    aria-label={`${section.title} screens`}
                    className="mt-6 hidden border-l border-line pl-3 lg:block"
                  >
                    <ul className="space-y-1">
                      {section.shots.map((shot, idx) => {
                        if (!shot.name) return null;
                        const id = `${section.title}-${idx}`;
                        const isActive = activeId === id;
                        return (
                          <li key={id}>
                            <a
                              href={`#${encodeURIComponent(id)}`}
                              aria-current={isActive ? "location" : undefined}
                              className={`block rounded-md px-2.5 py-3 text-[0.875rem] font-medium transition-colors duration-(--dur-fast) ${
                                isActive
                                  ? "bg-accent-soft text-accent-ink"
                                  : "text-muted hover:text-ink"
                              }`}
                            >
                              {shot.name}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </nav>
                ) : null}
              </div>

              {/* Visual showcase column */}
              <div className="space-y-10 md:space-y-12">
                {section.shots.map((shot, idx) => {
                  const globalIdx = startIdx + idx;
                  const id = `${section.title}-${idx}`;

                  return (
                    <figure
                      key={shot.alt}
                      id={encodeURIComponent(id)}
                      data-shot-id={id}
                      data-section-title={section.title}
                      className="scroll-mt-24"
                    >
                      <div className="media-plate p-2">
                        <button
                          type="button"
                          onClick={(e) => openLightbox(globalIdx, e.currentTarget)}
                          aria-label={`Inspect ${shot.name ?? shot.alt} full size`}
                          className="media-plate-inner block w-full cursor-zoom-in bg-bezel text-left"
                        >
                          <Image
                            src={shot.img}
                            alt={shot.alt}
                            sizes="(min-width: 64rem) 56vw, 96vw"
                            className="h-auto w-full"
                          />
                        </button>
                      </div>

                      {shot.caption || shot.name ? (
                        <figcaption className="mt-3.5 max-w-[62ch] px-1 text-[0.9375rem] leading-relaxed text-muted">
                          {shot.name ? (
                            <strong className="font-semibold text-ink">{shot.name}. </strong>
                          ) : null}
                          {shot.caption}
                        </figcaption>
                      ) : null}
                    </figure>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null ? (
        <dialog
          ref={dialogRef}
          onCancel={closeLightbox}
          aria-label="Image viewer"
          className="fixed inset-0 z-50 m-0 h-dvh max-h-none w-full max-w-none flex-col bg-ink/90 open:flex p-4 sm:p-6 md:p-8"
          onClick={closeLightbox}
        >
          <div
            className="mx-auto flex w-full max-w-[86rem] items-center justify-between gap-4 pb-4 text-surface"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-[0.875rem] font-medium text-surface/85 tabular-nums">
              {lightboxIndex + 1} / {allShots.length}
              {allShots[lightboxIndex].name ? ` — ${allShots[lightboxIndex].name}` : ""}
            </p>
            <div className="flex items-center gap-2">
              {allShots.length > 1 ? (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setLightboxIndex((curr) =>
                        curr === null ? 0 : (curr - 1 + allShots.length) % allShots.length,
                      )
                    }
                    className="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg border border-surface/20 bg-surface/10 text-surface transition-colors duration-(--dur-fast) hover:bg-accent"
                  >
                    <ArrowLeftIcon className="size-4.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setLightboxIndex((curr) =>
                        curr === null ? 0 : (curr + 1) % allShots.length,
                      )
                    }
                    className="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg border border-surface/20 bg-surface/10 text-surface transition-colors duration-(--dur-fast) hover:bg-accent"
                  >
                    <ArrowRightIcon className="size-4.5" />
                  </button>
                </>
              ) : null}
              <button
                ref={closeButtonRef}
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
              src={allShots[lightboxIndex].img}
              alt={allShots[lightboxIndex].alt}
              sizes="95vw"
              className="max-h-full w-auto rounded-card object-contain shadow-2xl"
            />
          </div>

          {allShots[lightboxIndex].caption ? (
            <p
              className="mx-auto mt-4 max-w-[66ch] text-center text-[0.9375rem] text-surface/85"
              onClick={(e) => e.stopPropagation()}
            >
              {allShots[lightboxIndex].caption}
            </p>
          ) : null}
        </dialog>
      ) : null}
    </>
  );
}
