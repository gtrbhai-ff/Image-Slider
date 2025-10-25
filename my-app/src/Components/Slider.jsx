import React from "react";
import "./Slider.css";
import apple from "../assets/apple.jpeg";
import banana from "../assets/banana.jpeg";
import mango from "../assets/mango.jpeg";
import orange from "../assets/orange.jpeg";
import grapes from "../assets/grapes.jpeg";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function HeroSlider() {
  return (
    <div>
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}  // loops back to first image
        autoplay={{ delay: 3000 }}
        navigation
        pagination={{ clickable: true }}
        className="swiper"
      >

        <SwiperSlide className="swiper-slide">
          <img src={apple} alt="1" />
          <div className="container">
            <h1>Welcome to Our Store</h1>
            <p>Find the best products here</p>
            <button>Shop Now</button>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <img src={mango} alt="2" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={banana} alt="3" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={orange} alt="3" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={grapes} alt="3" />
        </SwiperSlide>

      </Swiper>

    </div>
  );
}
