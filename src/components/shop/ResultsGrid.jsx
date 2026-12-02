import { Fragment } from 'react';
import { ProductTile } from '../product/ProductTile';
import { cx } from '../../lib/cx';
import styles from './ResultsGrid.module.css';

const FEATURE_EVERY = 9; // tiles 1, 10, 19… run 2×2
const NOTE_AFTER = 5; // an editorial cell after the fifth tile
const MIN_FOR_LAYOUT = 6; // small result sets stay uniform

const DEFAULT_NOTE = {
  label: 'Note',
  text: 'Every pair is numbered. When it sells through, the number retires with it.',
};

/** Uneven catalogue grid: occasional 2×2 tiles and one text cell. */
export function ResultsGrid({ products, category }) {
  const varied = products.length >= MIN_FOR_LAYOUT;
  const note = category ? { label: category.name, text: category.blurb } : DEFAULT_NOTE;

  return (
    <ul role="list" className={styles.grid}>
      {products.map((p, i) => (
        <Fragment key={p.slug}>
          {varied && i === NOTE_AFTER && (
            <li className={cx(styles.cell, styles.note)} aria-hidden="true">
              <p className={styles.noteLabel}>— {note.label}</p>
              <p className={styles.noteText}>{note.text}</p>
            </li>
          )}
          <li className={cx(styles.cell, varied && i % FEATURE_EVERY === 0 && styles.feature)}>
            <ProductTile product={p} feature={varied && i % FEATURE_EVERY === 0} priority={i < 4} />
          </li>
        </Fragment>
      ))}
    </ul>
  );
}
