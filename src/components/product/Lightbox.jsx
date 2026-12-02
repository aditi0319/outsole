import { useEffect, useRef, useState } from 'react';
import { Modal } from '../ui/Modal';
import { imageUrl } from '../../lib/images';
import { pad } from '../../lib/format';
import { cx } from '../../lib/cx';
import styles from './Lightbox.module.css';

const ZOOM = 2.4;

/**
 * Full-screen viewer. Click (or Z) toggles zoom; while zoomed, the pointer
 * pans by moving the transform origin. Arrow keys step through photographs.
 */
export function Lightbox({ images, index, onIndexChange, onClose, name }) {
  const open = index !== null;
  const [zoomed, setZoomed] = useState(false);
  const stageRef = useRef(null);
  const img = open ? images[index] : null;

  // Reset zoom when the photograph changes or the viewer closes.
  useEffect(() => setZoomed(false), [index]);

  const step = (d) => onIndexChange((index + d + images.length) % images.length);

  function onKeyDown(e) {
    if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key.toLowerCase() === 'z' || e.key === '+' || e.key === '-') setZoomed((z) => !z);
  }

  function setOrigin(e) {
    const el = stageRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--ox', `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty('--oy', `${((e.clientY - r.top) / r.height) * 100}%`);
  }

  const pan = (e) => zoomed && setOrigin(e);

  // Set the origin first, so it zooms into the point you clicked.
  function toggleAt(e) {
    setOrigin(e);
    setZoomed((z) => !z);
  }

  return (
    <Modal open={open} onClose={onClose} title={`${name} — photographs`} variant="full" headerless>
      {img && (
        <div className={styles.viewer} onKeyDown={onKeyDown}>
          <header className={styles.bar}>
            <p className={styles.count} aria-live="polite">
              {pad(index + 1)} / {pad(images.length)}
              <span className={styles.alt}>{img.alt}</span>
            </p>
            <button type="button" className={styles.btn} onClick={() => setZoomed((z) => !z)} aria-pressed={zoomed}>
              {zoomed ? 'Zoom out' : 'Zoom in'}
            </button>
            <button type="button" className={styles.btn} onClick={onClose} data-autofocus>
              Close
            </button>
          </header>

          <div
            ref={stageRef}
            className={cx(styles.stage, zoomed && styles.zoomed)}
            onClick={toggleAt}
            onPointerMove={pan}
            style={{ '--zoom': ZOOM }}
          >
            <img
              key={img.id}
              src={imageUrl(img.id, { w: 2000, q: 80 })}
              alt={img.alt}
              className={styles.img}
              draggable="false"
            />
          </div>

          {images.length > 1 && (
            <nav className={styles.nav} aria-label="Photographs">
              <button type="button" className={styles.btn} onClick={() => step(-1)}>
                ← Prev
              </button>
              <ol role="list" className={styles.thumbs}>
                {images.map((im, i) => (
                  <li key={im.id}>
                    <button
                      type="button"
                      className={cx(styles.thumb, i === index && styles.thumbOn)}
                      onClick={() => onIndexChange(i)}
                      aria-label={`Photograph ${i + 1}`}
                      aria-current={i === index || undefined}
                    >
                      <img src={imageUrl(im.id, { w: 120, h: 120 })} alt="" />
                    </button>
                  </li>
                ))}
              </ol>
              <button type="button" className={styles.btn} onClick={() => step(1)}>
                Next →
              </button>
            </nav>
          )}
        </div>
      )}
    </Modal>
  );
}
