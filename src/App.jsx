import { Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Products from './pages/customer/Products';
import ProductDetail from './pages/customer/ProductDetail';
import Cart from './pages/customer/Cart';
import Checkout from './pages/customer/Checkout';
import CustomerLogin from './pages/customer/Login';
import CustomerRegister from './pages/customer/Register';
import SellerLogin from './pages/seller/Login';
import SellerRegister from './pages/seller/Register';
import SellerLayout from './components/seller/SellerLayout';
import Dashboard from './pages/seller/Dashboard';
import ProductList from './pages/seller/ProductList';
import ProductUpload from './pages/seller/ProductUpload';
import SellerOrders from './pages/seller/Orders';
import AiAssistant from './pages/seller/AiAssistant';
import CustomerOrders from './pages/customer/Orders';
import OrderTracking from './pages/customer/OrderTracking';
import BecomeSeller from './pages/BecomeSeller';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/:id" element={<ProductDetail />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/customer/login" element={<CustomerLogin />} />
      <Route path="/customer/register" element={<CustomerRegister />} />
      <Route path="/customer/orders" element={<CustomerOrders />} />
      <Route path="/customer/orders/:id" element={<OrderTracking />} />

      <Route path="/seller/login" element={<SellerLogin />} />
      <Route path="/seller/register" element={<SellerRegister />} />

      <Route path="/become-seller" element={<BecomeSeller />} />
      <Route path="/seller" element={<SellerLayout />}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="products" element={<ProductList />} />
        <Route path="products/add" element={<ProductUpload />} />
        <Route path="products/add" element={<ProductUpload />} />
        <Route path="orders" element={<SellerOrders />} />
        <Route path="assistant" element={<AiAssistant />} />
        {/* Placeholders for now */}
        <Route path="profile" element={<div className="p-8">Profile Page (Coming Soon)</div>} />
      </Route>
    </Routes>
  );
}

export default App;
