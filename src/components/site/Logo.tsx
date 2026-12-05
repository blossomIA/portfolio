/**
 * The ab monogram: a single-storey "a" and a "b" sharing one stem. The stem is
 * pink, a text cursor between the two letters: a designer who builds.
 * Bowls take the text colour, so the mark works in light and dark.
 */
export function AbMark({
  className,
  ink = "currentColor",
  stem = "var(--pink)",
  weight = 3.6,
  size,
}: {
  className?: string;
  ink?: string;
  stem?: string;
  /** Stroke width in a 40 × 32 box; thicker reads better at favicon size. */
  weight?: number;
  /** Width in px, for icons rendered outside the page's CSS. */
  size?: number;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 32"
      width={size}
      height={size ? (size * 32) / 40 : undefined}
      aria-hidden
      focusable="false"
      fill="none"
      strokeWidth={weight}
      strokeLinecap="round"
    >
      <circle cx="12" cy="20" r="8" stroke={ink} />
      <circle cx="28" cy="20" r="8" stroke={ink} />
      <path d="M20 3 V28" stroke={stem} />
    </svg>
  );
}

/** The mark with her name beside it. */
export function Logo() {
  return (
    <>
      <AbMark className="logo-mark" />
      <span>Amarachi Blossom</span>
    </>
  );
}
