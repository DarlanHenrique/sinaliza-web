import { useEffect, useRef, useState } from 'react';
import { useAccessibility } from '../context/accessibility-context';

interface ScrollRevealOptions {
  threshold?: number;
  rootMargin?: string;
}

export function useScrollReveal<T extends HTMLElement>({
  threshold = 0.12,
  rootMargin = '0px 0px -40px 0px',
}: ScrollRevealOptions = {}) {
  const ref = useRef<T | null>(null);
  const { reducedMotion } = useAccessibility();
  const [hasIntersected, setHasIntersected] = useState(false);

  const supportsObserver =
    typeof window !== 'undefined' && 'IntersectionObserver' in window;
  const isVisible = reducedMotion || !supportsObserver || hasIntersected;

  useEffect(() => {
    if (reducedMotion || !supportsObserver) return;

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHasIntersected(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion, supportsObserver, threshold, rootMargin]);

  return { ref, isVisible, reducedMotion };
}