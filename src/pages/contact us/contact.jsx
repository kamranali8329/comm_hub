import React from "react";
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

export default function ContactUs() {
  return (
     <div className="bg-gray-50 min-h-screen flex items-center py-12 px-6 mt-12">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-8">
      
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white  p-6 space-y-6"
        >
          <div className="flex items-start gap-4">
            <div className="bg-red-500 text-white p-3 rounded-full">
              <FaPhoneAlt size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Call To Us</h3>
              <p className="text-gray-600 text-sm">
                We are available 24/7, 7 days a week.
              </p>
              <p className="mt-2 font-medium text-gray-800">Phone: +92 3081658329</p>
            </div>
          </div>
          <hr />
          <div className="flex items-start gap-4">
            <div className="bg-red-500 text-white p-3 rounded-full">
              <FaEnvelope size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Write To Us</h3>
              <p className="text-gray-600 text-sm">
                Fill out our form and we will contact you within 24 hours.
              </p>
              <p className="mt-2 text-gray-800 text-sm">
                Emails: <br />
                customer@exclusive.com <br />
                support@exclusive.com
              </p>
            </div>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white p-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Your Name *"
              className="border rounded-lg px-4 py-2 bg-[#f5f5f5] text-sm focus:ring-2 focus:ring-red-500 outline-none"
            />
            <input
              type="email"
              placeholder="Your Email *"
              className="border rounded-lg px-4 py-2 bg-[#f5f5f5] text-sm focus:ring-2 focus:ring-red-500 outline-none"
            />
            <input
              type="text"
              placeholder="Your Phone *"
              className="border rounded-lg px-4 py-2 bg-[#f5f5f5] text-sm focus:ring-2 focus:ring-red-500 outline-none"
            />
          </div>
          <textarea
            placeholder="Your Message"
            rows="6"
            className="w-full border rounded-lg px-4 bg-[#f5f5f5] py-2 text-sm mt-4 focus:ring-2 focus:ring-red-500 outline-none"
          ></textarea>
          <button
            type="submit"
            className="mt-4 bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Send Message
          </button>
        </motion.form>
      </div>
    </div>
  );
}
