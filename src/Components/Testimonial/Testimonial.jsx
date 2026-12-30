import React from "react";
import Slider from "react-slick";
import TestimonialCard from "./TestimonialCard";

const testimonialData = [
  {
    id: 1,
    name: "Virat Kohli",
    text: "Amazing experience! The quality of products is excellent, and the overall shopping experience was smooth and hassle-free. Highly recommended!",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtT9MaYtaaJNKTJBvdnh66AX5dFKLBSnYTd49FAba33g&s",
  },
  {
    id: 2,
    name: "MS Dhoni",
    text: "Really impressed with the service. The products arrived on time and were exactly as described. Great quality at reasonable prices!",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsu7XUiajB867IusCIfNZUVGk0JocgCCn83q8kgw9I9A&s=10",
  },
  {
    id: 3,
    name: "KL Rahul",
    text: "A great platform for online shopping! Easy to navigate, plenty of options, and a smooth checkout process. Definitely shopping here again.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjJnv77KjSx6rP-B9XrnvXajcBe5dLbhclcL7Sg_UBDQ&s=10",
  },
  {
    id: 4,
    name: "Jasprit Bumrah",
    text: "Excellent product quality and reliable delivery. I really appreciate the attention to detail and customer service. Totally worth it!",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUscfmafy1e9oUJFRgMksFYbWViKeWe-WXsd1fhDvLNg&s=10",
  },
  {
    id: 5,
    name: "Kane Williamson",
    text: "One of the best online shopping experiences I've had. The products are impressive, prices are fair, and everything was delivered perfectly.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVJ5ouNCewv0vccBtTmgp9Qbhcd0U8ZaMZYlvZkLt0AQ&s=10",
  },
  {
    id: 6,
    name: "David Warner",
    text: "Fantastic experience from start to finish! The website is easy to use, the collection is great, and the delivery service is reliable.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAuGM9_aGZKRZD9ulcnpj41aoa9UPvCfOveo1IZlJsYw&s=10",
  },
  {
    id: 7,
    name: "David Miller",
    text: "Really happy with my purchase! Great products, affordable prices, and excellent customer support. Would definitely recommend it to others!",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWeg6RM-SNJnc_PPPmw1ulzzSLdc0JAfMaremgLaFtdg&s=10",
  },
];

const Testimonial = () => {
  var settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    cssEase: "linear",
    pauseOnHover: true,
    pauseOnFocus: true,

    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="w-full py-10 mb-10 " data-aos="zoom-in">
      <div className="container mx-auto px-4 ">
        {/* Header Section */}
        <div className="mb-10 text-center max-w-[600px] mx-auto px-4">
          <p
            data-aos="fade-up"
            className="text-sm font-semibold text-orange-500 uppercase tracking-widest mb-2"
          >
            What our Customers says
          </p>

          <h1
            data-aos="fade-up"
            className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-3"
          >
            Testimonial
          </h1>

          <p
            data-aos="fade-up"
            className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed"
          >
            Real feedback from people who've used our work.
          </p>

          <div
            data-aos="fade-up"
            className="w-12 h-1 bg-orange-500 rounded-full mx-auto mt-5"
          ></div>
        </div>

        {/* Testimonial Cards */}
        {/* Testimonial Cards */}
        <div className="w-full min-w-0 px-4 overflow-hidden">
          <Slider {...settings}>
            {testimonialData.map((elem) => (
              <div key={elem.id} className="px-3 py-3">
                <TestimonialCard data={elem} />
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Testimonial;
