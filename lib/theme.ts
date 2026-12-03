/**
 * Colour tokens for inline styles. The values live as CSS custom properties in
 * app/globals.css (the single source of truth); these are typed var()
 * references so components don't hard-code colour literals.
 *
 * Fields: paper, stone, ink, and one amber block (see .ux-profile.md).
 */
export const colors = {
  paper: "var(--paper)",
  stone: "var(--stone)",
  ink: "var(--ink)",
  inkRaised: "var(--ink-raised)",
  bodyText: "var(--body)",
  muted: "var(--muted)",
  accent: "var(--accent)",
  onInk: "var(--on-ink)",
  onInkMuted: "var(--on-ink-muted)",
  scrim: "var(--scrim)",
} as const;

/** Square corners and the hairline rule shared by every structural edge. */
export const shape = {
  radius: "var(--radius)",
  rule: "var(--rule)",
} as const;
