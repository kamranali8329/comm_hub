import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useManageCartMutation } from "../../redux/queries/cart/cart.js";
import {
  useGetWishQuery,
  useAddWishMutation,
  useRemoveWishMutation,
} from "../../redux/queries/wish/wish.js";

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const [manageCart] = useManageCartMutation();
  const [addWish] = useAddWishMutation();
  const [removeWish] = useRemoveWishMutation();
  const { data: wishlist } = useGetWishQuery();
  const [adding, setAdding] = useState(false);

  // ✅ Check if product already in wishlist
  const isInWishlist =
    Array.isArray(wishlist?.items) &&
    wishlist.items.some((item) => item.productid._id === product._id);

  const handleClick = (slug) => {
    navigate(`/product/${slug}`);
  };

  const handleAddToCart = async (e) => {
    e.stopPropagation();
    try {
      setAdding(true);
      await manageCart([{ productid: product._id, quantity: 1 }]).unwrap();
    } catch (err) {
      console.error("Add to cart failed:", err);
    } finally {
      setAdding(false);
    }
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    }
  };

  const handleWishlistToggle = async (e) => {
    e.stopPropagation();
    try {
      if (isInWishlist) {
        await removeWish(product._id).unwrap();
      } else {
        // ✅ Payload backend ke liye banaya
        await addWish({
          productid: product._id,
          productname: product.name,
          price: product.price,
          images: product.images,
        }).unwrap();
      }
    } catch (err) {
      console.error("Wishlist toggle failed:", err);
    }
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    }
  };

  return (
    <div
      onClick={() => handleClick(product.slug)}
      className="w-full max-w-56 bg-gray-300 border border-gray-100 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 p-3 flex flex-col cursor-pointer"
    >
      <div className="relative">
        <img
          src={
            product.images?.length
              ? `http://localhost:5000${product.images[0]}`
              : "/placeholder.png"
          }
          alt={product.name}
          className="w-60 h-40 object-cover rounded-lg"
        />

        {/* Heart Button */}
        <button
          onClick={handleWishlistToggle}
          className="absolute top-2 right-2 bg-white rounded-full w-7 h-7 shadow-md hover:bg-red-100 transition flex items-center justify-center"
        >
          <span
            className={`text-lg ${
              isInWishlist ? "text-red-500" : "text-gray-400"
            }`}
          >
            ♥
          </span>
        </button>
      </div>

      <div className="mt-3 flex-1">
        <h3 className="text-sm font-medium text-gray-900 line-clamp-2">
          {product.name}
        </h3>
        <p className="text-gray-500 text-xs mt-1 line-clamp-1">
          {product.shortDescription}
        </p>

        <div className="flex justify-between items-center mt-2">
          <span className="text-base font-semibold text-gray-900">
            ${product.price}
          </span>
          {product.oldPrice && (
            <span className="text-gray-400 line-through text-xs">
              ${product.oldPrice}
            </span>
          )}
        </div>

        <div className="flex items-center mt-1 text-xs">
          <span className="text-yellow-400">★★★★★</span>
          <span className="text-gray-400 ml-1">(45)</span>
        </div>
      </div>

      <button
        onClick={handleAddToCart}
        disabled={adding}
        className="mt-3 bg-[#d14141] text-white text-xs font-medium py-2 rounded-md hover:bg-[#a83232] transition-colors disabled:opacity-50"
      >
        {adding ? "Adding..." : "Add to Cart"}
      </button>
    </div>
  );
}
