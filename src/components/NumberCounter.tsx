import { useEffect, useRef, useState } from 'react';

interface NumberCounterProps {
  value: number;
  decimals?: number;
  suffix?: string;
  duration?: number;
}

export function NumberCounter({
  value,
  decimals = 0,
  suffix = '',
  duration = 1800,
}: NumberCounterProps) {
  const [displayValue, setDisplayValue] = useState<string>(value.toFixed(decimals));
  const elementRef = useRef<HTMLSpanElement | null>(null);
  const hasAnimatedRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayValue(value.toFixed(decimals));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry.isIntersecting || hasAnimatedRef.current) return;

        hasAnimatedRef.current = true;
        observer.disconnect();

        const startTime = performance.now();

        const step = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = value * eased;
          setDisplayValue(current.toFixed(decimals));

          if (progress < 1) {
            rafRef.current = requestAnimationFrame(step);
          } else {
            setDisplayValue(value.toFixed(decimals));
          }
        };

        rafRef.current = requestAnimationFrame(step);
      },
      { threshold: 0.1 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [value, decimals, duration]);

  return (
    <span ref={elementRef} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}
