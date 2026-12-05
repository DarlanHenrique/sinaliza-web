import { useEffect, useRef } from 'react';
import { useAccessibility } from '../context/accessibility-context';

interface AdaptiveParallaxOptions {
  /** Fator de deslocamento em pixels (ex.: -24 a 24). Valores discretos evitam desconforto vestibular. */
  maxOffsetPx?: number;
  /** Direção do deslocamento em relação ao scroll */
  direction?: 'up' | 'down';
}

export function useAdaptiveParallax<T extends HTMLElement>({
  maxOffsetPx = 22,
  direction = 'up',
}: AdaptiveParallaxOptions = {}) {
  const elementRef = useRef<T | null>(null);
  const { reducedMotion } = useAccessibility();

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    if (reducedMotion || window.innerWidth < 768) {
      el.style.transform = '';
      el.style.willChange = 'auto';
      return;
    }

    let rafId = 0;
    const sign = direction === 'up' ? -1 : 1;

    const updatePosition = () => {
      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const centerOffset = (rect.top + rect.height / 2 - viewportHeight / 2) / viewportHeight;
      const clampedProgress = Math.max(-1, Math.min(1, centerOffset));
      const translateY = Math.round(clampedProgress * maxOffsetPx * sign * 10) / 10;

      el.style.transform = `translate3d(0, ${translateY}px, 0)`;
    };

    const onScrollOrResize = () => {
      if (window.innerWidth < 768) {
        el.style.transform = '';
        return;
      }
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updatePosition);
    };

    el.style.willChange = 'transform';
    updatePosition();

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      el.style.transform = '';
      el.style.willChange = 'auto';
    };
  }, [reducedMotion, maxOffsetPx, direction]);

  return elementRef;
}