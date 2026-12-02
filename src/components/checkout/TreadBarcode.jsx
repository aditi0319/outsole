import styles from './TreadBarcode.module.css';

/**
 * A decorative "barcode" built from the order number: each character becomes
 * a run of tread bars of varying weight. Deterministic, not scannable.
 */
export function TreadBarcode({ value }) {
  const bars = [];
  [...value].forEach((ch, i) => {
    const code = ch.charCodeAt(0);
    bars.push({ w: 1 + (code % 3), gap: 1 + ((code >> 2) % 3), key: `${i}a` });
    bars.push({ w: 1 + ((code >> 1) % 2), gap: 2, key: `${i}b` });
  });

  return (
    <div className={styles.wrap} aria-hidden="true">
      <div className={styles.bars}>
        {bars.map((b) => (
          <span key={b.key} style={{ width: `${b.w}px`, marginRight: `${b.gap}px` }} />
        ))}
      </div>
      <p className={styles.text}>{value}</p>
    </div>
  );
}
