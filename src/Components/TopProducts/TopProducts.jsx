import React from "react";
import TopProductsUI from "./TopProductsUI";

const topProducts = [
  {
    id: 1,
    title: "Premium Wireless Bluetooth Headphones",
    price: 89.99,
    description:
      "Experience immersive sound with premium wireless headphones featuring deep bass, comfortable ear cushions, and long battery life.",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    rating: { rate: 4.8, count: 245 },
    aosDelay: "0",
  },
  {
    id: 2,
    title: "Classic Men's Casual Denim Jacket",
    price: 59.99,
    description:
      "Upgrade your everyday style with this classic denim jacket, designed with a comfortable fit and timeless modern look.",
    category: "men's clothing",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600",
    rating: { rate: 4.5, count: 180 },
    aosDelay: "100",
  },
  {
    id: 3,
    title: "Elegant Women's Gold Bracelet",
    price: 39.99,
    description:
      "Add a touch of elegance to your outfit with this beautiful bracelet, perfect for daily wear and special occasions.",
    category: "jewelery",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600",
    rating: { rate: 4.7, count: 320 },
    aosDelay: "200",
  },
  {
    id: 4,
    title: "Modern Slim Fit Men's T-Shirt",
    price: 24.99,
    description:
      "Stay comfortable and stylish with this lightweight cotton-blend T-shirt, perfect for everyday casual outfits.",
    category: "men's clothing",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    rating: { rate: 4.4, count: 150 },
    aosDelay: "300",
  },
  {
    id: 5,
    title: "Premium Women's Winter Jacket",
    price: 79.99,
    description:
      "Keep yourself warm during cold days with this stylish winter jacket featuring a comfortable fit and modern design.",
    category: "women's clothing",
    image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=600",
    rating: { rate: 4.6, count: 210 },
    aosDelay: "400",
  },
  {
    id: 6,
    title: "Minimalist Silver Chain Necklace",
    price: 49.99,
    description:
      "A beautifully designed silver-tone necklace that adds a sophisticated touch to both casual and formal outfits.",
    category: "jewelery",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600",
    rating: { rate: 4.8, count: 290 },
    aosDelay: "500",
  },
  {
    id: 7,
    title: "Ultra Slim Portable Laptop",
    price: 799.99,
    description:
      "A sleek and modern laptop designed for productivity, entertainment, and everyday computing needs.",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
    rating: { rate: 4.7, count: 410 },
    aosDelay: "600",
  },
  {
    id: 8,
    title: "Women's Casual Summer Top",
    price: 29.99,
    description:
      "Refresh your wardrobe with this lightweight and stylish summer top, perfect for everyday comfort and effortless fashion.",
    category: "women's clothing",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
    rating: { rate: 4.3, count: 135 },
    aosDelay: "700",
  },
  {
    id: 9,
    title: "Classic Men's Gold-Plated Ring",
    price: 34.99,
    description:
      "Complete your look with this elegant gold-plated ring, featuring a timeless design suitable for any occasion.",
    category: "jewelery",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600",
    rating: { rate: 4.5, count: 175 },
    aosDelay: "800",
  },
  {
    id: 10,
    title: "Premium Everyday Backpack",
    price: 69.99,
    description:
      "Carry your essentials effortlessly with this versatile backpack, featuring spacious storage and a comfortable design.",
    category: "men's clothing",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    rating: { rate: 4.6, count: 260 },
    aosDelay: "900",
  },
];

const TopProducts = () => {
  return (
    <div className="mt-14 mb-12">
      <div className="container mx-auto">
        {/* Header section */}
        <div className="text-center mb-10 max-w-[600px] mx-auto">
          <p
            data-aos="fade-up"
            className="text-sm font-semibold text-orange-500 uppercase tracking-widest mb-2"
          >
            Top Selling Products for you
          </p>
          <h1
            data-aos="fade-up"
            className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-3"
          >
            Products
          </h1>
          <p
            data-aos="fade-up"
            className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed"
          >
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sit
            asperiores modi Sit asperiores modi
          </p>

          <div
            data-aos="fade-up"
            className="w-12 h-1 bg-orange-500 rounded-full mx-auto mt-5"
          ></div>
        </div>

        {/* Body Section */}
        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 place-items-center gap-7 px-4">
          {topProducts.map((data) => {
            return <TopProductsUI key={data.id} item={data} />;
          })}
        </div>
      </div>
    </div>
  );
};

export default TopProducts;
