import { useParams } from 'react-router';
import { Logo } from '../../components/brand/Logo';
import { EmptyState } from '../../components/brand/EmptyState';
import { TreadBarcode } from '../../components/checkout/TreadBarcode';
import { Button } from '../../components/ui/Button';
import { getOrder } from '../../lib/orders';
import { sizeLabel } from '../../data/sizes';
import { formatPrice, pad } from '../../lib/format';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import styles from './OrderConfirmation.module.css';

const stamp = new Intl.DateTimeFormat('en-IN', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});
const day = new Intl.DateTimeFormat('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });

/** The order, printed as a catalogue slip. */
export default function OrderConfirmation() {
  const { orderId } = useParams();
  const order = getOrder(orderId);
  useDocumentTitle(order ? `Order ${order.id}` : 'Order not found');

  if (!order) {
    return (
      <EmptyState
        count="No slip on file"
        title="Order not found."
        text="Slips are kept on the device that placed the order. This one isn’t here."
      />
    );
  }

  const pairs = order.lines.reduce((s, l) => s + l.qty, 0);

  return (
    <div className={styles.page}>
      <div className={styles.intro}>
        <p className={styles.kicker}>Order placed</p>
        <h1 className={styles.title}>
          Thanks.
          <br />
          It’s on file.
        </h1>
        <p className={styles.lede}>
          A copy would normally go to <strong>{order.contact.email}</strong>. This is a demo, so it lives here instead.
        </p>
      </div>

      <article className={styles.slip} aria-label={`Order slip ${order.id}`}>
        <header className={styles.slipHead}>
          <div className={styles.logo}>
            <Logo />
          </div>
          <p>Order slip</p>
        </header>

        <dl className={styles.facts}>
          <div>
            <dt>Order no.</dt>
            <dd>{order.id}</dd>
          </div>
          <div>
            <dt>Placed</dt>
            <dd>{stamp.format(new Date(order.createdAt))}</dd>
          </div>
          <div>
            <dt>Arrives by</dt>
            <dd>{day.format(new Date(order.eta))}</dd>
          </div>
          <div>
            <dt>Service</dt>
            <dd>{order.delivery === 'express' ? 'Express' : 'Standard'}</dd>
          </div>
        </dl>

        <section className={styles.block} aria-label="Items">
          <p className={styles.blockTitle}>
            Items <span>{pad(pairs)} prs</span>
          </p>
          <ol className={styles.items}>
            {order.lines.map((l) => (
              <li key={l.key}>
                <div className={styles.itemLine}>
                  <span className={styles.itemName}>
                    {l.sku} {l.name}
                  </span>
                  <span className={styles.leader} aria-hidden="true" />
                  <span>{formatPrice(l.total)}</span>
                </div>
                <p className={styles.itemMeta}>
                  {l.color} · {sizeLabel(l.size)} · Qty {l.qty}
                  {l.qty > 1 && ` × ${formatPrice(l.unit)}`}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <dl className={styles.totals}>
          <div>
            <dt>Subtotal</dt>
            <dd>{formatPrice(order.totals.subtotal)}</dd>
          </div>
          {order.totals.discount > 0 && (
            <div>
              <dt>Code {order.totals.promo}</dt>
              <dd>−{formatPrice(order.totals.discount)}</dd>
            </div>
          )}
          <div>
            <dt>Shipping</dt>
            <dd>{order.totals.shipping ? formatPrice(order.totals.shipping) : 'Free'}</dd>
          </div>
          <div className={styles.grand}>
            <dt>Total</dt>
            <dd>{formatPrice(order.totals.total)}</dd>
          </div>
        </dl>

        <section className={styles.block} aria-label="Shipping and payment">
          <div className={styles.cols}>
            <div>
              <p className={styles.blockTitle}>Ship to</p>
              <address className={styles.address}>
                {order.address.name}
                {order.address.lines.map((l) => (
                  <span key={l}>{l}</span>
                ))}
                <span>{order.contact.phone}</span>
              </address>
            </div>
            <div>
              <p className={styles.blockTitle}>Paid by</p>
              <p className={styles.address}>{order.payment}</p>
            </div>
          </div>
        </section>

        <TreadBarcode value={order.id} />

        <footer className={styles.slipFoot}>
          <p>Built from the ground up.</p>
          <p>Demo order — nothing charged, nothing shipped.</p>
        </footer>
      </article>

      <div className={`${styles.actions} no-print`}>
        <Button variant="line" onClick={() => window.print()}>
          Print slip
        </Button>
        <Button to="/shop">Back to the catalogue →</Button>
      </div>
    </div>
  );
}
