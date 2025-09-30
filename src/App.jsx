import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Profile from "./pages/profile/Profile";
import Homepage from "./pages/Home/Homepage";
import ProductDetail from "./pages/products-detail/index";
import Footer from "./components/Footer";
import CategoryDetail from "./pages/category/CategoryDetail";
import Cart from "./pages/cart/cart";
import Wishlist from "./pages/wishlist/Wishlist";
import './index.css';
import CheckoutPage from "./components/checkoutpage";
import OrderConfirmation from "./components/OrderConfirmation";
import AboutUs from "./pages/about/about";
import ContactUs from "./pages/contact us/contact";

function ProtectedRoute({ children }) {
  const isLoggedIn = localStorage.getItem("user");
  return isLoggedIn ? children : <Navigate to="/signin" replace />;
}

// 👇 Scroll to Top Component
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function Layout({ children }) {
  const location = useLocation();
  const hideLayout = ["/signin", "/", "/signup"].includes(location.pathname);

  return (
    <>
      {!hideLayout && <Navbar />}
      {children}
      {!hideLayout && <Footer />}
    </>
  );
}

function App() {
  return (
    <Router>
      {/* 👇 Add ScrollToTop here */}
      <ScrollToTop />
      <Layout>
        <Routes>
  {/* Agar logged in h to homepage, warna signin */}
  <Route
    path="/"
    element={
      localStorage.getItem("user") ? (
        <Navigate to="/homepage" replace />
      ) : (
        <Navigate to="/signin" replace />
      )
    }
  />

  <Route path="/signin" element={<SignIn />} />
  <Route path="/signup" element={<SignUp />} />
  <Route path="/forgot-password" element={<ForgotPassword />} />
  <Route path="/reset-password" element={<ResetPassword />} />
  <Route path="/about" element={<AboutUs />} />
  <Route path="/contact" element={<ContactUs />} />
  <Route
    path="/profile"
    element={
      <ProtectedRoute>
        <Profile />
      </ProtectedRoute>
    }
  />
  <Route
    path="/homepage"
    element={
      <ProtectedRoute>
        <Homepage />
      </ProtectedRoute>
    }
  />
  <Route path="/product/:slug" element={<ProductDetail />} />
  <Route path="/categories/:slug" element={<CategoryDetail />} />
  <Route path="/cart" element={<Cart />} />
  <Route path="/wishlist" element={<Wishlist />} />
  <Route path="/checkout" element={<CheckoutPage />} />
  <Route path="/OrderConfirmation" element={<OrderConfirmation />} />
</Routes>

      </Layout>
    </Router>
  );
}

export default App;
