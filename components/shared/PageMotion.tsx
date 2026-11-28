"use client";

import { useEffect, useRef } from "react";
import { startEffects } from "@/components/motion/effects";

/** Attaches the shared motion to the page's server-rendered sections. */
export function PageMotion() {
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => startEffects(anchor.current!.closest("main")!), []);

  return <span ref={anchor} hidden />;
}
