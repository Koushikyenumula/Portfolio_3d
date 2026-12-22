import { useEffect, useRef, useState } from 'react';
import { useWebglCapability } from './useWebglCapability';
import { usePortfolioStore } from '../store/usePortfolioStore';

export function useRevealOnScroll() {
  const ref = useRef(null);
  const liteMode = usePortfolioStore((state) => state.liteMode);
  const { prefersReducedMotion } = useWebglCapability();
  const [isVisible, setIsVisible] = useState(
    () => liteMode || prefersReducedMotion || typeof IntersectionObserver === 'undefined',
  );

  useEffect(() => {
    if (liteMode || prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return undefined;
    }

    const node = ref.current;
    if (!node) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -24px 0px',
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [liteMode, prefersReducedMotion]);

  return { ref, isVisible };
}
