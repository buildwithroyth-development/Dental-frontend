"use client";

import { useEffect, useRef } from "react";
import { startEffects } from "@/components/motion/effects";
import { startStory } from "./motion/story";

/** Attaches the homepage's motion to the server-rendered sections. */
export function HomeMotion() {
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const page = anchor.current!.closest("main")!;
    const stopEffects = startEffects(page);
    const stopStory = startStory();
    return () => {
      stopStory();
      stopEffects();
    };
  }, []);

  return <span ref={anchor} hidden />;
}
