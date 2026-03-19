"use client";
import { useState } from "react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const swiperOptions = {
  modules: [Autoplay, Pagination, Navigation],
  slidesPerView: 1,
  spaceBetween: 0,
  loop: true,
  navigation: {
    nextEl: ".h1n",
    prevEl: ".h1p",
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
};

export default function Banner() {
  const [isOpen, setOpen] = useState(false);
  return (
    <>
      {/* Main Slider Start */}
      <section className="main-slider">
        <Swiper
          {...swiperOptions}
          className="main-slider__carousel owl-carousel owl-theme thm-owl__carousel"
        >
          <SwiperSlide>
            <div className="item main-slider__slide-1">
              <div
                className="main-slider__bg"
                style={{
                  backgroundImage:
                    "url(assets/images/backgrounds/slider-1-1.jpg)",
                }}
              ></div>
              <div className="main-slider__shape-1" />
              <div className="container">
                <div className="main-slider__content">
                  <h2 className="main-slider__title" style={{ fontSize: "36px", lineHeight: "1.3" }}>
                    Menos espera, mejor <br /> experiencia en salud
                  </h2>
                  <p className="main-slider__text" style={{ fontSize: "16px", lineHeight: "1.6", maxWidth: "540px" }}>
                    Creamos un ecosistema tecnológico que diagnostica, define objetivos y optimiza la atención, mejorando el acceso y la experiencia de los usuarios en tu institución.
                  </p>
                  <div className="main-slider__btn-box">
                    <a href="contact" className="thm-btn main-slider__btn">
                      Agenda tu demo
                      <span className="fa fa-plus" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </section>
      {/* Main Slider End */}
    </>
  );
}
