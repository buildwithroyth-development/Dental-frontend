"use client";

import { useEffect } from "react";
import { startEffects } from "./motion/effects";
import { startStory } from "./motion/story";

/** Attaches the homepage's motion to the server-rendered sections. Renders nothing. */
export function HomeMotion() {
  useEffect(() => {
    const stopEffects = startEffects();
    const stopStory = startStory();
    return () => {
      stopStory();
      stopEffects();
    };
  }, []);

  return null;
}
