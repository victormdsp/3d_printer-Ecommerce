import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { AuthProvider } from './pages/Login/User';
import { Home } from './pages/Home';
import { Products } from './pages/Product/Products';
import { Account } from './pages/Accout';
import { Orders } from './pages/Orders/Orders';
import { LoginPage } from './pages/Login/Login';
import { ProductPage } from './pages/Product/ProductPage/ProductPage';

import './App.css';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductPage />} />
            <Route path="/account" element={<Account />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/sign-up" element={<LoginPage key="signUp" mode="signUp" />} />
            <Route path="/sign-in" element={<LoginPage key="signIn" mode="signIn" />} />
            <Route path="/forgot-password" element={<LoginPage key="forgot" mode="forgot" />} />
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  );
}
