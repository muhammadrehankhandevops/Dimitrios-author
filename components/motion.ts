import type { CSSProperties } from "react";

export type RevealKind =
  | "up"
  | "down"
  | "left"
  | "right"
  | "fade"
  | "scale"
  | "blur"
  /** Hairline that grows from its left end. */
  | "line"
  /** Stacked heading: each `.display` line follows the previous one. */
  | "lines";

export type RevealAttrs = {
  "data-reveal"?: RevealKind;
  suppressHydrationWarning?: boolean;
  style?: CSSProperties;
};

/**
 * Attributes for an element that animates in the first time it scrolls into
 * view. The styles live in app/globals.css ("Motion"); the observer that sets
 * `data-revealed` is the inline script in app/layout.tsx. `delay` (ms)
 * staggers siblings; `false` disables the effect.
 */
export function reveal(kind: RevealKind | false = "up", delay = 0): RevealAttrs {
  if (kind === false) return {};
  return {
    "data-reveal": kind,
    // The observer adds data-revealed before React hydrates; that is expected.
    suppressHydrationWarning: true,
    style: { "--reveal-delay": `${delay}ms` } as CSSProperties,
  };
}
