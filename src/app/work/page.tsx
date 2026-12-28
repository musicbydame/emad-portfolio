import type { Metadata } from "next";
import { Header } from "@/components/chrome";
import { Work } from "@/components/work";
import { groups, projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "All work",
  description: "Audio plug-ins, Mac apps, music, and an IT certification trainer by Emad Ahang.",
};

export default function AllWork() {
  return (
    <>
      <Header />
      <main id="main" className="page">
        <h1 className="title-size mt-8 md:mt-12">All work</h1>
        {groups.map((group, g) => (
          <section key={group} aria-label={group} className="mt-16 md:mt-24">
            <h2 className="head-size">{group}</h2>
            <div className="mt-8 grid gap-x-10 gap-y-16 md:grid-cols-2 md:gap-y-24">
              {projects.filter((p) => p.group === group).map((p, i) => (
                <Work key={p.slug} project={p} eager={g === 0 && i < 2} sizes="(min-width: 48rem) 48vw, 95vw" />
              ))}
            </div>
          </section>
        ))}
      </main>
    </>
  );
}
