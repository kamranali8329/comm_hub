import React, { useState } from "react";
import { useGetCartByIdQuery } from "../redux/queries/cart/cart";
import { useCreateOrderMutation } from "../redux/queries/order/order";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useFormik } from "formik";
import * as Yup from "yup";

// ✅ Validation Schema
const validationSchema = Yup.object({
  firstname: Yup.string().required("First Name is required"),
  companyname: Yup.string().required("Company Name is required"),
  address: Yup.string().required("Address is required"),
  floor: Yup.string(), // 👈 optional
  city: Yup.string().required("City is required"),
  phonenumber: Yup.string()
    .matches(/^[0-9]+$/, "Only numbers allowed")
    .min(10, "Must be at least 10 digits")
    .required("Phone Number is required"),
  mail: Yup.string().email("Invalid email").required("Email is required"),
  paymentmethod: Yup.string().required("Payment Method is required"),
});

export default function CheckoutPage() {
  const { data: cart, error, isLoading } = useGetCartByIdQuery();
  const [createOrder, { isLoading: placing }] = useCreateOrderMutation();
  const navigate = useNavigate();

  // ✅ Formik setup
  const formik = useFormik({
    initialValues: {
      firstname: "",
      companyname: "",
      address: "",
      floor: "",
      city: "",
      phonenumber: "",
      mail: "",
      paymentmethod: "cash",
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        await createOrder({ billDetail: values, paymentmethod: values.paymentmethod }).unwrap();
        alert("✅ Order placed successfully!");
        resetForm();
        navigate("/OrderConfirmation", { state: { order: values, cart } });
      } catch (err) {
        console.error("Failed to place order:", err);
        alert("❌ Failed to place order, try again.");
      }
    },
  });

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

  if (error)
    return (
      <p className="text-red-500 text-center mt-10">Failed to load cart</p>
    );

  return (
    <form
      onSubmit={formik.handleSubmit}
      className="container mx-auto px-4 pt-16"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Billing Details */}
        <div className="p-6 bg-white">
          <h2 className="text-xl font-semibold mb-4">Billing Details</h2>
          <div className="space-y-4">
            {[
              { label: "First Name*", name: "firstname" },
              { label: "Company Name*", name: "companyname" },
              { label: "Address*", name: "address" },
              { label: "Floor (optional)", name: "floor" }, // 👈 optional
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
                  value={formik.values[field.name]}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className={`w-full border p-2 bg-pink-50 rounded focus:outline-none focus:ring-2 ${formik.touched[field.name] && formik.errors[field.name]
                    ? "border-red-500 focus:ring-red-400"
                    : "focus:ring-pink-400"
                    }`}
                />
                {formik.touched[field.name] && formik.errors[field.name] && (
                  <p className="text-red-500 text-sm mt-1">
                    {formik.errors[field.name]}
                  </p>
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



              <div className="flex items-center mb-4 mt-4">
                <input
                  id="bank"
                  type="radio"
                  value="bank"
                  name="paymentmethod"
                  checked={formik.values.paymentmethod === "bank"}
                  onChange={formik.handleChange}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-* dark:bg-gray-700 dark:border-gray-600"
                />
                <label htmlFor="bank" className="ms-2 text-sm font-medium text-black">
                  Bank
                </label>
              </div>

              <div className="flex items-center">
                <input
                  id="cash"
                  type="radio"
                  value="cash"
                  name="paymentmethod"
                  checked={formik.values.paymentmethod === "cash"}
                  onChange={formik.handleChange}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-* dark:bg-gray-700 dark:border-gray-600"
                />
                <label htmlFor="cash" className="ms-2 text-sm font-medium text-black">
                  Cash on delivery
                </label>
              </div>





              <div className="flex justify-between font-bold text-lg mt-2">
                <span>Total</span>
                <span>Rs {Number(cart.totalprice).toLocaleString()}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={placing}
              className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600"
            >
              {placing ? "Placing Order..." : "Place Order"}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
