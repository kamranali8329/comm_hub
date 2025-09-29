import React from "react";
import {
  useGetCartByIdQuery,
  useUpdateCartQuantityMutation,
  useRemoveCartItemMutation,
} from "../../redux/queries/cart/cart.js";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Cart() {
    const navigate = useNavigate();
  const { data: cart, error, isLoading } = useGetCartByIdQuery();
  const [updateQuantity, { isLoading: updating }] =
    useUpdateCartQuantityMutation();
  const [removeItem, { isLoading: removing }] = useRemoveCartItemMutation();

  const handleQuantityChange = async (productId, action) => {
    try {
      await updateQuantity({ productId, action }).unwrap();
    } catch (error) {
      console.error("Failed to update quantity:", error);
    }
  };

  const slugify = (str) =>
  str.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]+/g, "");


  const handleRemoveItem = async (productId) => {
    try {
      await removeItem(productId).unwrap();
    } catch (error) {
      console.error("Failed to remove item:", error);
    }
  };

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


  if (error)
    return (
      <p className="text-red-500 text-center mt-10">
        Error loading cart! Please try again.
      </p>
    );

  if (!cart || !cart.items?.length)
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
        <p className="text-gray-600 text-lg">Your cart is empty.</p>
        <a
          href="/homepage"
          className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Continue Shopping
        </a>
      </div>
    );

  return (
    <div className="min-h-screen bg-white px-4 sm:px-6 lg:px-16 py-10 pt-16">
      <h1 className="text-2xl font-bold text-center mb-8">Shopping Cart</h1>

     {/* Product Table */}
<div className="bg-white p-4 sm:p-6 rounded-lg shadow overflow-x-auto">
  {/* Table Head */}
  <div className="hidden md:grid grid-cols-5 font-semibold text-gray-600 border-b pb-3 mb-3">
    <span className="col-span-2">Product</span>
    <span className="text-center">Price</span>
    <span className="text-center pr-4">Quantity</span>
    <span className="text-center pr-[16px]">Sub Total</span>
  </div>

  {/* Items */}
  {cart.items.map((item) => (
    <div
      key={item._id}
      className="grid grid-cols-1 md:grid-cols-5 items-center border-b py-4 gap-4"
    >
      {/* Product */}
      <div className="flex items-center gap-4 col-span-2"
    onClick={() => navigate(`/product/${slugify(item.productid.name)}`)}

       >
        <img
          src={
            item.productid?.images?.length
              ? `http://localhost:5000${item.productid.images[0]}`
              : "/placeholder.png"
          }
          alt={item.productname}
          className="w-16 h-16 object-cover rounded-md border"
        />
        <span className="font-medium text-sm sm:text-base">
          {item.productname}
        </span>
      </div>
      <div className="text-gray-700 md:text-center">
        Rs {Number(item.price)}
      </div>

      <div className="flex items-center justify-start md:justify-center">
        <div className="flex items-center border rounded">
          <button
            disabled={item.quantity <= 1 || updating}
            className={`px-2 py-1 ${
              item.quantity > 1
                ? "hover:bg-gray-100"
                : "text-gray-400 cursor-not-allowed"
            }`}
            onClick={() =>
              handleQuantityChange(item.productid._id, "decrease")
            }
          >
            -
          </button>
          <span className="px-3">{item.quantity}</span>
          <button
            disabled={updating}
            className="px-2 py-1 hover:bg-gray-100"
            onClick={() =>
              handleQuantityChange(item.productid._id, "increase")
            }
          >
            +
          </button>
        </div>
      </div>

    
      <div className="flex flex-col sm:flex-row justify-between md:justify-center items-start sm:items-center gap-3">
        <span className="font-semibold">
          Rs {(item.price).toLocaleString()}
        </span>
        <button
          onClick={() => handleRemoveItem(item.productid._id)}
          disabled={removing}
          className="text-red-500 pl-[px] hover:text-red-700 text-sm"
        >
          Remove
        </button>
      </div>
    </div>
  ))}

  
  <div className="flex flex-col sm:flex-row justify-between gap-3 mt-6">
    <a
      href="/homepage"
      className="border px-4 py-2 rounded hover:bg-gray-100 text-center"
    >
      Return To Shop
    </a>
    <button className="border px-4 py-2 rounded hover:bg-gray-100">
      Update Cart
    </button>
  </div>
</div>


   
      <div className="flex flex-col lg:flex-row gap-6 mt-8">
  
        <div className="bg-white p-4 sm:p-6 rounded-lg shadow flex-1">
          <h3 className="text-lg font-semibold mb-4">Coupon</h3>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <input
              type="text"
              placeholder="Coupon Code"
              className="border rounded px-3 py-2 flex-grow w-full sm:w-auto"
            />
            <button className="bg-red-500 text-white px-5 py-2 rounded hover:bg-red-600 w-full sm:w-auto">
              Apply Coupon
            </button>
          </div>
        </div>

        <div className="bg-white p-4 sm:p-6 rounded-lg shadow flex-1 lg:max-w-sm">
          <h3 className="text-lg font-semibold mb-4">Cart Total</h3>
          <div className="flex justify-between mb-2 text-sm sm:text-base">
            <span>Subtotal:</span>
            <span>Rs {Number(cart.totalprice).toLocaleString()}</span>
          </div>
          <div className="flex justify-between mb-2 text-sm sm:text-base">
            <span>Shipping:</span>
            <span>Free</span>
          </div>
          <div className="flex justify-between font-bold border-t pt-3 text-sm sm:text-base">
            <span>Total:</span>
            <span>Rs {Number(cart.totalprice).toLocaleString()}</span>
          </div>

            <button
      onClick={() => navigate("/checkout")}
      className="mt-6 w-full bg-red-500 text-white py-3 rounded hover:bg-red-600"
    >
      Proceed to checkout
    </button>
        </div>
      </div>
    </div>
  );
}
