/* The blends shared by every background object. It must stay rendered (not display: none) to be referenced. */
export function PremiumDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
      <defs>
        <linearGradient id="p-blend" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: "var(--blend-1)" }} />
          <stop offset=".5" style={{ stopColor: "var(--blend-2)" }} />
          <stop offset="1" style={{ stopColor: "var(--blend-3)" }} />
        </linearGradient>
        <linearGradient id="p-pearl" x1="0" y1="0" x2="100" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: "var(--pearl)" }} />
          <stop offset="1" style={{ stopColor: "var(--blend-1)" }} />
        </linearGradient>
        <linearGradient id="p-glass" x1="20" y1="10" x2="80" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: "var(--blend-1)", stopOpacity: 0.75 }} />
          <stop offset=".55" style={{ stopColor: "var(--blend-2)", stopOpacity: 0.35 }} />
          <stop offset="1" style={{ stopColor: "var(--blend-3)", stopOpacity: 0.12 }} />
        </linearGradient>
        <linearGradient id="p-gold" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#F0DCA8" />
          <stop offset="1" stopColor="#B08C47" />
        </linearGradient>
      </defs>
    </svg>
  );
}
