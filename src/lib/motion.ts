export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const MOTION_DURATIONS = {
  fast: 0.18,
  base: 0.35,
  slow: 0.6,
} as const;

export const MOTION_DISTANCE = 12;
export const MOTION_STAGGER = 0.06;

export const MOTION_VIEWPORT = {
  once: true,
  amount: 0.2,
} as const;

export const MOTION_TRANSITIONS = {
  reveal: {
    duration: MOTION_DURATIONS.base,
    ease: MOTION_EASE,
  },
  fastFade: {
    duration: 0.2,
    ease: MOTION_EASE,
  },
  modalEnter: {
    duration: MOTION_DURATIONS.fast,
    ease: MOTION_EASE,
  },
  modalExit: {
    duration: 0.12,
    ease: MOTION_EASE,
  },
  tabIndicator: {
    duration: 0.25,
    ease: MOTION_EASE,
  },
  stepLine: {
    duration: MOTION_DURATIONS.slow,
    ease: MOTION_EASE,
  },
} as const;
