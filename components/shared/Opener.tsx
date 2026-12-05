"use client";

import { useEffect, useState, type CSSProperties } from "react";

type Props = {
  title?: string;
  /** The short form used when arriving on an inner page. */
  quick?: boolean;
};

/** The opening: the letters of the name slide into place, then the whole logo lifts away to show the page.
    It is rendered on the server and played by CSS, so it is there from the first paint and leaves even without script. */
export function Opener({ title: name = "Dr. Bobby Thomas", quick }: Props) {
  const [done, setDone] = useState(false);
  const [away, setAway] = useState(false);

  /* Next keeps a left page hidden and runs this cleanup; the quick one React makes while developing is ignored */
  useEffect(() => {
    const shown = performance.now();
    return () => {
      if (performance.now() - shown > 500) setAway(true);
    };
  }, []);

  useEffect(() => {
    /* covers the case where the animation ended before this script arrived */
    const timer = setTimeout(() => setDone(true), quick ? 1300 : 3600);
    return () => clearTimeout(timer);
  }, [quick]);

  /* the marker tells the page not to wait for an opening again when the visitor comes back to it.
     It must not appear when the title card merely ends: that would cut the delays short and skip the reveal. */
  if (away) return <span className="opened" hidden />;
  if (done) return null;

  return (
    <div className={quick ? "opener quick" : "opener"} aria-hidden="true" onAnimationEnd={(e) => e.animationName === "op-lift" && setDone(true)}>
      <div className="op-logo">
        <p className="op-name">
          {name.split(" ").map((word, w, words) => {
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
