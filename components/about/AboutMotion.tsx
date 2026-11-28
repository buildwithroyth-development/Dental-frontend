"use client";

import { useEffect, useRef } from "react";
import { startEffects } from "@/components/motion/effects";
import { startAbout } from "./motion";

/** Attaches the page's motion to the server-rendered sections. */
export function AboutMotion() {
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const page = anchor.current!.closest("main")!;
    const stopEffects = startEffects(page);
    const stopAbout = startAbout(page);
    return () => {
      stopAbout();
      stopEffects();
    };
  }, []);

  return <span ref={anchor} hidden />;
}
