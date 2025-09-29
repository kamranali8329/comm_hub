import React, { useState } from "react";
import { useGetCartByIdQuery } from "../redux/queries/cart/cart";
import { useCreateOrderMutation } from "../redux/queries/order/order";
import { useNavigate } from "react-router-dom";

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

  const handleChange = (e) => {
    setBillDetail({ ...billDetail, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async () => {
    try {
      const res = await createOrder({ billDetail }).unwrap();
      alert("Order placed successfully!");
      // navigate("/my-orders");
    } catch (err) {
      console.error("Failed to place order:", err);
      alert("Failed to place order, try again.");
    }
  };

  if (isLoading) return <p className="text-center mt-10">Loading checkout...</p>;
  if (error) return <p className="text-red-500 text-center mt-10">Failed to load cart</p>;

  return (
    <div className="grid md:grid-cols-2 gap-6 p-6 pt-16">
      {/* Billing Details */}
      <div className="ml-16 p-6 ">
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
            <div className="mb-4" key={i}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {field.label}
              </label>
              <input
                type="text"
                name={field.name}
                value={billDetail[field.name]}
                onChange={handleChange}
                className="w-96 border p-2 rounded focus:outline-none focus:ring-2 focus:ring-pink-400"
                required
              />
            </div>
          ))}
        </div>
      </div>

      {/* Order Summary */}
      <div className="mt-16 p-6 ">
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
                  className="w-10 h-10 object-cover rounded border"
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
  );
}
