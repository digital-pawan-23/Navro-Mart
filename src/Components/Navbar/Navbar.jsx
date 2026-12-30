import React from "react";
import NavroMart from "../../assets/NavroMart.png";
import {
  Search,
  ShoppingCart,
  Sun,
  Moon,
  ChevronDown,
  CircleUser,
} from "lucide-react";

const Menu = [
  {
    id: 1,
    name: "Home",
    link: "/#",
  },
  {
    id: 2,
    name: "Top Rated",
    link: "/#services",
  },
  {
    id: 3,
    name: "Kids Wear",
    link: "/#",
  },
  {
    id: 4,
    name: "Mens Wear",
    link: "/#",
  },
];

const Trending = [
  {
    name: "Trending Products",
    link: "/#",
  },
  {
    name: "Best Selling",
    link: "/#",
  },
  {
    name: "Top Rated",
    link: "/#",
  },
];

const Navbar = ({ theme, settheme, handleOrderPopup }) => {
  return (
    <div className="shadow-md bg-white dark:bg-gray-900 dark:text-white duration-200 relative z-40">
      {/* Upper Navbar */}
      <div className="bg-orange-200 dark:bg-gray-900 text-gray-900 dark:text-white shadow-md shadow-orange-400/5 dark:shadow-black/30 p-1 px-20 transition-colors duration-300 container mx-auto ">
        <div className="flex justify-between items-center p-1">
          {/* Logo */}
          <div>
            <a href="#">
              <img className="w-25 h-10" src={NavroMart} alt="NavroMart" />
            </a>
          </div>

          <div className="flex justify-between items-center gap-5 relative">
            {/* Search Bar */}

            <div className="group relative -translate-x-35 transition-all duration-300 ease-in-out">
              <input
                type="text"
                placeholder="Search"
                className="w-135 px-2 py-1 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 group-hover:w-148 transition-all duration-300 outline-none rounded-full border border-gray-300 dark:border-gray-600 "
              />

              <Search
                className="text-gray-600 dark:text-gray-300 absolute top-1/3 -translate-y-1 right-3"
                size={18}
              />
            </div>

            {/* Order Button */}
            <button
              onClick={() => handleOrderPopup()}
              className="group bg-orange-500 transition-all duration-300 text-white py-2 px-4 rounded-full flex items-center gap-0 hover:gap-2 hover:cursor-pointer hover:bg-orange-600"
            >
              <span className="max-w-0 text-center opacity-0 overflow-hidden whitespace-nowrap transition-all duration-400 ease-in-out group-hover:max-w-20 group-hover:opacity-100">
                Order
              </span>

              <ShoppingCart size={20} />
            </button>

            {/* Profile */}
            <div>
              <button className="bg-orange-500 text-white py-2 px-6 rounded-full text-l text-[16px] text-center font-[450] hover:bg-orange-600 cursor-pointer transition-all duration-300">
                Login
              </button>
            </div>

            {/* Dark Mode and Light Mode */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => settheme(theme === "light" ? "dark" : "light")}
                className="p-2 rounded-full bg-orange-300 dark:bg-gray-700 transition-colors cursor-pointer"
              >
                {theme === "light" ? (
                  <Moon size={22} className="text-gray-800" />
                ) : (
                  <Sun size={22} className="text-yellow-400" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Lower Navbar */}
      <div className="flex justify-center px-4">
        <ul className="sm:flex hidden items-center gap-4">
          {Menu.map((data) => {
            return (
              <li key={data.id}>
                <a
                  className="inline-block px-4 hover:text-orange-500 duration-200 cursor-pointer"
                  href={data.link}
                >
                  {data.name}
                </a>
              </li>
            );
          })}

          {/* DropDown Lists */}
          <li className="group relative cursor-pointer">
            <a className="flex items-center gap-1 py-2" href="#">
              Trending Products
              <span className="transition-all duration-200 group-hover:rotate-180">
                <ChevronDown size={18} />
              </span>
            </a>
            <div className="absolute z-[9999] hidden group-hover:block bg-white text-black w-[160px] rounded-md p-1 shadow-md ">
              <ul>
                {Trending.map((elem) => {
                  return (
                    <li key={elem.id}>
                      <a
                        className="inline-block w-full p-2 hover:bg-orange-200/20 dark:hover:bg-gray-900/20"
                        href={elem.link}
                      >
                        {elem.name}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
