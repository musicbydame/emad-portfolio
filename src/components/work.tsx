import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowUpRightIcon } from "@/components/icons";
import type { Project } from "@/content/projects";

export function Work({
  project,
  sizes,
  eager = false,
  className,
}: {
  project: Project;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  const imgPosition = project.slug === "music-by-dame" ? "object-center" : "object-top";

  return (
    <article className={className}>
      <Link
        href={`/work/${project.slug}`}
        transitionTypes={["nav-forward"]}
        className="work-card group block rounded-panel focus-visible:outline-offset-4"
      >
        <div className="media-plate p-2">
          <ViewTransition name={`cover-${project.slug}`} share="morph" default="none">
            <div className="media-plate-inner relative aspect-[16/10] w-full bg-bezel">
              <Image
                src={project.cover.img}
                alt={project.cover.alt}
                fill
                sizes={sizes}
                loading={eager ? "eager" : "lazy"}
                fetchPriority={eager ? "high" : undefined}
                className={`work-media-img object-cover ${imgPosition}`}
              />
            </div>
          </ViewTransition>
        </div>

        <div className="mt-4 flex items-start justify-between gap-4 px-1">
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <h3 className="font-display text-[1.25rem] leading-tight font-bold tracking-[-0.02em] text-ink transition-colors duration-(--dur-fast) group-hover:text-accent-ink">
                {project.title}
              </h3>
              <span className="text-[0.875rem] text-muted">{project.role}</span>
            </div>
            <p className="mt-1.5 max-w-[54ch] text-[0.9375rem] leading-relaxed text-muted">
              {project.summary}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2 pt-0.5 text-[0.8125rem] font-medium text-muted">
            <span className="tabular-nums">{project.year}</span>
            <ArrowUpRightIcon className="size-4 text-muted/70 transition-transform duration-(--dur-fast) ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-ink" />
          </div>
        </div>
      </Link>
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
            <span className="tabular-nums">{project.year}</span>
            <ArrowUpRightIcon className="size-4 text-muted/65 transition-transform duration-(--dur-fast) ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-ink" />
          </span>
        </Link>
      ))}
    </div>
  );
}
