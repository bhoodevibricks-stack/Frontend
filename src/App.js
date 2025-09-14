import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Service from './pages/Service';
import Product from './pages/Product';
import Login from './pages/Login';
import CreateAccount from './pages/CreateAccount';
import Cart from './pages/Cart';
import CheckOut from './pages/CheckOut';
import MyOrders from './pages/MyOrders';
import GoogleCallback from './pages/GoogleCallback';
import TestGoogleLogin from './pages/TestGoogleLogin';
import AdminLogin from './admin/adminLogin';
import Admin from './admin/admin';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-slate-800">
      <Routes>
        {/* Public routes with Navbar */}
        <Route path='/' element={<Navbar />}>
          <Route index element={<Home />} />
          <Route path='about' element={<About />} />
          <Route path='service' element={<Service />} />
          <Route path='product' element={<Product />} />
          <Route path='cart' element={<Cart />} />
          <Route path='login' element={<Login />} />
          <Route path='create-account' element={<CreateAccount />} />
          <Route path='checkout' element={<CheckOut />} />
          <Route path='my-orders' element={<MyOrders />} />
          <Route path='google-callback' element={<GoogleCallback />} />
          <Route path='test-google' element={<TestGoogleLogin />} />
        </Route>
        
        {/* Admin routes without Navbar */}
        <Route path='admin-login' element={<AdminLogin />} />
        <Route path='/admin' element={<Admin />} />
      </Routes>
    </div>
  );
}

export default App;
