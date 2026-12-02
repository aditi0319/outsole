import { useEffect, useRef, useState } from 'react';
import { imageSrcSet, imageUrl } from '../../lib/images';
import { cx } from '../../lib/cx';
import styles from './ProductImage.module.css';

/**
 * Responsive, lazy product photo inside a fixed-ratio frame.
 * `ratio` is height / width (1.25 = 4:5 portrait). Fades in once decoded.
 * `priority` for above-the-fold images: eager + high fetch priority.
 */
export function ProductImage({ image, ratio = 1.25, sizes = '100vw', priority = false, className, imgClassName }) {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef(null);

  // Cached images can finish before React attaches onLoad.
  useEffect(() => {
    if (ref.current?.complete) setLoaded(true);
  }, []);

  return (
    <div className={cx(styles.frame, className)} style={{ '--ratio': ratio }}>
      <img
        ref={ref}
        src={imageUrl(image.id, { w: 960, h: Math.round(960 * ratio) })}
        srcSet={imageSrcSet(image.id, { ratio })}
        sizes={sizes}
        alt={image.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={cx(styles.img, loaded && styles.loaded, imgClassName)}
      />
    </div>
  );
}
