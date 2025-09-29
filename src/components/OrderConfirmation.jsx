import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function OrderConfirmation() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { order, cart } = state || {};

  if (!order || !cart) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="text-gray-600">No order details found.</p>
        <button
          onClick={() => navigate("/")}
          className="mt-4 bg-pink-500 text-white px-4 py-2 rounded-lg"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Left Side - Thank You */}
      <div className="bg-white p-8 rounded-2xl shadow">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Thank you for your purchase! 🎉
        </h1>
        <p className="text-gray-600 mb-6">
          Your order will be processed within 24 hours during working days. You
          will be notified by email once your order has been shipped.
        </p>

        <h2 className="text-lg font-semibold mb-2">Billing Address</h2>
        <div className="space-y-2 text-gray-700">
          <p>
            <strong>Name:</strong> {order.firstname}
          </p>
          <p>
            <strong>Address:</strong> {order.address}, {order.floor},{" "}
            {order.city}
          </p>
          <p>
            <strong>Phone:</strong> {order.phonenumber}
          </p>
          <p>
            <strong>Email:</strong> {order.mail}
          </p>
        </div>

        <button
          onClick={() => navigate("/")}
          className="mt-6 bg-pink-500 hover:bg-pink-600 text-white px-5 py-2 rounded-lg"
        >
          Track Your Order
        </button>
      </div>

      {/* Right Side - Order Summary */}
      <div className="bg-white p-8 rounded-2xl shadow">
        <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

        <div className="mb-4 text-sm text-gray-600 flex justify-between">
          <span>Date: {new Date().toLocaleDateString()}</span>
          <span>Order Number: {Math.floor(Math.random() * 100000000)}</span>
        </div>

        <div className="space-y-4">
          {cart.items.map((item) => (
            <div
              key={item._id}
              className="flex justify-between items-center border-b pb-2"
            >
              <div className="flex items-center space-x-2">
                <img
                  src={
                    item.productid?.images?.length
                      ? `http://localhost:5000${item.productid.images[0]}`
                      : "/placeholder.png"
                  }
                  alt={item.productname}
                  className="w-12 h-12 object-cover rounded border"
                />
                <span className="text-sm font-medium">
                  {item.productname}
                </span>
              </div>
              <span className="text-sm">
                {item.quantity} × Rs {item.price}  
              </span>
            </div>
          ))}
        </div>

        <div className="pt-4 space-y-2 text-gray-700">
          <div className="flex justify-between border-b pb-1">
            <span>Subtotal</span>
            <span>Rs {Number(cart.totalprice).toLocaleString()}</span>
          </div>
          <div className="flex justify-between border-b pb-1">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="flex justify-between font-bold text-lg mt-2">
            <span>Total</span>
            <span>Rs {Number(cart.totalprice).toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
