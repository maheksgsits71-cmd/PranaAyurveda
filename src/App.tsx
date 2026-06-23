import { useState, useEffect } from 'react';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { User, Seller } from './types';
import { CartProvider } from './contexts/CartContext';
import Navbar from './components/Navbar';
import FloatingContact from './components/FloatingContact';
import Home from './pages/Home';
import Auth from './pages/Auth';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import SymptomSearch from './pages/SymptomSearch';
import SellerDashboard from './pages/SellerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import AdminGuide from './components/AdminGuide';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Messages from './pages/Messages';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Profile from './pages/Profile';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const [currentUser, setCurrentUser] = useState<(User | Seller) | null>(null);

  useEffect(() => {
    // Check for saved session
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (user: User | Seller) => {
    setCurrentUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <CartProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <div className="min-h-screen flex flex-col">
              <Navbar currentUser={currentUser} onLogout={handleLogout} />
              <FloatingContact />
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/auth" element={<Auth onLogin={handleLogin} />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/product/:id" element={<ProductDetail currentUser={currentUser} />} />
                  <Route path="/symptom-search" element={<SymptomSearch />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/blog/:id" element={<BlogPost />} />
                  <Route path="/messages" element={<Messages currentUser={currentUser} />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/wishlist" element={<Wishlist />} />
                  <Route path="/profile" element={<Profile currentUser={currentUser} />} />
                  <Route path="/checkout" element={<Checkout currentUser={currentUser} />} />
                  <Route path="/order-success" element={<OrderSuccess />} />
                  <Route
                    path="/seller"
                    element={
                      currentUser?.role === 'seller' ? (
                        <SellerDashboard currentUser={currentUser as Seller} />
                      ) : (
                        <Navigate to="/" replace />
                      )
                    }
                  />
                  <Route
                    path="/admin"
                    element={
                      currentUser?.role === 'admin' ? (
                        <AdminDashboard currentUser={currentUser} />
                      ) : (
                        <Navigate to="/" replace />
                      )
                    }
                  />
                  <Route path="/admin/guide" element={<AdminGuide />} />
                  {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
            </div>
          </BrowserRouter>
        </CartProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
