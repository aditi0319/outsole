import { Modal } from '../ui/Modal';
import { sizeChart } from '../../data/sizes';
import { cx } from '../../lib/cx';
import styles from './SizeGuide.module.css';

const STEPS = [
  'Stand on a sheet of paper, heel against a wall.',
  'Mark the tip of your longest toe.',
  'Measure wall to mark in centimetres. Do both feet; use the longer one.',
  'Find the closest CM below. Between two? Go up.',
];

export function SizeGuide({ open, onClose, stock, selected, fit }) {
  return (
    <Modal open={open} onClose={onClose} title="Size guide">
      <div className={styles.guide}>
        <p className={styles.lede}>All OUTSOLE pairs are sized in UK. {fit && <strong>This model: {fit.toLowerCase()}.</strong>}</p>

        <table className={styles.table}>
          <caption className="visually-hidden">Size conversion by foot length</caption>
          <thead>
            <tr>
              <th scope="col">UK</th>
              <th scope="col">EU</th>
              <th scope="col">US</th>
              <th scope="col">CM</th>
              <th scope="col">This pair</th>
            </tr>
          </thead>
          <tbody>
            {sizeChart.map((row) => {
              const n = stock[row.uk];
              const status = n === undefined ? 'Not made' : n === 0 ? 'Sold out' : `${n} left`;
              return (
                <tr key={row.uk} className={cx(row.uk === selected && styles.selected, n === undefined && styles.na)}>
                  <th scope="row">{row.uk}</th>
                  <td>{row.eu}</td>
                  <td>{row.us}</td>
                  <td>{row.cm.toFixed(1)}</td>
                  <td className={cx(n === 0 && styles.soldOut)}>{status}</td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <section className={styles.measure} aria-labelledby="measure-title">
          <h3 id="measure-title" className={styles.measureTitle}>
            How to measure
          </h3>
          <ol className={styles.steps}>
            {STEPS.map((s, i) => (
              <li key={i}>
                <span className={styles.stepNum}>{String(i + 1).padStart(2, '0')}</span>
                {s}
              </li>
            ))}
          </ol>
        </section>
      </div>
    </Modal>
  );
}
