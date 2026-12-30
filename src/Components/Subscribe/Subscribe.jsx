import React from "react";

const Subscribe = () => {
  return (
    <div className="w-full px-4 mb-14 " data-aos="zoom-in">
      <div className="max-w-[1500px] mx-auto bg-gradient-to-r from-orange-400 via-orange-500 to-amber-400 py-8 px-4 rounded-m ">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-white text-xl sm:text-2xl font-bold mb-4">
            Get Notified About New Products
          </h2>

          <form className="flex justify-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full max-w-[450px] px-3 py-3 text-sm text-gray-700 bg-white outline-none  focus:border-orange-600 rounded"
            />
          </form>
        </div>
      </div>
    </div>
  );
};

export default Subscribe;
