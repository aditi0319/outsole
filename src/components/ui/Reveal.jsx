import { useEffect, useRef, useState } from 'react';
import styles from './Reveal.module.css';

/**
 * Fades its children up once, the first time they scroll into view.
 * CSS-only motion (no animation library); reduced-motion users get a plain fade.
 */
export function Reveal({ children, as: Tag = 'div', threshold = 0.12 }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;
    if (!('IntersectionObserver' in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shown, threshold]);

  return (
    <Tag ref={ref} className={styles.reveal} data-shown={shown || undefined}>
      {children}
    </Tag>
  );
}
