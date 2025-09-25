import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useGetCategoryBySlugQuery } from "../../redux/queries/categories/categories";
import { useGetProductsByCategoryQuery } from "../../redux/queries/products/product";
import { motion } from "framer-motion"; 

export default function CategoryDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const { data: category, isLoading, isError, error } =
    useGetCategoryBySlugQuery(slug);
  const { data: products, isLoading: productsLoading } =
    useGetProductsByCategoryQuery(slug);

  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const thumbnails = selectedProduct
    ? selectedProduct.images || []
    : category?.images || [];

  useEffect(() => {
    if (!selectedProduct && category?.images?.length > 0) {
      setSelectedImage(`http://localhost:5000${category.images[0]}`);
      setCurrentIndex(0);
    }
  }, [category, selectedProduct]);

  useEffect(() => {
    if (thumbnails.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => {
          const nextIndex = (prevIndex + 1) % thumbnails.length;
          setSelectedImage(`http://localhost:5000${thumbnails[nextIndex]}`);
          return nextIndex;
        });
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [thumbnails]);
  const Loader = () => (
  <div className="flex flex-col min-h-screen">
    <div className="flex-grow flex justify-center items-center">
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
  </div>
);

  if (isLoading) return <Loader />;
  if (isError)
    return (
      <div className="flex flex-col min-h-screen">
        <div className="flex-grow flex items-center justify-center">
          <p className="text-center text-red-500">
            Error: {error?.message}
          </p>
        </div>
      </div>
    );
  if (!category)
    return (
      <div className="flex flex-col min-h-screen">
        <div className="flex-grow flex items-center justify-center">
          <p className="text-center mt-10">Category not found.</p>
        </div>
        <footer className="bg-gray-900 text-white text-center py-4">
          <p className="text-sm">
            © {new Date().getFullYear()} My Shop. All rights reserved.
          </p>
        </footer>
      </div>
    );

  return (
    <div className="pt-16 flex flex-col min-h-screen">
      <div className="flex-grow max-w-6xl mx-auto px-4 py-8">
        {/* Category Image + Details */}
        <div className="flex flex-col md:flex-row gap-8 mb-12">
          {selectedImage && (
            <div className="md:w-1/2 w-full flex flex-col items-center">
              <img
                src={selectedImage}
                alt={selectedProduct ? selectedProduct.name : category.name}
                className="w-64 h-64 sm:w-80 sm:h-80 object-cover rounded-2xl shadow-lg mb-4 transition-all duration-500"
              />

              <div className="flex gap-3">
                {thumbnails.slice(0, 3).map((img, index) => (
                  <img
                    key={index}
                    src={`http://localhost:5000${img}`}
                    alt={`${
                      selectedProduct ? selectedProduct.name : category.name
                    }-${index}`}
                    className={`w-16 h-16 object-cover rounded-lg cursor-pointer border-2 ${
                      selectedImage === `http://localhost:5000${img}`
                        ? "border-blue-500"
                        : "border-transparent"
                    }`}
                    onClick={() => {
                      setSelectedImage(`http://localhost:5000${img}`);
                      setCurrentIndex(index);
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="md:w-1/2 w-full flex flex-col justify-start">
            <h1 className="text-2xl sm:text-3xl font-bold mb-3">
              {selectedProduct ? selectedProduct.name : category.name}
            </h1>
            <p className="text-gray-700 mb-4">
              {selectedProduct
                ? selectedProduct.description || "No description available."
                : category.description}
            </p>
          </div>
        </div>

        {/* Products Grid */}
        <div className="mt-8">
          <h2 className="text-xl font-bold mb-4">Products in this category</h2>
          {productsLoading ? (
            <Loader />
          ) : products?.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
              {products.map((product) => (
                <div
                  key={product._id}
                  className="border rounded-lg p-3 flex flex-col items-center cursor-pointer hover:shadow-md"
                  onClick={() => navigate(`/product/${product.slug}`)}
                >
                  <img
                    src={`http://localhost:5000${product.images[0]}`}
                    alt={product.name}
                    className="w-32 h-32 object-cover rounded-lg mb-2"
                  />
                  <h3 className="font-semibold text-center">{product.name}</h3>
                  <p className="text-gray-600 text-sm">{product.price} PKR</p>
                </div>
              ))}
            </div>
          ) : (
            <p>No products found in this category.</p>
          )}
        </div>
      </div>

     
    </div>
      
  );
}
