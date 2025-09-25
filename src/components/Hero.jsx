import React from "react";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-[90vh] sm:min-h-[95vh] md:min-h-screen overflow-hidden pt-24">
      {/* Background */}
      <div className="absolute inset-0 bg-white" />

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 items-center px-6 sm:px-12 gap-10">
        {/* Left Content */}
        <div className="flex flex-col justify-center text-black space-y-4 sm:space-y-6">
          <motion.h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-snug sm:leading-tight"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            Unlock Growth <br className="hidden sm:block" />
            with Every <br className="hidden md:block" />
            Payment
          </motion.h1>

          <motion.p
            className="text-base sm:text-lg md:text-xl text-gray-600 max-w-md"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            Run payments, extend net terms and automate collection compliance.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row sm:space-x-4 mt-2 sm:mt-4 space-y-3 sm:space-y-0"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <button className="px-6 py-3 text-sm sm:text-base bg-[#d14141] text-white rounded-lg font-medium hover:bg-[#a83232] transition">
              Get started
            </button>
            <button className="px-6 py-3 text-sm sm:text-base bg-[#d14141] rounded-lg text-white font-medium hover:bg-[#a83232] transition">
              Talk to Human
            </button>
          </motion.div>
        </div>

        {/* Right Cloud with Products */}
        <motion.div
          className="flex items-center justify-center md:justify-end mt-8 md:mt-0"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <div className="relative w-[260px] sm:w-[320px] md:w-[380px] lg:w-[440px] aspect-square bg-[url('https://www.svgrepo.com/show/276264/cloud.svg')] bg-no-repeat bg-contain flex items-center justify-center p-4">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <img
                src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200"
                alt="Watch"
                className="w-28 h-28 sm:w-32 sm:h-32 object-cover rounded-xl shadow-md"
              />
              <img
                src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=200"
                alt="Shoes"
                className="w-28 h-28 sm:w-32 sm:h-32 object-cover rounded-xl shadow-md"
              />
              <img
                src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=200"
                alt="Headphones"
                className="w-28 h-28 sm:w-32 sm:h-32 object-cover rounded-xl shadow-md"
              />
              <img
                src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200"
                alt="Smart Watch"
                className="w-28 h-28 sm:w-32 sm:h-32 object-cover rounded-xl shadow-md"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
