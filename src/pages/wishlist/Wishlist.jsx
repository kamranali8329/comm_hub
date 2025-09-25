import React from "react";
import {
  useGetWishQuery,
  useRemoveWishMutation,
  useClearWishMutation,
} from "../../redux/queries/wish/wish.js";
import { FaTrash } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Wishlist() {
  const { data: wishlist, isLoading, isError } = useGetWishQuery();
  const [removeWish] = useRemoveWishMutation();
  const [clearWish] = useClearWishMutation();

  const fallbackImg =
    "https://via.placeholder.com/300x200.png?text=No+Image";

  if (isLoading)
    return <p className="text-center mt-10">Loading wishlist...</p>;

  if (isError)
    return (
      <p className="text-center mt-10 text-red-500">
        Failed to load wishlist.
      </p>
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

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 pt-16">
      <h1 className="text-3xl font-bold mb-6">My Wishlist</h1>

      {wishlist?.items?.length === 0 ? (
        <p className="text-gray-600">Your wishlist is empty.</p>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {wishlist.items.map((item) => (
              <motion.div
                key={item.productid._id || item.productid}
                className="border rounded-xl shadow-md p-4 bg-white relative"
                whileHover={{ scale: 1.02 }}
              >
                <img
                  src={
                    item?.images?.[0]
                      ? `http://localhost:5000${item.images[0]}`
                      : fallbackImg
                  }
                  alt={item.productname}
                  className="w-full h-40 object-cover rounded-md mb-3"
                />

                <h2 className="text-lg font-semibold">{item.productname}</h2>
                <p className="text-gray-600 mb-2">Rs. {item.price}</p>

                <button
                  onClick={() =>
                    handleRemove(item.productid?._id || item.productid)
                  }
                  className="absolute top-3 right-3 text-red-500 hover:text-red-700"
                >
                  <FaTrash />
                </button>
              </motion.div>
            ))}
          </div>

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
  );
}
