import { createBrowserRouter, Outlet } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Notfound from '../components/common/Notfound';
import ProtectedRoute from '../components/common/ProtectedRoute';
import { CartProvider } from '../context/CartContext';
import Home from '../pages/home/Home';
import Products from '../pages/shop/Products';
import ProductDetails from '../pages/shop/ProductDetails';
import Cart from '../pages/checkout/Cart';
import Checkout from '../pages/checkout/Checkout';
import OrderSuccess from '../pages/checkout/OrderSuccess';
import Login from '../auth/Login';
import Register from '../auth/Register';
import NewArrivals from '../pages/editorial/NewArrivals';
import Archive from '../pages/editorial/Archive';
import Journal from '../pages/editorial/Journal';
const AppLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

// 2. Configure the Router
const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />, // The Layout wraps around all our pages
    errorElement: <Notfound />, // Catches severe routing errors
    children: [
      {
        path: '/',         // http://localhost:5173/
        element: <Home />,
      },
      // Protected Routes (Require Login)
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: '/products', // http://localhost:5173/products
            element: <Products />,
          },
          {
            path: '/products/:id', // http://localhost:5173/products/1
            element: <ProductDetails />,
          },
          {
            path: '/cart',     // http://localhost:5173/cart
            element: <Cart />,
          },
          {
            path: '/checkout', // http://localhost:5173/checkout
            element: <Checkout />,
          },
          {
            path: '/success',  // http://localhost:5173/success
            element: <OrderSuccess />,
          },
        ]
      },
      // Public Routes
      {
        path: '/login',    // http://localhost:5173/login
        element: <Login />,
      },
      {
        path: '/register', // http://localhost:5173/register
        element: <Register />,
      },
      {
        path: '/new-arrivals', // http://localhost:5173/new-arrivals
        element: <NewArrivals />,
      },
      {
        path: '/archive',  // http://localhost:5173/archive
        element: <Archive />,
      },
      {
        path: '/journal',  // http://localhost:5173/journal
        element: <Journal />,
      },
      {
        path: '*',         // Catch-all for any unknown routes
        element: <Notfound />,
      },
    ],
  },
]);

export default router;
