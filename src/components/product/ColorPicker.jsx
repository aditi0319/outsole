import { cx } from '../../lib/cx';
import styles from './ColorPicker.module.css';

/** Colourway radio group. Native radios, styled as ruled swatch blocks. */
export function ColorPicker({ colors, value, onChange, photographed }) {
  const selected = colors.find((c) => c.id === value);

  return (
    <fieldset className={styles.group}>
      <legend className={styles.legend}>
        <span>Colour</span>
        <span className={styles.value}>{selected?.name}</span>
      </legend>
      <div className={styles.options}>
        {colors.map((c) => (
          <label key={c.id} className={cx(styles.option, c.id === value && styles.on)}>
            <input
              type="radio"
              name="colour"
              value={c.id}
              checked={c.id === value}
              onChange={() => onChange(c.id)}
              className="visually-hidden"
            />
            <span className={styles.swatch} style={{ '--swatch': c.hex }} aria-hidden="true" />
            <span className={styles.name}>{c.name}</span>
          </label>
        ))}
      </div>
      {photographed && value !== photographed.id && (
        <p className={styles.note}>Photographed in {photographed.name}. Same build, different dye.</p>
      )}
    </fieldset>
  );
}
