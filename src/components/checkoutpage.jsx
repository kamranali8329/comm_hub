import React, { useState } from "react";
import { useGetCartByIdQuery } from "../redux/queries/cart/cart";
import { useCreateOrderMutation } from "../redux/queries/order/order";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function CheckoutPage() {
  const { data: cart, error, isLoading } = useGetCartByIdQuery();
  const [createOrder, { isLoading: placing }] = useCreateOrderMutation();
  const navigate = useNavigate();

  const [billDetail, setBillDetail] = useState({
    firstname: "",
    companyname: "",
    address: "",
    floor: "",
    city: "",
    phonenumber: "",
    mail: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setBillDetail({ ...billDetail, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handlePlaceOrder = async () => {
    let newErrors = {};
    Object.entries(billDetail).forEach(([key, value]) => {
      if (!value.trim()) {
        newErrors[key] = "This field is required";
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      await createOrder({ billDetail }).unwrap();
      alert("✅ Order placed successfully!");

      // Clear form fields
      setBillDetail({
        firstname: "",
        companyname: "",
        address: "",
        floor: "",
        city: "",
        phonenumber: "",
        mail: "",
      });

      // ✅ Navigate to confirmation page
      navigate("/OrderConfirmation", { state: { order: billDetail, cart } });
    } catch (err) {
      console.error("Failed to place order:", err);
      alert("❌ Failed to place order, try again.");
    }
  };

  // Loader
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

  if (error) return <p className="text-red-500 text-center mt-10">Failed to load cart</p>;

  return (
    <div className="container mx-auto px-4 pt-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Billing Details */}
        <div className="p-6 bg-white">
          <h2 className="text-xl font-semibold mb-4">Billing Details</h2>
          <div className="space-y-4">
            {[
              { label: "First Name*", name: "firstname" },
              { label: "Company Name*", name: "companyname" },
              { label: "Address*", name: "address" },
              { label: "Floor*", name: "floor" },
              { label: "City*", name: "city" },
              { label: "Phone Number*", name: "phonenumber" },
              { label: "Email*", name: "mail" },
            ].map((field, i) => (
              <div key={i}>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {field.label}
                </label>
                <input
                  type="text"
                  name={field.name}
                  value={billDetail[field.name]}
                  onChange={handleChange}
                  className={`w-full border p-2 bg-pink-50 rounded focus:outline-none focus:ring-2 ${
                    errors[field.name]
                      ? "border-red-500 focus:ring-red-400"
                      : "focus:ring-pink-400"
                  }`}
                  required
                />
                {errors[field.name] && (
                  <p className="text-red-500 text-sm mt-1">{errors[field.name]}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="p-6 bg-white">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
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
                  <span className="text-sm font-medium">{item.productname}</span>
                </div>
                <span className="text-sm">
                  {item.quantity} × Rs {item.price}
                </span>
              </div>
            ))}

            <div className="pt-3">
              <div className="border-b flex justify-between font-semibold text-lg">
                <span>Subtotal</span>
                <span>Rs {Number(cart.totalprice).toLocaleString()}</span>
              </div>
              <div className="border-b flex justify-between font-semibold text-lg">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between font-bold text-lg mt-2">
                <span>Total</span>
                <span>Rs {Number(cart.totalprice).toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={handlePlaceOrder}
              disabled={placing}
              className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600"
            >
              {placing ? "Placing Order..." : "Place Order"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
