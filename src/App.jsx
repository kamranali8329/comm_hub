import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import ForgotPassword from "./pages/ForgotPassword";
import Homepage from "./pages/Home/Homepage";
import ProductDetail from "./pages/products-detail/index";
import CategoryDetail from "./pages/category/CategoryDetail";
import AboutUs from "./pages/about/about";
import ContactUs from "./pages/contact us/contact";
import Footer from "./components/Footer";
import PrivateRoutes from "./utils/ProtectedRoute";
import './index.css';


function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function Layout({ children }) {
  const location = useLocation();
  const hideLayout = ["/signin", "/signup"].includes(location.pathname);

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
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/" element={<Homepage />} />
          <Route path="/product/:slug" element={<ProductDetail />} />
          <Route path="/categories/:slug" element={<CategoryDetail />} />

          // private routes
          <Route path="/*" element={<PrivateRoutes />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;


