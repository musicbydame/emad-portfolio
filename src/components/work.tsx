import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";

/** One hung piece: the frame, then its wall label. */
export function Work({ project, sizes, eager = false, className }: {
  project: Project;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  return (
    <article className={className}>
      <Link href={`/work/${project.slug}`} className="group block">
        {/* The title right below names the link, so the picture stays silent here. */}
        <Image src={project.cover.img} alt="" sizes={sizes} loading={eager ? "eager" : "lazy"} className="frame" />
        <h3 className="work-size mt-6 decoration-4 underline-offset-[0.12em] group-hover:text-magenta group-hover:underline">{project.title}</h3>
      </Link>
      <p className="mt-3 max-w-[58ch] text-muted">{project.summary}</p>
    </article>
  );
}
