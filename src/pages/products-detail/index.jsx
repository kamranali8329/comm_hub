import { useNavigate } from 'react-router-dom';
import React, { useState, useEffect } from "react";
import { Navigate, useParams } from "react-router-dom";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { motion } from "framer-motion";
import { useGetProductBySlugQuery, useGetProductsByCategoryQuery } from "../../redux/queries/products/product";
import { useManageCartMutation } from "../../redux/queries/cart/cart";
import { useGetWishQuery, useAddWishMutation, useRemoveWishMutation, } from "../../redux/queries/wish/wish.js";
import { Truck, RefreshCw } from 'lucide-react';
import { categoryApi } from '../../redux/queries/categories/categories.js';
import { image } from 'framer-motion/client';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { data: product, isLoading, isError, error } = useGetProductBySlugQuery(slug);
  const [manageCart, { isLoading: adding }] = useManageCartMutation();
  const [addWish] = useAddWishMutation();
  const [removeWish] = useRemoveWishMutation();
  const { data: wishlist } = useGetWishQuery();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(null);
  const sizes = ['XS', 'S', 'M', 'L', 'XL'];
  const [selected, setSelected] = useState(null);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);



  const { data: relatedProducts, isLoading: relatedLoading } =
    useGetProductsByCategoryQuery(product?.category.slug, {
      skip: !product?.category.slug,
    });
  const isInWishlistProduct = (id) => {
    return (
      Array.isArray(wishlist?.items) &&
      wishlist.items.some((item) => item.productid._id === id)
    );

  };


  const handleAddToCart = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    };

    try {
      await manageCart([
        { productid: product._id, quantity }
      ]).unwrap();
      alert("Added to cart!");
    } catch (err) {
      console.error("Add to cart failed:", err);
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

  if (isError)
    return (
      <div className="flex justify-center items-center py-10 mb-20">
        <div className="bg-blue-100 border border-blue-400 text-red-700 px-6 py-4 rounded-lg shadow-md text-center max-w-md">
          <h2 className="text-xl font-semibold mb-2"> Application under maintenance</h2>
          <p className="text-sm">
            Please check back later. We’re working to restore the service.
          </p>
        </div>
      </div>
    );

  return (
    <div className="pt-16 flex flex-col min-h-screen">
      <div className="flex-1 w-full mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-10">

         
          <div className="md:w-1/2 w-full flex flex-col md:flex-row gap-4">
           
            {product.images?.length > 0 && (
              <div className="flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-y-auto md:w-24 order-2 md:order-1">
                <Swiper
                  onSwiper={setThumbsSwiper}
                  direction="vertical" 
                  slidesPerView={4}
                  spaceBetween={10}
                  watchSlidesProgress={true}
                  modules={[Thumbs]}
                  className="w-24 h-80"
                >
                  {product.images.map((img, i) => (
                    <SwiperSlide key={i}>
                      <img
                        src={`${img}`}
                        alt={`${product.name}-${i}`}
                        className="w-20 h-20 object-cover rounded-lg cursor-pointer"
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            )}
            <div className="flex-1 flex justify-center items-start order-1 md:order-2">
              <Swiper
                modules={[Thumbs, Autoplay]}
                autoplay={{ delay: 3000 }}
                thumbs={{ swiper: thumbsSwiper }}
                className="w-80 h-80"
              >
                {product.images?.length ? (
                  product.images.map((img, i) => (
                    <SwiperSlide key={i}>
                      <img
                        src={`${img}`}
                        alt={product.name}
                        className="w-80 h-80 object-cover rounded-lg"
                      />
                    </SwiperSlide>
                  ))
                ) : (
                  <SwiperSlide>
                    <img
                      src="/placeholder.png"
                      alt="Placeholder"
                      className="w-80 h-80 object-cover rounded-lg"
                    />
                  </SwiperSlide>
                )}
              </Swiper>
            </div>
          </div>

          <div className="md:w-1/2 w-full flex flex-col justify-start">
            <h1 className="text-2xl sm:text-3xl font-bold mb-2">{product.name}</h1>
            <p className="text-gray-500 mb-2 text-lg sm:text-xl">Rs. {product.price}</p>

            {/* Description */}
            {product.description && (
              <div className="mt-2">
                <h2 className="text-xl font-semibold mb-2">More About This Product</h2>
                <p className="text-gray-700">{product.description}</p>
              </div>
            )}

            {/* Details */}
            {product.details && (
              <div className="mt-2 overflow-x-auto">
                <h2 className="text-xl font-semibold mb-2">Product Details</h2>
                <table className="min-w-full bg-white rounded-lg shadow-md">
                  <tbody>
                    {Object.entries(product.details).map(([key, value]) => (
                      <tr key={key} className="border-b last:border-b-0">
                        <td className="px-4 py-2 font-medium text-gray-700">{key}</td>
                        <td className="px-4 py-2 text-gray-600">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Sizes */}
            <div className="flex items-center gap-2 mt-4 mb-2">
              <span className="font-medium">Size:</span>
              {sizes.map((size) => {
                const isSelected = selected === size;
                return (
                  <div
                    key={size}
                    onClick={() => setSelected(size)}
                    className={`cursor-pointer px-3 py-1 border rounded-md text-sm transition ${isSelected
                      ? "bg-red-500 text-white border-red-600"
                      : "bg-white text-black border-gray-400"
                      }`}
                  >
                    {size}
                  </div>
                );
              })}
            </div>

            {/* Quantity + Cart + Wishlist */}
            <div className="flex gap-4 mb-6">
              <div className="flex w-40 h-12">
                <button
                  className="flex-1 px-3 py-2 bg-gray-200 rounded-l hover:bg-gray-300 transition"
                  onClick={() => setQuantity(Math.max(quantity - 1, 1))}
                >
                  -
                </button>
                <span className="flex-1 flex items-center justify-center border-t border-b">
                  {quantity}
                </span>
                <button
                  className="flex-1 px-3 py-2 bg-gray-200 rounded-r hover:bg-gray-300 transition"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={isLoading}
                className="w-40 h-12 bg-blue-600 text-white rounded-lg 
                           hover:bg-blue-700 shadow-md hover:shadow-lg transition flex items-center justify-center"
              >
                {isLoading ? "Adding..." : "Add to Cart"}
              </button>

              <button
                onClick={(e) => e.stopPropagation()}
                className="w-12 h-12 bg-white rounded-lg shadow-md hover:bg-red-100 
                           transition flex items-center justify-center"
              >
                <span className="text-gray-500 hover:text-red-800">♥</span>
              </button>
            </div>

            {/* Delivery + Return Info */}
            <div className="border rounded-md divide-y">
              <div className="flex items-center gap-4 p-4">
                <Truck className="w-6 h-6" />
                <div>
                  <h3 className="font-semibold">Free Delivery</h3>
                  <p className="text-sm text-gray-600">
                    Enter your postal code for{" "}
                    <a href="#" className="underline font-medium">
                      Delivery Availability
                    </a>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4">
                <RefreshCw className="w-6 h-6" />
                <div>
                  <h3 className="font-semibold">Return Delivery</h3>
                  <p className="text-sm text-gray-600">
                    Free 30 Days Delivery Returns.{" "}
                    <a href="#" className="underline font-medium">
                      Details
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>


        <div className="mt-12 px-4">
          <motion.p
            className="text-[#d14141] pl-12"
            animate={{ x: [0, -10, 0], opacity: [1, 0.7, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            ➤ Related Products
          </motion.p>

          {relatedLoading ? (
            <p>Loading related products...</p>
          ) : relatedProducts && relatedProducts.length > 0 ? (
            <div className="grid gap-4 sm:gap-6 grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
              {relatedProducts
                .filter((p) => p._id !== product._id) // exclude same product 
                .map((p) => (
                  <div
                    key={p._id}
                    onClick={() => navigate(`/product/${p.slug}`)}
                    className="bg-gray-300 border border-gray-100 
                       rounded-lg shadow-sm hover:shadow-md 
                       transition-shadow duration-200 
                       p-3 flex flex-col cursor-pointer"
                  >
                    {/* Image + Wishlist */}
                    <div className="relative">
                      <img
                        src={
                          p.images?.length
                            ? `http://localhost:5000${p.images[0]}`
                            : "/placeholder.png"
                        }
                        alt={p.name}
                        className="w-full h-40 object-cover rounded-lg"
                      />

                      <button
                        onClick={(e) => {

                          e.stopPropagation();

                          const token = localStorage.getItem("token");
                          if (!token) {
                            navigate("/login");
                            return;
                          }

                          if (isInWishlistProduct(p._id)) {
                            removeWish(p._id);
                          } else {
                            addWish({
                              productid: p._id,
                              productname: p.name,
                              price: p.price,
                              images: p.images,
                            });
                          }
                        }}
                        className="absolute top-2 right-2 bg-white rounded-full w-7 h-7 shadow-md hover:bg-red-100 transition flex items-center justify-center"
                      >
                        <span
                          className={`text-lg ${isInWishlistProduct(p._id) ? "text-red-500" : "text-gray-400"
                            }`}
                        >
                          ♥
                        </span>
                      </button>

                    </div>

                    {/* Product Info */}
                    <div className="mt-3 flex-1">
                      <h3 className="text-sm font-medium text-gray-900 line-clamp-2">
                        {p.name}
                      </h3>
                      <p className="text-gray-500 text-xs mt-1 line-clamp-1">
                        {p.shortDescription}
                      </p>

                      <div className="flex justify-between items-center mt-2">
                        <span className="text-base font-semibold text-gray-900">
                          Rs. {p.price}
                        </span>
                        {p.oldPrice && (
                          <span className="text-gray-400 line-through text-xs">
                            Rs. {p.oldPrice}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center mt-1 text-xs">
                        <span className="text-yellow-400">★★★★★</span>
                        <span className="text-gray-400 ml-1">(45)</span>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          ) : (
            <p className="text-gray-500">No related products found.</p>
          )}
        </div>

      </div>
    </div>
  );
}