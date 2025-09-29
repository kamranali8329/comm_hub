import React from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle } from "lucide-react"; // optional icon (install lucide-react if not already)

export default function OrderConfirmation() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-md w-full text-center">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Order Placed Successfully 🎉
        </h1>
        <p className="text-gray-600 mb-6">
          Thank you for your purchase! Your order has been placed and is being
          processed. You’ll receive an update soon.
        </p>

        <div className="flex gap-4 justify-center">
          <button
            onClick={() => navigate("/")}
            className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg"
          >
            Continue Shopping
          </button>
          <button
            onClick={() => navigate("")}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg"
          >
            View My Orders
          </button>
        </div>
      </div>
    </div>
  );
}
