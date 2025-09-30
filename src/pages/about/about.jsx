import React from "react";
import { FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

export default function AboutUs() {
  const teamMembers = [
    {
      name: "Tom Cruise",
      role: "Founder & Chairman",
      img: "/about 1.jpg",
    },
    {
      name: "Emma Watson",
      role: "Managing Director",
      img: "/2.jpg",
    },
    {
      name: "Will Smith",
      role: "Product Designer",
      img: "/2.jpg",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6 py-12">
        <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
            <p className="text-gray-600 leading-relaxed">
              Welcome to <span className="font-semibold">E-commerce Hub</span>,
              your trusted destination for seamless online shopping. We started
              our journey with a vision to bring quality products, affordability,
              and excellent customer service all in one place.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              At E-commerce Hub, we believe shopping should be more than just
              buying – it should be an experience that connects people, ideas,
              and innovation.
            </p>
          </motion.div>

          {/* Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <img
              src="/aboutus.jpg"
              alt="E-commerce Hub"
              className="rounded-2xl shadow-lg object-cover w-full h-full"
            />
          </motion.div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center max-w-6xl mx-auto mb-12">
          {[
            { value: "10.5k", text: "Sellers active in our site" },
            { value: "33k", text: "Monthly Product Sale", highlight: true },
            { value: "45.5k", text: "Customer active in our site" },
            { value: "25k", text: "Annual gross sale in our site" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className={`p-6 rounded-lg shadow border ${
                stat.highlight ? "bg-red-500 text-white" : ""
              }`}
            >
              <h3 className="text-2xl font-bold">{stat.value}</h3>
              <p className="mt-1 text-sm">
                {stat.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Team Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {teamMembers.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
              className="text-center bg-white rounded-lg shadow-lg overflow-hidden"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-72 object-cover rounded-t-lg"
              />
              <div className="p-4">
                <h4 className="text-lg font-bold mt-2">{member.name}</h4>
                <p className="text-gray-600 text-sm mt-1">{member.role}</p>
                <div className="flex justify-center gap-4 mt-3 text-gray-600">
                  <FaInstagram className="cursor-pointer hover:text-pink-500" />
                  <FaTwitter className="cursor-pointer hover:text-blue-500" />
                  <FaLinkedin className="cursor-pointer hover:text-blue-700" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
