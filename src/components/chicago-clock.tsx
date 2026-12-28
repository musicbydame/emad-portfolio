"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

function formatChicagoTime() {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: site.timezone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date());
}

export function ChicagoClock({ className }: { className?: string }) {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const update = () => setTime(formatChicagoTime());
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className={className}>
      Chicago
      {time ? (
        <time className="ml-2 tabular-nums text-ink/85" suppressHydrationWarning>
          {time}
        </time>
      ) : null}
    </span>
  );
}
