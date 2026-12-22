// Motion settings for site-wide effects.
export const motion = {
  /** Smooth scroll weight (0..1, lower = smoother). */
  lerp: 0.09,
  /** Header height + gap used when scrolling to #anchors. */
  anchorOffset: 96,
  /** Count-up length for numbers. ms */
  countMs: 1400,
};

export const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
