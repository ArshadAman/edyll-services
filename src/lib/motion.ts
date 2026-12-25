export const motionTokens = {
  duration: {
    instant: 0.1,
    fast: 0.16,
    normal: 0.25,
    moderate: 0.35,
    slow: 0.5,
  },
  distance: {
    small: 4,
    medium: 12,
    large: 20,
  },
  scale: {
    pressed: 0.97,
    subtle: 0.985,
    normal: 1,
  },
  easing: {
    standard: [0.2, 0, 0, 1] as const,
    enter: [0, 0, 0.2, 1] as const,
    exit: [0.4, 0, 1, 1] as const,
  },
  spring: {
    responsive: { type: "spring" as const, stiffness: 420, damping: 32, mass: 0.8 },
    soft: { type: "spring" as const, stiffness: 280, damping: 28, mass: 0.9 },
    smooth: { type: "spring" as const, stiffness: 220, damping: 26, mass: 1 },
  },
  viewportOnce: {
    once: true,
    amount: 0.18,
  },
} as const;
