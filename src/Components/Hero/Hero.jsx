import React from "react";
import Image1 from "../../assets/Image1.png";
import Image2 from "../../assets/Image2.png";
import Image3 from "../../assets/Image3.png";
import Slider from "react-slick";

const ImageList = [
  {
    id: 1,
    img: Image2,
    title: "Discover Your Style with 30% OFF on Women's Wear",
    description:
      "Explore our latest women's fashion collection and refresh your wardrobe with elegant, trendy and comfortable outfits at amazing prices.",
  },
  {
    id: 2,
    img: Image1,
    title: "Mega Sale! Get Up to 70% OFF on Your Favorite Products",
    description:
      "Don't miss our exciting mega sale! Discover amazing products, exclusive deals and unbeatable discounts on your favorite items.",
  },
  {
    id: 3,
    img: Image3,
    title: "Upgrade Your Look with Up to 50% OFF on Men's Wear",
    description:
      "Explore stylish men's fashion and find the perfect outfits for every occasion with great quality and exciting discounts.",
  },
];


const Hero = ({ handleOrderPopup }) => {
  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: false,
    pauseOnFocus: false,
  };

  return (
    <div className="relative overflow-hidden">
      <div className="container mx-auto ">
        <div className="relative isolate overflow-hidden min-h-[550px] sm:min-h-[650px] bg-gray-100 dark:bg-gray-900 dark:text-white duration-200 flex justify-center items-center">
          {/* Background Pattern */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="h-[500px] w-[500px] sm:h-[650px] sm:w-[650px] lg:h-[750px] lg:w-[750px] bg-orange-200 absolute top-1/2 right-[-200px] sm:right-[-250px] lg:right-0 rounded-4xl rotate-40 -translate-y-[95%] z-0"></div>
          </div>

          {/* Hero Content */}
          <div data-aos="fade-up" className="relative z-10 w-full py-8">
            <Slider {...settings}>
              {ImageList.map((data) => (
                <div key={data.id} className="w-full outline-none">
                  <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-8 sm:gap-4 lg:gap-8">
                    {/* Text Content */}
                    <div className="flex flex-col gap-4 relative z-10 pt-12 sm:pt-0 text-center sm:text-left pl-0 sm:pl-4 lg:pl-10">
                      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                        {data.title}
                      </h1>

                      <p className="text-sm sm:text-base lg:text-lg">
                        {data.description}
                      </p>

                      <div>
                        <button
                          onClick={() => handleOrderPopup()}
                          className="bg-orange-500 text-white py-2 px-5 rounded-full text-base text-center font-[450] hover:bg-orange-600 hover:scale-105 cursor-pointer transition-all duration-300"
                        >
                          Order Now
                        </button>
                      </div>
                    </div>

                    {/* Hero Image */}
                    <div className="relative z-10 flex justify-center items-center min-w-0">
                      <img
                        src={data.img}
                        alt={data.title}
                        className="w-[220px] h-[280px] sm:w-[250px] sm:h-[320px] md:w-[320px] md:h-[380px] lg:w-[400px] lg:h-[420px] xl:w-[750px] xl:h-[550px] object-contain mx-auto"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
