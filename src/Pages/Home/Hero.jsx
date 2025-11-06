import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";

const Hero = () => {
  return (
    <div className="w-full h-[80vh]">
      <Swiper
        modules={[Navigation, Autoplay]}
        autoplay={{ delay: 2500 }}
        loop={true}
        navigation
        className="mySwiper"
      >
        {/* Slide 1 */}
        <SwiperSlide>
          <div className="flex flex-col justify-center items-center h-[80vh] bg-[url('https://img.freepik.com/premium-photo/close-up-green-plant-against-black-background_1048944-6976786.jpg?semt=ais_hybrid&w=740&q=80')] bg-cover bg-center text-white text-center px-4">
            <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-lg">
              Nature at Your Fingertips
            </h1>
            <p className="mt-4 text-lg md:text-xl font-light max-w-2xl">
              Explore handpicked plants and easy care tips for every home.
            </p>
          </div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <div className="flex flex-col justify-center items-center h-[80vh] bg-[url('https://images.unsplash.com/photo-1530049478161-0780526964f4?ixlib=rb-4.1.0&fm=jpg&q=60&w=3000')] bg-cover bg-center text-white text-center px-4">
            <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-lg">
              Grow Happiness
            </h1>
            <p className="mt-4 text-lg md:text-xl font-light max-w-2xl">
              Experience the joy of nurturing life — one leaf at a time.
            </p>
          </div>
        </SwiperSlide>

        {/* Slide 3 */}
        <SwiperSlide>
          <div className="flex flex-col justify-center items-center h-[80vh] bg-[url('https://img.freepik.com/free-photo/top-view-dark-purple-leaves-with-green-margins_181624-21269.jpg?semt=ais_hybrid&w=740&q=80')] bg-cover bg-center text-white text-center px-4">
            <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-lg">
              Bring Nature Home
            </h1>
            <p className="mt-4 text-lg md:text-xl font-light max-w-2xl">
              Discover indoor plants that purify, beautify, and refresh your
              space.
            </p>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Hero;
