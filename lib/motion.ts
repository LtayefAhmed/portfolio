export const duration = {
  hover: 0.12,
  state: 0.24,
  reveal: 0.48,
  signature: 0.9,
} as const;

export const ease = {
  out: [0.16, 1, 0.3, 1] as [number, number, number, number],
  scrub: [0.65, 0, 0.35, 1] as [number, number, number, number],
};

export const spring = { type: "spring", stiffness: 400, damping: 18 } as const;
