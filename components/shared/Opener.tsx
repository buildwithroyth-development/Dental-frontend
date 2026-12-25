"use client";

import { useEffect, useState, type CSSProperties } from "react";

const words = "Dr. Bobby Thomas".split(" ");

/** The opening on a first visit: the letters of the name slide into place, then the whole logo lifts away to show the page.
    It is rendered on the server and played by CSS, so it is there from the first paint and leaves even without script.
    The script in the root layout adds `seen` to <html> on later visits, which hides it. */
export function Opener() {
  const [done, setDone] = useState(false);

  /* Next keeps a left page hidden and runs this cleanup; the quick one React makes while developing is ignored.
     The class must not be added when the title card merely ends: that would cut the delays short and skip the reveal. */
  useEffect(() => {
    const shown = performance.now();
    return () => {
      if (performance.now() - shown > 500) document.documentElement.classList.add("seen");
    };
  }, []);

  useEffect(() => {
    /* covers the case where the animation ended before this script arrived */
    const timer = setTimeout(() => setDone(true), 3600);
    return () => clearTimeout(timer);
  }, []);

  if (done) return null;

  return (
    <div className="opener" aria-hidden="true" onAnimationEnd={(e) => e.animationName === "op-lift" && setDone(true)}>
      <div className="op-logo">
        <p className="op-name">
          {words.map((word, w) => {
            const before = words.slice(0, w).join("").length;
            return (
              <span key={w}>
                {Array.from(word).map((c, i) => <i key={i} style={{ "--n": before + i } as CSSProperties}>{c}</i>)}
              </span>
            );
          })}
        </p>
        <p className="op-sub"><span>Dental &amp; Implant Centre</span></p>
      </div>
    </div>
  );
}
