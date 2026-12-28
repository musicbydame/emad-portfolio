"use client";

import { useState } from "react";
import { Work } from "@/components/work";
import { groups, projects } from "@/content/projects";

const filters = ["All", ...groups] as const;

export function WorkArchive({
  onPreview,
}: {
  onPreview?: (slug: string, trigger: HTMLElement) => void;
}) {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const visible = projects.filter((project) => active === "All" || project.group === active);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-line pb-3">
        <h2 id="gallery-heading" className={onPreview ? "text-3xl font-bold tracking-tight sm:text-4xl" : "sr-only"}>
          {onPreview ? "Selected work" : "Projects"}
        </h2>
        <div role="group" aria-label="Filter projects" className="flex w-full flex-wrap justify-between gap-x-2 sm:w-auto sm:gap-x-6">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={active === filter}
              onClick={() => setActive(filter)}
              className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center text-sm font-medium text-muted hover:text-ink aria-pressed:text-accent-ink aria-pressed:underline aria-pressed:decoration-2 aria-pressed:underline-offset-8 sm:text-[0.9375rem]"
            >
              {filter.replace(" and ", " & ")}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-6 grid gap-x-6 gap-y-10 md:grid-cols-2 md:gap-y-12">
        {visible.map((project, index) => (
          <Work
            key={project.slug}
            project={project}
            eager={index < 2}
            wide={visible.length % 2 === 1 && index === visible.length - 1}
            onPreview={onPreview}
          />
        ))}
      </div>
    </>
  );
}
