import { Hero } from '../../components/home/Hero';
import { FeaturedDrop } from '../../components/home/FeaturedDrop';
import { CategoryIndex } from '../../components/home/CategoryIndex';
import { StoryBand } from '../../components/home/StoryBand';
import { Newsletter } from '../../components/home/Newsletter';
import { Marquee } from '../../components/ui/Marquee';
import { TreadRule } from '../../components/brand/TreadRule';
import { Reveal } from '../../components/ui/Reveal';
import { getProduct, totalStock } from '../../data/products';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

function tickerItems() {
  const drop = getProduct('ridgeback-mid');
  return [
    `New drop — ${drop.sku} ${drop.name}`,
    `${totalStock(drop)} pairs left`,
    'Free shipping above ₹7,999',
    'OS-024 Fjell Winter — rated to −20 °C',
    'Restock: Gum Court, Friday',
    'Returns within 30 days',
  ];
}

export default function Home() {
  useDocumentTitle(null);

  return (
    <>
      <Hero />
      <Marquee items={tickerItems()} label="Latest notices" />
      <Reveal>
        <FeaturedDrop />
      </Reveal>
      <Reveal>
        <CategoryIndex />
      </Reveal>
      <Reveal>
        <StoryBand />
      </Reveal>
      <TreadRule />
      <Reveal>
        <Newsletter />
      </Reveal>
    </>
  );
}
