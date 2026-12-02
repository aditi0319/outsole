import { cx } from '../../lib/cx';
import styles from './SectionHead.module.css';

/** Ruled section label: "02 — SHOP BY CATEGORY ............ 04 SECTIONS" */
export function SectionHead({ index, label, aside, id, tone = 'ink', as: Tag = 'h2', className }) {
  return (
    <div className={cx(styles.head, styles[tone], className)}>
      <Tag id={id} className={styles.label}>
        <span className={styles.index}>{index}</span>
        <span aria-hidden="true"> — </span>
        {label}
      </Tag>
      {aside && <p className={styles.aside}>{aside}</p>}
    </div>
  );
}
