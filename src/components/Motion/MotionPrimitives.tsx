import type { CSSProperties, ElementType, ReactNode } from 'react';
import { useAdaptiveParallax } from '../../hooks/useAdaptiveParallax';
import { useScrollReveal } from '../../hooks/useScrollReveal';

interface RevealBlockProps {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delayMs?: number;
  id?: string;
}

export function RevealBlock({
  as: Component = 'div',
  children,
  className = '',
  delayMs = 0,
  id,
}: RevealBlockProps) {
  const { ref, isVisible, reducedMotion } = useScrollReveal<HTMLElement>();

  const style: CSSProperties = reducedMotion
    ? { opacity: 1, transform: 'none' }
    : {
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, var(--reveal-distance), 0)',
        transitionProperty: 'opacity, transform',
        transitionDuration: 'var(--duration-reveal)',
        transitionTimingFunction: 'var(--ease-out-expo)',
        transitionDelay: isVisible ? `${delayMs}ms` : '0ms',
      };

  return (
    <Component ref={ref} id={id} className={className} style={style}>
      {children}
    </Component>
  );
}

interface ParallaxLayerProps {
  children: ReactNode;
  className?: string;
  maxOffsetPx?: number;
  direction?: 'up' | 'down';
}

export function ParallaxLayer({
  children,
  className = '',
  maxOffsetPx = 20,
  direction = 'up',
}: ParallaxLayerProps) {
  const ref = useAdaptiveParallax<HTMLDivElement>({ maxOffsetPx, direction });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function AmbientSignalWaves() {
  const waveRef = useAdaptiveParallax<HTMLDivElement>({ maxOffsetPx: 28, direction: 'down' });

  return (
    <div
      ref={waveRef}
      aria-hidden="true"
      className="pointer-events-none absolute -top-12 right-0 -z-10 h-96 w-96 overflow-hidden opacity-60 select-none"
    >
      <svg
        viewBox="0 0 400 400"
        fill="none"
        className="h-full w-full text-[var(--color-primary)]"
      >
        <circle cx="320" cy="80" r="110" stroke="currentColor" strokeOpacity="0.10" strokeWidth="1.5" />
        <circle cx="320" cy="80" r="175" stroke="currentColor" strokeOpacity="0.07" strokeWidth="1.5" strokeDasharray="6 6" />
        <circle cx="320" cy="80" r="240" stroke="currentColor" strokeOpacity="0.05" strokeWidth="1.5" />
      </svg>
    </div>
  );
}