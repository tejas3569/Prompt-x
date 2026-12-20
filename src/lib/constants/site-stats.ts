import { AI_PLATFORMS, ENHANCEMENT_MODES } from "@/lib/constants/prompt-config";

/**
 * Single source of truth for public Skillwick AI catalog & configuration counts.
 * Verified against the unified catalog test suite (`tests/core.test.ts` -> 1,540 skills).
 */
export const TOTAL_SKILLS_COUNT = 1540;
export const TOTAL_SKILLS_LABEL = "1,540+";
export const ENHANCEMENT_MODE_COUNT = ENHANCEMENT_MODES.length;
export const PLATFORM_TARGET_COUNT = AI_PLATFORMS.length;
export const MODE_AND_TARGET_SUMMARY = `${ENHANCEMENT_MODE_COUNT} style modes · ${PLATFORM_TARGET_COUNT} targets`;
