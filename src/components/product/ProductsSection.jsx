import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";
import { useGetProductsQuery } from "../../redux/queries/products/product";
import ProductCard from "./ProductCard";
import { motion } from "framer-motion";

export default function ProductSection() {
  const { data: products, isLoading, isError, error } = useGetProductsQuery();

  // 👇 Custom Loader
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
    <div className="bg-white w-full px-4 sm:px-6 lg:px-8 py-12">
      {/* Auto looping animated heading */}
      <motion.p
        className="text-[#d14141] pl-12"
        animate={{ x: [0, -10, 0], opacity: [1, 0.7, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        ➤ This Month
      </motion.p>

      <motion.h2
        className="text-2xl sm:text-3xl font-bold mb-6 pl-12"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        Best Selling Products
      </motion.h2>

      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={-50}
        navigation
        pagination={{ clickable: true }}
        breakpoints={{
          320: { slidesPerView: 1, navigation: false },
          640: { slidesPerView: 2, navigation: false },
          1100: { slidesPerView: 3, navigation: false },
          1280: { slidesPerView: 4, navigation: true },
        }}
        className="pb-12 custom-swiper"
      >
        {products?.map((product, index) => (
          <SwiperSlide key={product._id} className="px-2 flex justify-center">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.2,
              }}
            >
              <ProductCard product={product} />
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
