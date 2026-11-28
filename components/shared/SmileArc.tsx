/** The smile-shaped underline that draws itself as it scrolls into view. */
export function SmileArc({ className = "smile draw smile-under" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 60" aria-hidden="true" preserveAspectRatio="none">
      <path d="M4 8 C 90 62, 310 62, 396 8" />
    </svg>
  );
}
