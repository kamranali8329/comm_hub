import React from "react";
import { useGetCartByIdQuery } from "../redux/queries/cart/cart";

export default function CheckoutPage() {
  const { data: cart, error, isLoading } = useGetCartByIdQuery();

  if (isLoading) {
    return <p className="text-center mt-10">Loading checkout...</p>;
  }

  if (error) {
    return <p className="text-red-500 text-center mt-10">Failed to load cart</p>;
  }

  if (!cart || !cart.items?.length) {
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
  }

  return (
    <div className="grid md:grid-cols-2 gap-6 p-6 pt-16">
    
      <div className="ml-16 p-6 ">
        <h2 className="text-xl font-semibold mb-4">Billing Details</h2>
        <div className="space-y-4">
          {[
            { label: "First Name*", name: "firstname" },
            { label: "Company Name*", name: "company" },
            { label: "Address*", name: "address" },
            { label: "Floor*", name: "floor" },
            { label: "City*", name: "city" },
            { label: "Phone Number*", name: "phone" },
            { label: "Email*", name: "email" },
          ].map((field, i) => (
            <div className="mb-4" key={i}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {field.label}
              </label>
              <input
                type="text"
                name={field.name}
                className="w-96 border p-2 rounded focus:outline-none focus:ring-2 focus:ring-pink-400 empty:bg-pink-50"
                required
              />
            </div>
          ))}

          <label className="flex items-center space-x-2 text-sm text-gray-600">
            <input type="checkbox" defaultChecked className="h-4 w-4" />
            <span>Save this information for faster check-out next time</span>
          </label>
        </div>
      </div>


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

   
          <div className="space-y-2">
            <label className="flex items-center space-x-2">
              <input type="radio" name="payment" defaultChecked />
              <span>Cash on delivery</span>
            </label>
          </div>

    
          <div className="flex space-x-2">
            <input
              type="text"
              placeholder="Coupon Code"
              className="flex-1 border p-2 rounded"
            />
            <button className="bg-red-500 text-white px-4 rounded hover:bg-red-600">
              Apply Coupon
            </button>
          </div>

          <button className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600">
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}
