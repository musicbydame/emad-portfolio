import type { Metadata } from "next";
import { ViewTransition } from "react";
import { Header } from "@/components/chrome";
import { WorkArchive } from "@/components/work-archive";

export const metadata: Metadata = {
  title: "All work",
  description:
    "Explore Emad Ahang’s audio plug-ins, music, and Mac apps, including Simmer for monitoring AI agents and Kenning for IT certification practice.",
};

export default function AllWork() {
  return (
    <>
      <Header />
      <ViewTransition
        enter={{
          "nav-forward": "nav-forward",
          "nav-back": "nav-back",
          default: "none",
        }}
        exit={{
          "nav-forward": "nav-forward",
          "nav-back": "nav-back",
          default: "none",
        }}
        default="none"
      >
        <main id="main" className="shell pt-10 pb-8 md:pt-16">
          <div className="rise max-w-[52rem]" style={{ "--i": 0 } as React.CSSProperties}>
            <h1 className="text-[clamp(2.35rem,5.4vw,4.25rem)] leading-[1.0] font-extrabold tracking-[-0.035em] text-ink">
              All work
            </h1>
          </div>

          <section aria-label="Projects" className="rise mt-10 md:mt-12" style={{ "--i": 1 } as React.CSSProperties}>
            <WorkArchive />
          </section>
        </main>
      </ViewTransition>
    </>
  );
}
