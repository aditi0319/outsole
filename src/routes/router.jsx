import { lazy } from 'react';
import { createBrowserRouter } from 'react-router';
import { AppShell } from '../components/layout/AppShell';

// Every page is its own chunk.
const Home = lazy(() => import('./Home/Home'));
const Shop = lazy(() => import('./Shop/Shop'));
const Product = lazy(() => import('./Product/Product'));
const Cart = lazy(() => import('./Cart/Cart'));
const Wishlist = lazy(() => import('./Wishlist/Wishlist'));
const Checkout = lazy(() => import('./Checkout/Checkout'));
const OrderConfirmation = lazy(() => import('./OrderConfirmation/OrderConfirmation'));
const NotFound = lazy(() => import('./NotFound/NotFound'));

export const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { index: true, element: <Home /> },
      { path: 'shop', element: <Shop /> },
      { path: 'product/:slug', element: <Product /> },
      { path: 'cart', element: <Cart /> },
      { path: 'wishlist', element: <Wishlist /> },
      { path: 'checkout', element: <Checkout /> },
      { path: 'order/:orderId', element: <OrderConfirmation /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
