"use client";

import { useEffect, useRef } from "react";
import { startEffects } from "@/components/motion/effects";
import { startPageCinema } from "@/components/motion/pageCinema";

/** Attaches the shared motion to the page's server-rendered sections. `title` is the word that travels behind them. */
export function PageMotion({ title }: { title: string }) {
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const page = anchor.current!.closest("main")!;
    const stopEffects = startEffects(page);
    const stopCinema = startPageCinema(page, title);
    return () => {
      stopCinema();
      stopEffects();
    };
  }, [title]);

  return <span ref={anchor} hidden />;
}
