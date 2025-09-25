// src/Data/productsData.js
export const products = [
  {
    id: 1,
    slug: "smart-laptop",
    name: "Smart Laptop",
    price: "$699",
    image: "/images/1.jpeg", // fallback image
    images: ["/images/1.jpeg", "/images/1.jpeg", "/images/1.jpeg"], // gallery support
    sizes: ["13-inch", "15-inch", "17-inch"], // optional sizes
    colors: ["#000000", "#1E3A8A", "#D97706"], // black, navy, orange
    description:
      "This is a premium smart laptop with high performance, long battery life, and sleek design. Perfect for work, gaming, and entertainment.",
    details: {
      Brand: "TechBrand",
      Processor: "Intel i7",
      RAM: "16GB",
      Storage: "512GB SSD",
      Battery: "10 hours",
      Weight: "1.5kg",
      Warranty: "2 years",
    },
    content: `
      The Smart Laptop is designed for professionals and gamers who demand performance and reliability.
      With its high-speed Intel i7 processor and 16GB RAM, multitasking is seamless.
      The 512GB SSD ensures fast boot times and ample storage for your files, while the sleek design
      makes it perfect for travel and work on-the-go. Enjoy immersive visuals and long battery life
      that keeps you productive all day.
    `,
  },
  {
    id: 2,
    slug: "smart-phone",
    name: "Smart Phone",
    price: "$199",
    image: "/images/2.jpeg",
    images: ["/images/2.jpeg", "/images/2.jpeg"],
    sizes: ["128GB", "256GB"],
    colors: ["#111827", "#9333EA", "#FBBF24"], // black, purple, yellow
    description:
      "A modern smartphone with excellent camera, fast processor, and vibrant display. Stay connected and productive on the go.",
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
    content: `
      The Smart Phone combines style, performance, and innovation.
      Capture stunning photos with the 108MP triple camera, enjoy smooth performance
      with Snapdragon 8 Gen 2, and navigate effortlessly with 8GB RAM.
      Its 6.5-inch AMOLED display provides vibrant colors, while a long-lasting battery
      keeps you connected throughout the day.
    `,
  },
  {
    id: 3,
    slug: "smartwatch",
    name: "Smartwatch",
    price: "$299",
    image: "/images/3.jpeg",
    images: ["/images/3.jpeg", "/images/3.jpeg"],
    sizes: ["Small", "Medium", "Large"],
    colors: ["#10B981", "#3B82F6", "#EF4444"], // green, blue, red
    description:
      "Smartwatch with fitness tracking, notifications, and sleek design.",
    details: {
      Brand: "WatchBrand",
      Display: "1.7-inch OLED",
      Battery: "7 days",
      Sensors: "Heart rate, SpO2, Sleep tracking",
      WaterResistance: "5ATM",
      Connectivity: "Bluetooth 5.2",
    },
    content: `
      Stay on top of your fitness goals and notifications with this Smartwatch.
      Track heart rate, SpO2, and sleep patterns while enjoying a sleek and lightweight design.
      The OLED display ensures clear visuals, and Bluetooth connectivity keeps you synced with your phone.
      Perfect for everyday wear and active lifestyles.
    `,
  },
  {
    id: 4,
    slug: "laptop",
    name: "Laptop",
    price: "$999",
    image: "/images/4.jpeg",
    images: ["/images/4.jpeg", "/images/4.jpeg"],
    sizes: ["14-inch", "16-inch"],
    colors: ["#4B5563", "#2563EB"], // gray, blue
    description:
      "High-end laptop for work, gaming, and multimedia.",
    details: {
      Brand: "LaptopBrand",
      Processor: "Intel i9",
      RAM: "32GB",
      Storage: "1TB SSD",
      Battery: "12 hours",
      Graphics: "NVIDIA RTX 4070",
      Warranty: "2 years",
    },
    content: `
      This high-end Laptop is perfect for gamers and professionals who demand top performance.
      Equipped with Intel i9 and 32GB RAM, it handles heavy applications and gaming seamlessly.
      The 1TB SSD offers massive storage, while NVIDIA RTX 4070 ensures stunning graphics.
      With 12-hour battery life, it’s reliable for work or play throughout the day.
    `,
  },
];
