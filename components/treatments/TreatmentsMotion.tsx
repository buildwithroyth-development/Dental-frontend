"use client";

import { useEffect, useRef } from "react";
import { startEffects } from "@/components/motion/effects";
import { startIndex } from "./motion";

/** Attaches the page's motion to the server-rendered sections. */
export function TreatmentsMotion() {
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const page = anchor.current!.closest("main")!;
    const stopEffects = startEffects(page);
    const stopIndex = startIndex(page);
    return () => {
      stopIndex();
      stopEffects();
    };
  }, []);

  return <span ref={anchor} hidden />;
}
