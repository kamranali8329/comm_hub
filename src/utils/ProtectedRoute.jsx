import {Route,Routes, Navigate} from "react-router-dom";
import ResetPassword from "../pages/ResetPassword";
import Profile from "../pages/profile/Profile";
import Cart from "../pages/cart/cart";
import Wishlist from "../pages/wishlist/Wishlist";
import CheckoutPage from "../components/checkoutpage";
import OrderConfirmation from "../components/OrderConfirmation";

function ProtectedRoute() {

    let token = localStorage.getItem('token')
    console.log("token...........", token)
  if(!token){
    return <Navigate to="/signin" replace />
  }
  return (
    <Routes>
      <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="OrderConfirmation" element={<OrderConfirmation/>}/>
    </Routes>
  )

}
export default ProtectedRoute;











// move layout here
// token already fetching
// based on token, protected screens wrap inside that token
// public routes can also be used directly app.js