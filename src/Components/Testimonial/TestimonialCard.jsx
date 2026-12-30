import React from "react";

const TestimonialCard = ({ data }) => {
  return (
    <div className="bg-white dark:bg-gray-900 p-5 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 h-[280px] flex flex-col">
      {/* Profile */}
      <div className="flex items-center gap-4 mb-4 shrink-0">
        <img
          src={data.img}
          alt={data.name}
          className="w-14 h-14 rounded-full object-cover"
        />

        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
            {data.name}
          </h3>
          <p className="text-sm text-gray-500">Customer</p>
        </div>
      </div>

      {/* Rating */}
      <div className="text-yellow-400 text-xl mb-3 shrink-0">★★★★★</div>

      {/* Review */}
      <p className="text-gray-500 text-sm leading-6 line-clamp-4 overflow-hidden">
        {data.text}
      </p>
    </div>
  );
};

export default TestimonialCard;
