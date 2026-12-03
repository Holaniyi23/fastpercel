import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { useReveal } from '@/hooks/useReveal';

interface AnimatedCounterProps {
  value: string;
  durationMs?: number;
  style?: CSSProperties;
}

/**
 * Counts up to a numeric value when scrolled into view. Non-numeric values
 * (e.g. placeholders like "[STAT_...]") are rendered unchanged.
 */
export function AnimatedCounter({ value, durationMs = 1200, style }: AnimatedCounterProps) {
  const { ref, visible } = useReveal<HTMLSpanElement>(0.4);
  const [display, setDisplay] = useState(value);
  const started = useRef(false);

  useEffect(() => {
    if (!visible || started.current) return;
    const match = value.replace(/,/g, '').match(/^(\d+)(\D*)$/);
    if (!match) return;
    started.current = true;

    const target = Number(match[1]);
    const suffix = match[2] ?? '';
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      setDisplay(`${current.toLocaleString('en-US')}${suffix}`);
      if (progress < 1) raf = requestAnimationFrame(tick);
      else setDisplay(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, value, durationMs]);

  return (
    <span ref={ref} style={style}>
      {display}
    </span>
  );
}