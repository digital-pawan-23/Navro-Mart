import React from "react";
import {
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaLocationArrow,
  FaMobileScreenButton,
} from "react-icons/fa6";

import NavroMartFooter from "../../assets/NavroMartFooter.png";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden text-white pt-6 px-4">
      {/* Main Footer Container */}
      <div
        className="container mx-auto bg-gradient-to-br from-black via-[#171717] to-black px-4 py-8
   dark:bg-gradient-to-br dark:from-[#090909] dark:via-[#151515] dark:to-[#0A0A0A] "
      >
        {/* Footer Sections */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10"
          data-aos="zoom-in"
        >
          {/* Logo and Description */}
          <div>
            <div className="h-20 w-50 mb-2">
              <img
                src={NavroMartFooter}
                alt="NavroMart Logo"
                className="h-full w-full object-contain"
              />
            </div>

            <p className="text-gray-300 text-sm leading-6 translate-x-7 max-w-[250] ">
              Your one-stop destination for quality products and amazing
              shopping experiences. Shop smarter with NavroMart.
            </p>
          </div>

          {/* Important Links */}
          <div className="translate-x-35">
            <h2 className="text-lg font-semibold mb-4">Important Links</h2>

            <ul className="flex flex-col gap-3 text-sm text-gray-300">
              <li>
                <a href="/" className="hover:text-orange-400 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-orange-400 transition">
                  About
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-orange-400 transition">
                  Contact
                </a>
              </li>
              <li>
                <a href="/blog" className="hover:text-orange-400 transition">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div className="translate-x-35">
            <h2 className="text-lg font-semibold mb-4">Links</h2>

            <ul className="flex flex-col gap-3 text-sm text-gray-300">
              <li>
                <a href="/" className="hover:text-orange-400 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-orange-400 transition">
                  About
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-orange-400 transition">
                  Contact
                </a>
              </li>
              <li>
                <a href="/blog" className="hover:text-orange-400 transition">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media and Contact */}
          <div className="translate-x-30">
            <div className="flex items-center gap-4 mb-5">
              <a
                href="#"
                aria-label="Instagram"
                className="hover:text-orange-400 transition"
              >
                <FaInstagram size={22} />
              </a>

              <a
                href="#"
                aria-label="Facebook"
                className="hover:text-orange-400 transition"
              >
                <FaFacebook size={22} />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="hover:text-orange-400 transition"
              >
                <FaLinkedin size={22} />
              </a>
            </div>

            <div className="flex flex-col gap-4 text-sm text-gray-300">
              <div className="flex items-center gap-3">
                <FaLocationArrow />
                <span>Meerut, Uttar Pradesh</span>
              </div>

              <div className="flex items-center gap-3">
                <FaMobileScreenButton />
                <span>+91 9162530448</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="border-t border-gray-700 mt-10 pt-5 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} NavroMart. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
