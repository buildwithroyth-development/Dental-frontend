"use client";

import { useEffect, useRef } from "react";
import { startEffects } from "@/components/motion/effects";
import { startPageCinema } from "@/components/motion/pageCinema";
import { Opener } from "./Opener";

/** Attaches the shared motion to the page's server-rendered sections. `title` names the page on its arrival card. */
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

  return (
    <>
      <span ref={anchor} hidden />
      <Opener title={title} quick />
    </>
  );
}
