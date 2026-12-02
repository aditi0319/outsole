import { useRef, useState } from 'react';
import { ProductImage } from './ProductImage';
import { Lightbox } from './Lightbox';
import { pad } from '../../lib/format';
import styles from './Gallery.module.css';

/**
 * Desktop: a vertical stack of figures, each numbered like plates in a book.
 * Mobile: a horizontal scroll-snap strip with a counter.
 * Any image opens the zoomable lightbox.
 */
export function Gallery({ images, name }) {
  const [lightboxAt, setLightboxAt] = useState(null);
  const [current, setCurrent] = useState(0);
  const stripRef = useRef(null);

  function onScroll() {
    const el = stripRef.current;
    if (!el) return;
    setCurrent(Math.round(el.scrollLeft / el.clientWidth));
  }

  return (
    <section className={styles.gallery} aria-label={`${name} photographs`}>
      <ol role="list" className={styles.strip} ref={stripRef} onScroll={onScroll}>
        {images.map((img, i) => (
          <li key={img.id} className={styles.plate}>
            <figure className={styles.figure}>
              <button
                type="button"
                className={styles.zoomBtn}
                onClick={() => setLightboxAt(i)}
                aria-label={`Enlarge photograph ${i + 1} of ${images.length}: ${img.alt}`}
              >
                <ProductImage
                  image={img}
                  ratio={1.2}
                  priority={i === 0}
                  sizes="(min-width: 960px) 58vw, 100vw"
                />
                <span className={styles.zoomHint} aria-hidden="true">
                  + Zoom
                </span>
              </button>
              <figcaption className={styles.caption}>
                <span>Fig. {pad(i + 1)}</span>
                <span>{img.caption ?? img.alt}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ol>

      <p className={styles.counter} aria-hidden="true">
        {pad(current + 1)} / {pad(images.length)}
      </p>

      <Lightbox
        images={images}
        index={lightboxAt}
        onIndexChange={setLightboxAt}
        onClose={() => setLightboxAt(null)}
        name={name}
      />
    </section>
  );
}
