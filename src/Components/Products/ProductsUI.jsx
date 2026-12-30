const ProductCard = ({ product }) => {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={product.aosDelay}
      className="w-full max-w-[280px] bg-white dark:bg-gray-900 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300"
    >
      {/* Product Image */}
      <div className="h-56 p-5 flex items-center justify-center bg-gray-50 dark:bg-gray-800">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain hover:scale-110 transition-transform duration-300"
        />
      </div>

      {/* Product Details */}
      <div className="p-4">
        <p className="text-xs text-gray-500 uppercase tracking-wider">
          {product.category}
        </p>

        <h2 className="font-semibold text-gray-800 dark:text-white mt-2 line-clamp-2 min-h-12">
          {product.title}
        </h2>

        {/* Rating */}
        <div className="flex items-center gap-2 mt-3">
          <span className="text-yellow-500">★</span>
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {product.rating.rate}
          </span>
          <span className="text-xs text-gray-400">
            ({product.rating.count} reviews)
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-bold text-gray-900 dark:text-white">
            ${product.price}
          </span>

          <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm transition hover:cursor-pointer hover:scale-105">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
