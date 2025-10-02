import React, { useState } from "react";
import {
  useGetWishQuery,
  useRemoveWishMutation,
  useClearWishMutation,
} from "../../redux/queries/wish/wish.js";
import { useManageCartMutation } from "../../redux/queries/cart/cart.js";
import { FaTrash } from "react-icons/fa";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Wishlist() {
  const { data: wishlist, isLoading, isError } = useGetWishQuery();
  const [removeWish] = useRemoveWishMutation();
  const navigate = useNavigate();
  const [clearWish] = useClearWishMutation();
  const [manageCart] = useManageCartMutation();
  const [addingId, setAddingId] = useState(null);

  const fallbackImg =
    "https://via.placeholder.com/300x200.png?text=No+Image";

  // ✅ Animated Loader
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex gap-2">
          {["#2563eb", "#dc2626", "#16a34a", "#f59e0b"].map((color, i) => (
            <motion.div
              key={i}
              className="w-6 h-6 rounded-md"
              style={{ backgroundColor: color }}
              animate={{ y: [0, -15, 0] }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                repeatDelay: 0.2,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>
      </div>
    );
  }

 if (isError)
  return (
    <div className="flex justify-center items-center py-10 mb-20 mt-60">
      <div className="bg-blue-100 border border-blue-400 text-red-700 px-6 py-4 rounded-lg shadow-md text-center max-w-md">
        <h2 className="text-xl font-semibold mb-2"> Application under maintenance</h2>
        <p className="text-sm">
          Please check back later. We’re working to restore the service.
        </p>
      </div>
    </div>
  );

  const handleRemove = async (productid) => {
    try {
      await removeWish(
        typeof productid === "object" ? productid._id : productid
      ).unwrap();
    } catch (error) {
      console.error("Remove wish failed:", error);
    }
  };

  const handleClear = async () => {
    try {
      await clearWish().unwrap();
    } catch (error) {
      console.error("Clear wish failed:", error);
    }
  };

  const handleAddToCart = async (item) => {
    try {
      setAddingId(item.productid._id || item.productid);
      await manageCart([
        { productid: item.productid._id || item.productid, quantity: 1 },
      ]).unwrap();
    } catch (err) {
      console.error("Add to cart failed:", err);
    } finally {
      setAddingId(null);
    }
  };

   const slugify = (str) =>
  str.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]+/g, "");

  return (
    <div className="flex flex-col min-h-screen">
      {/* Content */}
      <div className="flex-1 max-w-5xl mx-auto px-4 py-10 pt-16 w-full">
       <motion.h1
  initial={{ opacity: 0, y: -20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, ease: "easeOut" }}
  className="text-3xl font-bold mb-6 relative inline-block"
>
  My Wishlist

 
  <motion.span
    initial={{ width: 0 }}
    animate={{ width: "100%" }}
    transition={{ duration: 0.8, delay: 0.5, ease: "easeInOut" }}
    className="absolute left-0 -bottom-1 h-1 bg-[#d14141] rounded-full shadow-md"
  />


  <motion.span
    animate={{ opacity: [0.4, 1, 0.4] }}
    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    className="absolute left-0 -bottom-1 h-1 bg-[#d14141] rounded-full blur-sm"
    style={{ width: "100%" }}
  />
</motion.h1>


        {wishlist?.items?.length === 0 ? (
          <p className="text-gray-600">Your wishlist is empty.</p>
        ) : (
          <>
            {/* Products */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {wishlist.items.map((item) => (
                <motion.div
                  key={item.productid._id || item.productid}
                  className="w-full bg-gray-100 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 p-3 flex flex-col relative"
                  whileHover={{ scale: 1.02 }}
                   onClick={() => navigate(`/product/${slugify(item.productid.name)}`)}
                >
                  {/* Product Image + Delete */}
                  <div className="relative">
                    <img
                      src={
                        item?.images?.[0]
                          ? `http://localhost:5000${item.images[0]}`
                          : fallbackImg
                      }
                      alt={item.productname}
                      className="w-full h-40 object-cover rounded-lg"
                    />
                    <button
                       onClick={(e) => {
          e.stopPropagation(); // ❌ Prevent navigation
          handleRemove(item.productid?._id || item.productid);
        }}
                      className="absolute top-2 right-2 bg-white rounded-full w-7 h-7 shadow-md hover:bg-red-100 transition flex items-center justify-center"
                    >
                      <FaTrash className="text-red-500 text-sm" />
                    </button>
                  </div>

                  {/* Product Info */}
                  <div className="mt-3 flex-1">
                    <h3 className="text-sm font-medium text-gray-900 line-clamp-2">
                      {item.productname}
                    </h3>
                    <p className="text-gray-500 text-xs mt-1 line-clamp-1">
                      {item.description || "No description"}
                    </p>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-base font-semibold text-gray-900">
                        Rs. {item.price}
                      </span>
                    </div>
                    <div className="flex items-center mt-1 text-xs">
                      <span className="text-yellow-400">★★★★★</span>
                      <span className="text-gray-400 ml-1">(45)</span>
                    </div>
                  </div>

                  {/* Add to Cart */}
                  <button
                    onClick={() => handleAddToCart(item)}
                    disabled={
                      addingId === (item.productid._id || item.productid)
                    }
                    className="mt-3 bg-[#d14141] text-white text-xs font-medium py-2 rounded-md hover:bg-[#a83232] transition-colors disabled:opacity-50"
                  >
                    {addingId === (item.productid._id || item.productid)
                      ? "Adding..."
                      : "Add to Cart"}
                  </button>
                </motion.div>
              ))}
            </div>

            {/* Clear Button */}
            <div className="mt-8 flex justify-end">
              <button
                onClick={handleClear}
                className="bg-red-500 text-white px-5 py-2 rounded-md hover:bg-red-600"
              >
                Clear Wishlist
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
