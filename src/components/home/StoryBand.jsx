import { ProductImage } from '../product/ProductImage';
import { SectionHead } from '../ui/SectionHead';
import styles from './StoryBand.module.css';

const NOTES = [
  {
    title: 'We start at the sole.',
    body: 'Every pair begins as an outsole drawing. Tread pattern first, silhouette after. Hence the name.',
  },
  {
    title: 'Where it’s made is on the label.',
    body: 'Leather from Kanpur and Agra, knit from Tiruppur, rubber from Kerala. It’s printed on every spec sheet.',
  },
  {
    title: 'Numbered, not hyped.',
    body: 'OS-001 to OS-024. When a pair sells through, its number retires. No restock theatre.',
  },
];

const TREAD = { id: '1795963252449-478388497673', alt: 'Close-up of a rubber outsole’s tread blocks' };

export function StoryBand() {
  return (
    <section aria-labelledby="story-title" className={styles.band}>
      <SectionHead index="03" label="The archive" aside="Est. 2024" id="story-title" tone="light" />

      <div className={styles.grid}>
        <figure className={styles.figure}>
          <ProductImage image={TREAD} ratio={1.2} sizes="(min-width: 960px) 33vw, 100vw" />
          <figcaption className={styles.caption}>Fig. 03 — Outsole, 1:1</figcaption>
        </figure>

        <ol role="list" className={styles.notes}>
          {NOTES.map((n, i) => (
            <li key={n.title} className={styles.note}>
              <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
              <h3 className={styles.title}>{n.title}</h3>
              <p className={styles.body}>{n.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
