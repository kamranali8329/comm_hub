import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";
import { useNavigate } from "react-router-dom";
import { useGetCategoriesQuery } from "../redux/queries/categories/categories";
import { motion } from "framer-motion";

export default function Categories() {
  const navigate = useNavigate();
  const { data: categories, isLoading, isError, error } = useGetCategoriesQuery();

  const handleShopNow = (slug) => {
    navigate(`/categories/${slug}`);
  };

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
    <div className="bg-white w-full px-4 sm:px-8 py-12">
      {/* Auto Looping Animated Heading */}
      <motion.p
        className="text-[#d14141] pl-12"
        animate={{ x: [0, -10, 0], opacity: [1, 0.7, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        ➤ Categories
      </motion.p>

      <motion.h2
        className="text-2xl sm:text-3xl font-bold mb-6 pl-12"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        Browse by Category
      </motion.h2>

      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={15}
        navigation
        pagination={{ clickable: true }}
        className="pb-12 custom-swiper"
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1100: { slidesPerView: 3 },
          1280: { slidesPerView: 3 },
        }}
      >
        {categories?.map((cat, index) => (
          <SwiperSlide key={cat._id} className="px-2 flex justify-center">
            <motion.div
              onClick={() => handleShopNow(cat.slug)}
              className="w-full sm:w-64 bg-gray-300 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 p-4 flex flex-col cursor-pointer"
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.2,
              }}
            >
              <div className="overflow-hidden rounded-xl">
                <img
                  src={
                    cat.images?.length
                      ? `http://localhost:5000${cat.images[0]}`
                      : "/placeholder.png"
                  }
                  alt={cat.name}
                  className="w-full h-36 sm:h-44 object-cover rounded-xl transform hover:scale-105 transition-transform duration-500"
                />
              </div>

              <motion.h3
                className="text-lg sm:text-xl font-bold mt-4 text-gray-800 hover:text-indigo-600 transition-colors"
                animate={{ opacity: [1, 0.6, 1] }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.3,
                }}
              >
                {cat.name}
              </motion.h3>

              {cat.description && (
                <motion.div
                  className="mt-2"
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.4,
                  }}
                >
                  <p className="text-gray-600 text-xs sm:text-sm text-center line-clamp-2">
                    {cat.description}
                  </p>
                </motion.div>
              )}

              <motion.button
                onClick={() => handleShopNow(cat.slug)}
                className="mt-4 px-4 sm:px-5 py-2 rounded-full bg-[#d14141] text-white text-xs sm:text-sm font-medium hover:bg-[#a83232] shadow-md hover:shadow-lg transition"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.5,
                }}
              >
                Shop Now
              </motion.button>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
