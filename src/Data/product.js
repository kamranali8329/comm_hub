// src/Data/productsData.js
export const products = [
  // Electronics
  {
    id: 1,
    slug: "smart-laptop",
    name: "Smart Laptop",
    images: [
      "/images/1.jpeg",
      "/images/1.1.jpeg",
      "/images/1.2.jpeg",
    ],
    category: "Electronics",
    description:
      "Premium smart laptop with high performance, long battery life, and sleek design. Perfect for work, gaming, and entertainment.",
    details: {
      Brand: "TechBrand",
      Processor: "Intel i7",
      RAM: "16GB",
      Storage: "512GB SSD",
      Battery: "10 hours",
      Weight: "1.5kg",
      Warranty: "2 years",
    },
  },
    {
    id: 2,
    slug: "smart-laptop",
    name: "Smart Laptop",
    images: [
      "/images/4.jpeg",
      "/images/1.1.jpeg",
      "/images/1.2.jpeg",
    ],
    category: "Electronics",
    description:
      "Premium smart laptop with high performance, long battery life, and sleek design. Perfect for work, gaming, and entertainment.",
    details: {
      Brand: "TechBrand",
      Processor: "Intel i7",
      RAM: "16GB",
      Storage: "512GB SSD",
      Battery: "10 hours",
      Weight: "1.5kg",
      Warranty: "2 years",
    },
  },
  {
    id: 3,
    slug: "smart-phone",
    name: "Smart Phone",
    images: [
      "/images/2.jpeg",
      "/images/2.1.jpeg",
      "/images/2.2.jpeg",
    ],
    category: "Electronics",
    description:
      "Modern smartphone with excellent camera, fast processor, and vibrant display. Stay connected and productive on the go.",
    details: {
      Brand: "PhoneBrand",
      Display: "6.5-inch AMOLED",
      Processor: "Snapdragon 8 Gen 2",
      RAM: "8GB",
      Storage: "256GB",
      Camera: "108MP Triple Camera",
      Battery: "4500mAh",
      OS: "Android 14",
    },
  },
  {
    id: 4,
    slug: "smartwatch",
    name: "Smartwatch",
    images: [
      "/images/3.jpeg",
      "/images/3.1.jpeg",
      "/images/3.2.jpeg",
    ],
    category: "Electronics",
    description: "Smartwatch with fitness tracking, notifications, and sleek design.",
    details: {
      Brand: "WatchBrand",
      Display: "1.7-inch OLED",
      Battery: "7 days",
      Sensors: "Heart rate, SpO2, Sleep tracking",
      WaterResistance: "5ATM",
      Connectivity: "Bluetooth 5.2",
    },
  },

  // Fashion
  {
    id: 5,
    slug: "mens-jacket",
    name: "Men's Jacket",
    images: [
      "/images/F/1.jpeg",
      "/images/F/1.1.jpeg",
      "/images/F/1.2.jpeg",
    ],
    category: "Fashion",
    description: "Stylish men's jacket made from premium materials. Comfortable and trendy.",
    details: {
      Brand: "FashionBrand",
      Material: "Cotton Blend",
      Sizes: "S, M, L, XL",
      Color: "Black",
      Warranty: "1 year",
    },
  },
    {
    id: 6,
    slug: "mens-jacket",
    name: "Men's Jacket",
    images: [
      "/images/F/4.jpeg",
      "/images/F/4.1.jpeg",
      "/images/F/4.2.jpeg",
    ],
    category: "Fashion",
    description: "Stylish men's jacket made from premium materials. Comfortable and trendy.",
    details: {
      Brand: "FashionBrand",
      Material: "Cotton Blend",
      Sizes: "S, M, L, XL",
      Color: "Black",
      Warranty: "1 year",
    },
  },
  {
    id: 7,
    slug: "womens-dress",
    name: "Women's Dress",
    images: [
      "/images/F/2.jpeg",
      "/images/F/2.1.jpeg",
      "/images/F/2.2.jpeg",
    ],
    category: "Fashion",
    description: "Elegant women's dress suitable for casual and formal events.",
    details: {
      Brand: "FashionBrand",
      Material: "Polyester",
      Sizes: "S, M, L",
      Color: "Red",
      Warranty: "6 months",
    },
  },
    {
    id: 8,
    slug: "womens-dress",
    name: "Women's Dress",
    images: [
      "/images/F/3.jpeg",
      "/images/F/3.1.jpeg",
      "/images/F/3.2.jpeg",
    ],
    category: "Fashion",
    description: "Elegant women's dress suitable for casual and formal events.",
    details: {
      Brand: "FashionBrand",
      Material: "Polyester",
      Sizes: "S, M, L",
      Color: "Red",
      Warranty: "6 months",
    },
  },

  // Home Decor
  {
    id: 6,
    slug: "vase-set",
    name: "Vase Set",
    images: [
      "/images/6.jpeg",
      "/images/6-1.jpeg",
      "/images/6-2.jpeg",
    ],
    category: "Home Decor",
    description: "Beautiful vase set for home decoration. Elegant and modern.",
    details: {
      Material: "Ceramic",
      Size: "Medium",
      Color: "White",
    },
  },
  {
    id: 7,
    slug: "wall-clock",
    name: "Wall Clock",
    images: [
      "/images/7.jpeg",
      "/images/7-1.jpeg",
      "/images/7-2.jpeg",
    ],
    category: "Home Decor",
    description: "Decorative wall clock with modern design. Fits any room style.",
    details: {
      Material: "Metal & Glass",
      Diameter: "30cm",
      Color: "Black",
    },
  },

  // Sports
  {
    id: 8,
    slug: "football",
    name: "Football",
    images: [
      "/images/8.jpeg",
      "/images/8-1.jpeg",
      "/images/8-2.jpeg",
    ],
    category: "Sports",
    description: "High-quality football suitable for indoor and outdoor play.",
    details: {
      Brand: "SportsBrand",
      Material: "PU Leather",
      Size: "5",
    },
  },
  {
    id: 9,
    slug: "yoga-mat",
    name: "Yoga Mat",
    images: [
      "/images/9.jpeg",
      "/images/9-1.jpeg",
      "/images/9-2.jpeg",
    ],
    category: "Sports",
    description: "Non-slip yoga mat for comfortable workouts.",
    details: {
      Material: "TPE",
      Size: "Standard",
      Color: "Blue",
    },
  },

  // Books
  {
    id: 10,
    slug: "novel-book",
    name: "Fiction Novel",
    images: [
      "/images/10.jpeg",
      "/images/10-1.jpeg",
      "/images/10-2.jpeg",
    ],
    category: "Books",
    description: "Engaging fiction novel to keep you entertained for hours.",
    details: {
      Author: "John Doe",
      Pages: 350,
      Language: "English",
    },
  },
  {
    id: 11,
    slug: "cookbook",
    name: "Healthy Cookbook",
    images: [
      "/images/11.jpeg",
      "/images/11-1.jpeg",
      "/images/11-2.jpeg",
    ],
    category: "Books",
    description: "Collection of healthy recipes for daily meals.",
    details: {
      Author: "Jane Doe",
      Pages: 200,
      Language: "English",
    },
  },
];
