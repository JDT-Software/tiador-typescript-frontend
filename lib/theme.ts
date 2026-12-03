/**
 * Color tokens for inline styles. The values live as CSS custom properties in
 * app/globals.css (the single source of truth); these are just typed var()
 * references so components don't hard-code color literals.
 *
 * Palette is taken from the logo: near-black ink + the rig's amber. Amber is a
 * fill color only (buttons, stat underline, focus ring). It is too light to
 * carry text, so text and icons stay on the ink scale.
 */
export const colors = {
  page: "var(--page)",
  surface: "var(--surface)",
  ink: "var(--ink)",
  bodyText: "var(--body)",
  muted: "var(--muted)",
  hairline: "var(--hairline)",
  accent: "var(--accent)",
  accentSoft: "var(--accent-soft)",
  inkDeep: "var(--ink-deep)",
  onInk: "var(--on-ink)",
  onInkMuted: "var(--on-ink-muted)",
  onInkHairline: "var(--on-ink-hairline)",
  scrim: "var(--scrim)",
} as const;

/** Container/control outline and corner radius shared by every bordered element. */
export const shape = {
  radius: "var(--radius)",
  stroke: "var(--stroke)",
} as const;
