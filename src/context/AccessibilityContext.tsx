import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  AccessibilityContext,
  FONT_STEPS,
  type FontStep,
} from './accessibility-context';

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [highContrast, setHighContrast] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('sinaliza-contrast') === 'high';
  });

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = localStorage.getItem('sinaliza-motion');
    if (saved === 'reduced') return true;
    if (saved === 'full') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [fontScale, setFontScale] = useState<FontStep>(() => {
    if (typeof window === 'undefined') return 1;
    const saved = Number(localStorage.getItem('sinaliza-font-scale'));
    return FONT_STEPS.includes(saved as FontStep) ? (saved as FontStep) : 1;
  });

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.contrast = highContrast ? 'high' : 'default';
    localStorage.setItem('sinaliza-contrast', highContrast ? 'high' : 'default');
  }, [highContrast]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.motion = reducedMotion ? 'reduced' : 'full';
    localStorage.setItem('sinaliza-motion', reducedMotion ? 'reduced' : 'full');
  }, [reducedMotion]);

  useEffect(() => {
    document.documentElement.style.setProperty('--font-scale', String(fontScale));
    localStorage.setItem('sinaliza-font-scale', String(fontScale));
  }, [fontScale]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const toggleHighContrast = useCallback(() => setHighContrast((prev) => !prev), []);
  const toggleReducedMotion = useCallback(() => setReducedMotion((prev) => !prev), []);

  const increaseFont = useCallback(() => {
    setFontScale((prev) => {
      const idx = FONT_STEPS.indexOf(prev);
      return FONT_STEPS[Math.min(idx + 1, FONT_STEPS.length - 1)];
    });
  }, []);

  const decreaseFont = useCallback(() => {
    setFontScale((prev) => {
      const idx = FONT_STEPS.indexOf(prev);
      return FONT_STEPS[Math.max(idx - 1, 0)];
    });
  }, []);

  const resetFont = useCallback(() => setFontScale(1), []);

  const value = useMemo(
    () => ({
      highContrast,
      reducedMotion,
      fontScale,
      toggleHighContrast,
      toggleReducedMotion,
      increaseFont,
      decreaseFont,
      resetFont,
    }),
    [
      highContrast,
      reducedMotion,
      fontScale,
      toggleHighContrast,
      toggleReducedMotion,
      increaseFont,
      decreaseFont,
      resetFont,
    ],
  );

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
}