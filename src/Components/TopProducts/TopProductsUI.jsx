import { Star, ShoppingCart, Heart, Eye } from "lucide-react";

const ProductCard = ({ item }) => {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={item.aosDelay}
      className="w-full max-w-[280px] bg-white dark:bg-gray-900 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300"
    >
      {/* Product Image */}
      <div className="h-56 p-5 flex items-center justify-center bg-gray-50 dark:bg-gray-800">
        <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full z-1 dark:bg-green-700">
          Top Pick
        </span>

        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <button className="bg-white p-2 rounded-full shadow hover:bg-red-500 hover:text-white transition z-1 dark:bg-gray-700 dark:hover:bg-green-700">
            <Heart size={18} />
          </button>
          <button className="bg-white p-2 rounded-full shadow hover:bg-black hover:text-white transition z-1 dark:bg-gray-700 dark:hover:bg-gray-900">
            <Eye size={18} />
          </button>
        </div>

        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-contain group-hover:scale-110 transition-transform duration-500 hover:scale-110 transition-transform duration-300 z-0"
        />
      </div>

      {/* Product Details */}
      <div className="p-5">
        <p className="text-xs text-gray-500 uppercase tracking-wider">
          {item.category}
        </p>

        <h3 className="font-semibold text-gray-800 dark:text-white mt-2 line-clamp-2 min-h-12">
          {item.title}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2 mt-3">
          <span className="text-yellow-500">★</span>
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {item.rating.rate}
          </span>
          <span className="text-xs text-gray-400">
            ({item.rating.count} reviews)
          </span>
        </div>

        {/* Price & Cart */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-xl font-bold text-gray-900">${item.price}</span>

          <button className="flex items-center gap-2 bg-black text-white px-4 py-2.5 rounded-full text-sm hover:bg-orange-500  dark:bg-gray-800 transition-colors duration-300 hover:cursor-pointer transition-transform duration-500 hover:scale-107 ">
            <ShoppingCart size={16} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
