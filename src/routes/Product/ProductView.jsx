import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { Gallery } from '../../components/product/Gallery';
import { ColorPicker } from '../../components/product/ColorPicker';
import { SizeSelector } from '../../components/product/SizeSelector';
import { SizeGuide } from '../../components/product/SizeGuide';
import { PriceTag } from '../../components/product/PriceTag';
import { SaveButton } from '../../components/product/SaveButton';
import { RotationStrip } from '../../components/product/RotationStrip';
import { SectionHead } from '../../components/ui/SectionHead';
import { Button } from '../../components/ui/Button';
import { useCart } from '../../state/CartContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { categoryIndex, getCategory } from '../../data/categories';
import { totalStock } from '../../data/products';
import { formatDate, pad } from '../../lib/format';
import styles from './ProductView.module.css';

// A tread close-up closes every gallery — a studio reference, labelled as such.
const OUTSOLE_STUDY = {
  id: '1795963252449-478388497673',
  alt: 'Close-up of rubber tread blocks',
  caption: 'Outsole study — studio reference, not this model',
};

export function ProductView({ product: p }) {
  useDocumentTitle(`${p.name} ${p.sku}`);
  const { add, openDrawer } = useCart();
  const category = getCategory(p.category);

  const [colorId, setColorId] = useState(p.colors[0].id);
  const [size, setSize] = useState(null);
  const [error, setError] = useState('');
  const [added, setAdded] = useState(null);
  const [guideOpen, setGuideOpen] = useState(false);
  const sizeRef = useRef(null);

  const soldOut = totalStock(p) === 0;
  const color = p.colors.find((c) => c.id === colorId);

  function onAdd() {
    if (!size) {
      setError('Pick a size first.');
      sizeRef.current?.focus();
      return;
    }
    add({ productId: p.slug, colorId, size, qty: 1 });
    setAdded({ size, color: color.name });
    openDrawer();
  }

  return (
    <article className={styles.page}>
      <div className={styles.top}>
        <Gallery images={[...p.images, OUTSOLE_STUDY]} name={p.name} />

        <div className={styles.info}>
          <nav aria-label="Breadcrumb" className={styles.crumb}>
            <ol role="list">
              <li>
                <Link to="/shop">Catalogue</Link>
              </li>
              <li>
                <Link to={`/shop?cat=${p.category}`}>
                  {pad(categoryIndex(p.category))} — {category.name}
                </Link>
              </li>
              <li aria-current="page">{p.sku}</li>
            </ol>
          </nav>

          <header className={styles.head}>
            <p className={styles.sku}>
              {p.sku}
              {p.tags
                .filter((t) => t !== 'drop')
                .map((t) => (
                  <span key={t} className={styles[`tag_${t}`] ?? styles.tag}>
                    {t}
                  </span>
                ))}
            </p>
            <h1 className={styles.name}>{p.name}</h1>
            <PriceTag price={p.price} compareAt={p.compareAt} className={styles.price} />
          </header>

          <p className={styles.summary}>{p.summary}</p>

          <ColorPicker colors={p.colors} value={colorId} onChange={setColorId} photographed={p.colors[0]} />

          <SizeSelector
            ref={sizeRef}
            stock={p.stock}
            value={size}
            onChange={(s) => {
              setSize(s);
              setError('');
              setAdded(null);
            }}
            onOpenGuide={() => setGuideOpen(true)}
            error={error}
          />

          <div className={styles.actions}>
            <Button onClick={onAdd} disabled={soldOut} className={styles.addBtn}>
              {soldOut ? 'Sold out' : size ? `Add to bag — UK ${size}` : 'Add to bag'}
            </Button>
            <SaveButton product={p} className={styles.saveBtn} />
          </div>

          <p className={styles.added} role="status">
            {added && (
              <>
                Added: {p.name}, {added.color}, UK {added.size}.{' '}
                <Link to="/cart" className={styles.addedLink}>
                  View bag →
                </Link>
              </>
            )}
          </p>

          <ul role="list" className={styles.promises}>
            <li>Free shipping above ₹7,999</li>
            <li>Dispatched in 2 days</li>
            <li>30-day returns</li>
          </ul>
        </div>
      </div>

      <section aria-labelledby="spec-title" className={styles.specSection}>
        <SectionHead index="01" label="Spec sheet" aside={`Released ${formatDate(p.released)}`} id="spec-title" />
        <div className={styles.specGrid}>
          <dl className={styles.specs}>
            <div>
              <dt>Number</dt>
              <dd>{p.sku}</dd>
            </div>
            <div>
              <dt>Section</dt>
              <dd>{category.name}</dd>
            </div>
            {Object.entries(p.specs).map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
            <div>
              <dt>Colourways</dt>
              <dd>{p.colors.map((c) => c.name).join(', ')}</dd>
            </div>
          </dl>

          <div className={styles.details}>
            <details open>
              <summary>Delivery</summary>
              <p>
                Dispatched from Bengaluru within two working days. Metro cities in 3–4 days, elsewhere 5–7. Free above
                ₹7,999, otherwise ₹149.
              </p>
            </details>
            <details>
              <summary>Returns</summary>
              <p>
                30 days from delivery. Unworn, box intact, tags on. Pickup is free; refunds land in 5–7 working days.
              </p>
            </details>
            <details>
              <summary>Care</summary>
              <p>
                Brush off dry dirt. Spot clean with cold water and mild soap. Air dry away from direct heat. Never the
                washing machine.
              </p>
            </details>
          </div>
        </div>
      </section>

      <RotationStrip product={p} index="02" />

      <SizeGuide
        open={guideOpen}
        onClose={() => setGuideOpen(false)}
        stock={p.stock}
        selected={size}
        fit={p.specs.Fit}
      />
    </article>
  );
}
