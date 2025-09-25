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

  if (isLoading) return <p className="text-center py-6">Loading products...</p>;
  if (isError) return <p className="text-center text-red-500">Error: {error?.message}</p>;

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
