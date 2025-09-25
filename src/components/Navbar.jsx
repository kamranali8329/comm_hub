import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../redux/reduxSlices/authSlice";
import { useState, useEffect, useRef } from "react";
import { ShoppingCart, Heart } from "lucide-react";
import { useGetCartByIdQuery } from "../redux/queries/cart/cart.js";
import { useGetWishQuery } from "../redux/queries/wish/wish.js";

export default function Navbar() {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  const { data: cart } = useGetCartByIdQuery(undefined, {
    skip: !user,
  });
  const { data: wishlist } = useGetWishQuery();

  // ✅ Fixed wishlist count
  const cartItemCount = cart?.items?.length || 0;
  const wishlistItemCount = wishlist?.items?.length || 0;

  const getInitial = (email) => (email ? email.charAt(0).toUpperCase() : "?");

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md px-6 py-2 z-50">
      <div className="flex justify-between items-center">
        <div className="text-3xl font-bold text-gray-800 pl-8">
          <Link
            to="/homepage"
            className="text-black hover:text-gray-800 transition"
          >
            <ShoppingCart size={26} />
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-12 pr-12">
          <Link
            to="/service"
            className="text-black hover:text-gray-800 transition"
          >
            Service
          </Link>
          <Link
            to="/about"
            className="text-black hover:text-gray-800 transition"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="text-black hover:text-gray-800 transition"
          >
            Contact Us
          </Link>

          <div className="flex items-center gap-4">
            <div
              className="relative cursor-pointer text-black"
              onClick={() => navigate("/cart")}
            >
              <ShoppingCart size={24} />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartItemCount > 99 ? "99+" : cartItemCount}
                </span>
              )}
            </div>

            <div
              className="relative cursor-pointer text-black hover:text-red-500 transition"
              onClick={() => navigate("/wishlist")}
            >
              <Heart size={24} />
              {wishlistItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {wishlistItemCount > 99 ? "99+" : wishlistItemCount}
                </span>
              )}
            </div>
          </div>

          {user ? (
            <div className="relative ml-4" ref={dropdownRef}>
              <div
                className="w-10 h-10 rounded-full bg-indigo-600 text-black flex items-center justify-center cursor-pointer relative"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                {getInitial(user.email)}
                <span className="absolute top-0 right-0 block h-3 w-3 bg-green-500 border-2 border-white rounded-full"></span>
              </div>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-32 bg-white border rounded-lg shadow-lg z-50">
                  <button
                    onClick={() => {
                      navigate("/profile");
                      setDropdownOpen(false);
                    }}
                    className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                  >
                    Profile
                  </button>
                  <button
                    onClick={() => {
                      dispatch(logout());
                      setDropdownOpen(false);
                      navigate("/signin");
                    }}
                    className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex gap-4 ml-4">
              <Link
                to="/signin"
                className="bg-[#d14141] text-black px-4 py-2 rounded-md hover:bg-[#c93e3c] transition"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="bg-[#d14141] text-black px-4 py-2 rounded-md hover:bg-[#c93e3c] transition"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>

        <button
          className="md:hidden text-black text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4">
          <Link
            to="/service"
            className="text-black hover:text-gray-200 transition"
          >
            Service
          </Link>
          <Link
            to="/about"
            className="text-black hover:text-gray-200 transition"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="text-black hover:text-gray-200 transition"
          >
            Contact Us
          </Link>

          <div className="flex items-center gap-4 mt-2">
            <div
              className="relative cursor-pointer text-black"
              onClick={() => navigate("/cart")}
            >
              <ShoppingCart size={24} />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartItemCount > 99 ? "99+" : cartItemCount}
                </span>
              )}
            </div>

            <div
              className="relative cursor-pointer text-black hover:text-red-500 transition"
              onClick={() => navigate("/wishlist")}
            >
              <Heart size={24} />
              {wishlistItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {wishlistItemCount > 99 ? "99+" : wishlistItemCount}
                </span>
              )}
            </div>

            {user ? (
              <div className="relative" ref={dropdownRef}>
                <div
                  className="w-10 h-10 rounded-full bg-indigo-600 text-black flex items-center justify-center cursor-pointer relative"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  {getInitial(user.email)}
                  <span className="absolute top-0 right-0 block h-3 w-3 bg-green-500 border-2 border-white rounded-full"></span>
                </div>

                {dropdownOpen && (
                  <div className="bg-white border rounded-lg shadow-lg mt-2 w-full">
                    <button
                      onClick={() => {
                        dispatch(logout());
                        setDropdownOpen(false);
                        setMenuOpen(false);
                        navigate("/signin");
                      }}
                      className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      Sign Out
                    </button>
                    <button
                      onClick={() => {
                        navigate("/profile");
                        setDropdownOpen(false);
                        setMenuOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      Profile
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <Link
                  to="/signin"
                  className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
