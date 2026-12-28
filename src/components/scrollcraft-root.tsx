"use client";

import { useEffect, useRef } from "react";

type ScrollCraftInstance = {
  layout: () => void;
  read: () => void;
  destroy: () => void;
};

declare global {
  interface Window {
    ScrollCraft?: {
      mount: (root?: Element | string | null, opts?: { lerp?: number }) => ScrollCraftInstance;
      reduce: boolean;
      instances: ScrollCraftInstance[];
    };
  }
}

export function ScrollCraftRoot({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let instance: ScrollCraftInstance | null = null;
    let cancelled = false;

    async function boot() {
      // Load the unmodified scroll-craft engine once on the client.
      await import("@/lib/scrollcraft.js");
      if (cancelled || !rootRef.current || !window.ScrollCraft) return;
      instance = window.ScrollCraft.mount(rootRef.current);
      // Recalculate layout once images settle.
      const timer = window.setTimeout(() => instance?.layout(), 180);
      return () => window.clearTimeout(timer);
    }

    let clearTimer: (() => void) | undefined;
    boot().then((cleanup) => {
      clearTimer = cleanup;
    });

    return () => {
      cancelled = true;
      clearTimer?.();
      instance?.destroy();
    };
  }, []);

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  );
}
