import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import hobby1 from "../../assets/hobby (1).jpg";
import hobby2 from "../../assets/hobby (2).jpg";
import hobby3 from "../../assets/hobby (3).jpg";
import hobby4 from "../../assets/hobby (4).jpg";
import hobby5 from "../../assets/hobby (5).jpg";
import hobby6 from "../../assets/hobby (6).jpg";
import hobby7 from "../../assets/hobby (7).jpg";
import hobby8 from "../../assets/hobby (8).jpg";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import "./style.css";

import { Autoplay, Pagination, Navigation } from "swiper/modules";
const Herosection = () => {
  return (
    <div className="p-5 my-10 bg-[#F5EFFF] rounded-2xl shadow-md">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        <SwiperSlide>
          <div className="relative w-full">
            <img
              src={hobby1}
              className="rounded-2xl shadow-md "
              alt="Random Hobby"
            />
            <div className="absolute bottom-24 left-4 md:bottom-20 md:left-8 lg:left-12 bg-opacity-60 text-white px-3 py-1 rounded-md text-5xl md:text-7xl lg:text-[170px] font-bold z-10">
              TOURS
            </div>
            <div className="absolute bottom-10 left-4 md:left-8 lg:left-12 bg-opacity-60 text-white px-4 py-2 rounded-md text-base md:text-2xl lg:text-4xl font-medium z-20">
              Enjoy the best tour with US.
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="relative w-full">
            <img
              src={hobby2}
              className="rounded-2xl shadow-md "
              alt="Random Hobby"
            />
            <div className="absolute bottom-24 left-4 md:bottom-20 md:left-8 lg:left-12 bg-opacity-60 text-white px-3 py-1 rounded-md text-5xl md:text-7xl lg:text-[170px] font-bold z-10">
              GAMING
            </div>
            <div className="absolute bottom-10 left-4 md:left-8 lg:left-12 bg-opacity-60 text-white px-4 py-2 rounded-md text-base md:text-2xl lg:text-4xl font-medium z-20">
              Meet the best Gaming Teams.
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="relative w-full">
            <img
              src={hobby3}
              className="rounded-2xl shadow-md "
              alt="Random Hobby"
            />
            <div className="absolute bottom-24 left-4 md:bottom-20 md:left-8 lg:left-12 bg-opacity-60 text-white px-3 py-1 rounded-md text-5xl md:text-7xl lg:text-[170px] font-bold z-10">
              ICE SKATING
            </div>
            <div className="absolute bottom-10 left-4 md:left-8 lg:left-12 bg-opacity-60 text-white px-4 py-2 rounded-md text-base md:text-2xl lg:text-4xl font-medium z-20">
              Enjoy the best ice skating with US.
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="relative w-full">
            <img
              src={hobby4}
              className="rounded-2xl shadow-md "
              alt="Random Hobby"
            />
            <div className="absolute bottom-24 left-4 md:bottom-20 md:left-8 lg:left-12 bg-opacity-60 text-white px-3 py-1 rounded-md text-5xl md:text-7xl lg:text-[170px] font-bold z-10">
              PETS
            </div>
            <div className="absolute bottom-10 left-4 md:left-8 lg:left-12 bg-opacity-60 text-white px-4 py-2 rounded-md text-base md:text-2xl lg:text-4xl font-medium z-20">
              Love Pets Love Life.
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="relative w-full">
            <img
              src={hobby5}
              className="rounded-2xl shadow-md "
              alt="Random Hobby"
            />
            <div className="absolute bottom-24 left-4 md:bottom-20 md:left-8 lg:left-12 bg-opacity-60 text-white px-3 py-1 rounded-md text-5xl md:text-7xl lg:text-[170px] font-bold z-10">
              FISHING
            </div>
            <div className="absolute bottom-10 left-4 md:left-8 lg:left-12 bg-opacity-60 text-white px-4 py-2 rounded-md text-base md:text-2xl lg:text-4xl font-medium z-20">
              Meet with the world best fishing.
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="relative w-full">
            <img
              src={hobby6}
              className="rounded-2xl shadow-md "
              alt="Random Hobby"
            />
            <div className="absolute bottom-24 left-4 md:bottom-20 md:left-8 lg:left-12 bg-opacity-60 text-white px-3 py-1 rounded-md text-5xl md:text-7xl lg:text-[170px] font-bold z-10">
              CYCLING
            </div>
            <div className="absolute bottom-10 left-4 md:left-8 lg:left-12 bg-opacity-60 text-white px-4 py-2 rounded-md text-base md:text-2xl lg:text-4xl font-medium z-20">
              Enjoy world class chill Cycling.
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="relative w-full">
            <img
              src={hobby7}
              className="rounded-2xl shadow-md "
              alt="Random Hobby"
            />
            <div className="absolute bottom-24 left-4 md:bottom-20 md:left-8 lg:left-12 bg-opacity-60 text-white px-3 py-1 rounded-md text-5xl md:text-7xl lg:text-[170px] font-bold z-10">
              PHOTOGRAPHY
            </div>
            <div className="absolute bottom-10 left-4 md:left-8 lg:left-12 bg-opacity-60 text-white px-4 py-2 rounded-md text-base md:text-2xl lg:text-4xl font-medium z-20">
              Enjoy world best Photography.
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="relative w-full">
            <img
              src={hobby8}
              className="rounded-2xl shadow-md "
              alt="Random Hobby"
            />
            <div className="absolute bottom-24 left-4 md:bottom-20 md:left-8 lg:left-12 bg-opacity-60 text-white px-3 py-1 rounded-md text-5xl md:text-7xl lg:text-[170px] font-bold z-10">
              SINGING
            </div>
            <div className="absolute bottom-10 left-4 md:left-8 lg:left-12 bg-opacity-60 text-white px-4 py-2 rounded-md text-base md:text-2xl lg:text-4xl font-medium z-20">
              Enjoy the best singing with US.
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Herosection;
