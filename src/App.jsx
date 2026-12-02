import { RouterProvider } from 'react-router';
import { LazyMotion } from 'framer-motion';
import { router } from './routes/router';
import { CartProvider } from './state/CartContext';
import { WishlistProvider } from './state/WishlistContext';

const loadMotion = () => import('./lib/motionFeatures').then((mod) => mod.default);

export function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <LazyMotion features={loadMotion} strict>
          <RouterProvider router={router} />
        </LazyMotion>
      </WishlistProvider>
    </CartProvider>
  );
}
