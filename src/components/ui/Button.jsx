import { Link } from 'react-router';
import { cx } from '../../lib/cx';
import styles from './Button.module.css';

/**
 * Mono, uppercase, square. Renders a <Link> when `to` is set, otherwise a <button>.
 * variant: 'solid' (ink block) | 'line' (1px outline) | 'text' (underlined)
 */
export function Button({ to, variant = 'solid', className, children, type = 'button', ...rest }) {
  const cls = cx(styles.btn, styles[variant], className);
  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} className={cls} {...rest}>
      {children}
    </button>
  );
}
