"use client";

import { startTransition, useState } from "react";
import { Work } from "@/components/work";
import { groups, projects } from "@/content/projects";

type Filter = "All" | (typeof groups)[number];

const filters: Filter[] = ["All", ...groups];

export function WorkArchive() {
  const [active, setActive] = useState<Filter>("All");

  const visible =
    active === "All" ? projects : projects.filter((project) => project.group === active);

  const countFor = (filter: Filter) =>
    filter === "All"
      ? projects.length
      : projects.filter((project) => project.group === filter).length;

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2"
      >
        {filters.map((filter) => {
          const isSelected = active === filter;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => startTransition(() => setActive(filter))}
              className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-4 text-[0.9375rem] font-medium transition-colors duration-(--dur-fast) ${
                isSelected
                  ? "bg-ink text-surface"
                  : "border border-line bg-surface text-muted hover:border-accent hover:text-ink"
              }`}
            >
              <span>{filter}</span>
              <span
                className={`tabular-nums text-[0.8125rem] ${
                  isSelected ? "text-surface/75" : "text-muted/75"
                }`}
              >
                {countFor(filter)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2 md:gap-y-16">
        {visible.map((project, index) => (
          <Work
            key={project.slug}
            project={project}
            eager={index < 2}
            sizes="(min-width: 48rem) 46vw, 96vw"
          />
        ))}
      </div>
    </div>
  );
}
