import { createContext, useContext } from 'react';

export const FONT_STEPS = [0.875, 1, 1.125, 1.25, 1.375] as const;
export type FontStep = (typeof FONT_STEPS)[number];

export interface AccessibilityContextValue {
  highContrast: boolean;
  reducedMotion: boolean;
  fontScale: FontStep;
  toggleHighContrast: () => void;
  toggleReducedMotion: () => void;
  increaseFont: () => void;
  decreaseFont: () => void;
  resetFont: () => void;
}

export const AccessibilityContext = createContext<AccessibilityContextValue | null>(null);

export function useAccessibility(): AccessibilityContextValue {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error('useAccessibility deve ser usado dentro de <AccessibilityProvider>.');
  }
  return ctx;
}