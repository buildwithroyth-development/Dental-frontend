"use client";

import { useEffect, useRef } from "react";
import { startEffects } from "@/components/motion/effects";
import { startAbout } from "./motion";
import { startPageCinema } from "@/components/motion/pageCinema";
import { Opener } from "@/components/shared/Opener";

/** Attaches the page's motion to the server-rendered sections. */
export function AboutMotion() {
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const page = anchor.current!.closest("main")!;
    const stopEffects = startEffects(page);
    const stopAbout = startAbout(page);
    /* this page has its own scroll scenes, so only the arrivals are added */
    const stopCinema = startPageCinema(page);
    return () => {
      stopCinema();
      stopAbout();
      stopEffects();
    };
  }, []);

  return (
    <>
      <span ref={anchor} hidden />
      <Opener title="About Us" quick />
    </>
  );
}
