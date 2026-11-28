// Small inline glyphs used across the homepage. Decorative: aria-hidden.

export function AppleGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={Math.round(size * 1.18)} viewBox="0 0 17 20" aria-hidden focusable="false">
      <path
        fill="currentColor"
        d="M14.1 10.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4.1zM11.6 3c.7-.9 1.2-2 1-3.2-1 .1-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5z"
      />
    </svg>
  );
}

export function Arrow({ className, width = 18 }: { className?: string; width?: number }) {
  return (
    <svg className={className} width={width} height={Math.round(width * 0.7)} viewBox="0 0 20 14" aria-hidden focusable="false">
      <path
        d="M1 7h17M12 1l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Open Sky tick (plan lists): a plain stroke in the current colour. */
export function Check() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden focusable="false">
      <path
        d="M5 12.5l4.5 4.5L19 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Two-paths doors: an Apple Watch-like case on its band (generic, no logo). */
export function WatchGlyph({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden focusable="false">
      <path d="M8.5 5.5l.8-3h5.4l.8 3M8.5 18.5l.8 3h5.4l.8-3" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <rect x="6" y="5.5" width="12" height="13" rx="3.4" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M12 9.2v3l2 1.3" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Two-paths doors: a lab report, a page of result lines (no drop: brand rule). */
export function ReportGlyph({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden focusable="false">
      <path d="M6.5 3h8l4 4v14h-12z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M14.5 3v4h4M9.5 11.5h6M9.5 14.5h6M9.5 17.5h3.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}
