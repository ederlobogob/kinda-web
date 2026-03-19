"use client";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const swiperOptions = {
  modules: [Autoplay, Pagination, Navigation],
  slidesPerView: 1,
  spaceBetween: 0,
  loop: true,
  navigation: {
    nextEl: ".srn",
    prevEl: ".srp",
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
};

export default function Testimonial() {
  return (
    <>
      {/*Testimonial One Start*/}
      <section className="testimonial-one">
        <div className="testimonial-one__wrap">
          <div className="container">
            <div className="section-title text-center">
              <div className="section-title__tagline-box">
                <div className="section-title__tagline-icon">
                  <img src="assets/images/icon/section-title-icon.png" alt="" />
                </div>
                <p className="section-title__tagline">Testimoniales</p>
              </div>
              <h2 className="section-title__title">
                Lo que dicen nuestros clientes
              </h2>
            </div>
            <div className="testimonial-one__inner">
              <div className="row">
                <div className="col-xl-6 col-lg-6">
                  <div className="testimonial-one__left">
                    <Swiper
                      {...swiperOptions}
                      className="testimonial-one__carousel"
                    >
                      <SwiperSlide>
                        <div className="item">
                          <div className="testimonial-one__single">
                            <div className="testimonial-one__quote">
                              <span className="icon-left1" />
                            </div>
                            <p className="testimonial-one__text">
                              Kinda transformó por completo la forma en que
                              gestionamos el acceso de nuestros pacientes.
                              Los tiempos de espera se redujeron notablemente
                              y el equipo operativo ahora trabaja con mucha
                              más claridad y orden.
                            </p>
                            <div className="testimonial-one__client-box">
                              <div className="testimonial-one__client-img">
                                <img
                                  src="assets/images/team-kinda/laura.jpg"
                                  alt="Laura"
                                />
                              </div>
                              <div className="testimonial-one__client-info">
                                <h3 className="testimonial-one__client-name">
                                  <span>L</span>aura
                                </h3>
                                <p className="testimonial-one__client-sub-title">
                                  Kinda
                                </p>
                                <div className="testimonial-one__client-ratting">
                                  <span className="fa fa-star" />
                                  <span className="fa fa-star" />
                                  <span className="fa fa-star" />
                                  <span className="fa fa-star" />
                                  <span className="fa fa-star" />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </SwiperSlide>
                    </Swiper>
                  </div>
                </div>
                <div className="col-xl-6 col-lg-6">
                  <div className="testimonial-one__right">
                    <div className="testimonial-one__img">
                      <img
                        src="assets/images/kinda/compromiso-01.jpg"
                        alt="Kinda"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*Testimonial One End*/}
    </>
  );
}
