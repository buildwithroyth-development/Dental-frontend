const route = "M32 142 Q190 -18 340 90";
/* the same tooth as the Treatments tab, on a 24 x 24 grid */
const tooth = "M7.5 3C4.9 3 3.5 5 3.5 7.6c0 2 .9 3.3 1.5 5 .7 2.2.7 8.4 2.8 8.4 1.9 0 1.6-5.6 4.2-5.6s2.3 5.6 4.2 5.6c2.1 0 2.1-6.2 2.8-8.4.6-1.7 1.5-3 1.5-5C20.5 5 19.1 3 16.5 3c-1.8 0-2.7 1-4.5 1s-2.7-1-4.5-1z";

/** One flight path that lands at the clinic, drawn as a tooth. Decorative: the text beside it says the same. */
export function VisitFlight() {
  return (
    <div className="vi-flight" data-reveal="fade" aria-hidden="true">
      <svg viewBox="0 0 400 190" focusable="false">
        <path className="vf-route" d={route} />
        <path className="vf-flown" d={route} pathLength={1} />
        <circle className="vf-from" cx="32" cy="142" r="4" />
        <path className="vf-tooth" d={tooth} transform="translate(296.8 75.6) scale(3.6)" />
        <path className="vf-glint" d="M50 4c3 31 15 43 46 46-31 3-43 15-46 46-3-31-15-43-46-46 31-3 43-15 46-46z" transform="translate(357 66) scale(.2)" />
        <text x="32" y="180" textAnchor="middle">Your city</text>
        <text x="340" y="180" textAnchor="middle">Bengaluru</text>
        <g className="vf-plane" style={{ offsetPath: `path("${route}")` }}>
          {/* drawn pointing along +x, the direction of travel */}
          <path transform="rotate(90) scale(1.3) translate(-12 -12)" d="M21 15.5v-2L13.5 9V4.200a1.5 1.5 0 0 0-3 0V9L3 13.5v2l7.5-2.200v4.400l-2 1.5V21l3.5-1 3.5 1v-1.800l-2-1.5v-4.400z" />
        </g>
      </svg>
    </div>
  );
}
