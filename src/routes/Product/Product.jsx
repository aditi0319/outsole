import { useParams } from 'react-router';
import { getProduct } from '../../data/products';
import { ProductView } from './ProductView';
import NotFound from '../NotFound/NotFound';

export default function Product() {
  const { slug } = useParams();
  const product = getProduct(slug);
  if (!product) return <NotFound />;
  // Keyed so size/colour/added state resets when moving between products.
  return <ProductView key={product.slug} product={product} />;
}
