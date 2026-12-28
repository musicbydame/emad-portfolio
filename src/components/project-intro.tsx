"use client";

import { useEffect, useRef, useState } from "react";

export function ProjectIntro({
  slug,
  title,
  poster,
  src = `/media/${slug}/intro.mp4`,
}: {
  slug: string;
  title: string;
  poster: string;
  src?: string;
}) {
  const player = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = player.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pause = () => video.pause();
    if (!motion.matches) {
      // Autoplay can be blocked even when muted. Native controls stay available.
      video.play().catch(() => {});
    }
    motion.addEventListener("change", pause);
    return () => {
      motion.removeEventListener("change", pause);
      pause();
    };
  }, [slug]);

  if (failed) {
    return (
      <p role="status" className="grid aspect-video place-items-center bg-bezel p-4 text-center text-surface">
        The {title} intro couldn’t load. You can still browse the screenshots.
      </p>
    );
  }

  return (
    <video
      ref={player}
      aria-label={`${title} introduction`}
      src={src}
      poster={poster}
      controls
      muted
      playsInline
      preload="none"
      onError={() => setFailed(true)}
      className="block aspect-video w-full bg-bezel focus-visible:outline-offset-[-3px]"
    />
  );
}
