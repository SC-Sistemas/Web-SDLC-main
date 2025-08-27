import { useRef } from "react";

// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

// Import Swiper styles
import "swiper/css";

/** Values */

import { DivStyle, SlideImages } from "./SlideValues";

function SlideComponent() {
  const progressCircle = useRef(null);
  const progressContent = useRef(null);
  const onAutoplayTimeLeft = (s, time, progress) => {
    progressCircle.current.style.setProperty("--progress", 1 - progress);
    progressContent.current.textContent = `${Math.ceil(time / 1000)}s`;
  };

  return (
    <>
      <Swiper
        spaceBetween={100}
        slidesPerView={1}
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 2500, disableOnInteraction: true }}
        onAutoplayTimeLeft={onAutoplayTimeLeft}
      >
        {SlideImages.map((slide, i) => (
          <SwiperSlide key={i} className="w-50">
            <div
              className=" sm:h-[220px] h-[350px]"
              style={{
                ...DivStyle,
                backgroundImage: `url(${slide.url})`,
                backgroundPosition: "10%",
              }}
            >
              <span
                className=" text-white font-bold sm:text-9xl text-4xl text-[#]"
                style={{ textShadow: " 5px 15px 15px black" }}
              >
                {slide.caption}
              </span>
            </div>
          </SwiperSlide>
        ))}{" "}
        <div className="autoplay-progress" slot="container-end">
          <svg viewBox="0 0 48 48" ref={progressCircle}>
            <circle cx="24" cy="24" r="20"></circle>
          </svg>
          <span ref={progressContent}></span>
        </div>
      </Swiper>
    </>
  );
}

export default SlideComponent;
