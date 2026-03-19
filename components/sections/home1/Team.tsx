import Link from "next/link";
export default function Team() {
  return (
    <>
      {/*Team One Start*/}
      <section className="team-one">
        <div className="container">
          <div className="section-title text-center">
            <div className="section-title__tagline-box">
              <div className="section-title__tagline-icon">
                <img src="assets/images/icon/section-title-icon.png" alt="" />
              </div>
              <p className="section-title__tagline">Nuestro equipo</p>
            </div>
            <h2 className="section-title__title">Las personas detrás de Kinda</h2>
          </div>
          <div className="row">
            {/*Team One Single Start*/}
            <div
              className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp"
              data-wow-delay="100ms"
            >
              <div className="team-one__single">
                <div className="team-one__img-box">
                  <div className="team-one__img">
                    <img src="assets/images/team-kinda/francisco.jpg" alt="Francisco" />
                    <div className="team-one__name-box">
                      <h3 className="team-one__name">Francisco</h3>
                      <p className="team-one__sub-title">Kinda</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/*Team One Single End*/}
            {/*Team One Single Start*/}
            <div
              className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp"
              data-wow-delay="200ms"
            >
              <div className="team-one__single">
                <div className="team-one__img-box">
                  <div className="team-one__img">
                    <img src="assets/images/team-kinda/mauricio.jpg" alt="Mauricio" />
                    <div className="team-one__name-box">
                      <h3 className="team-one__name">Mauricio</h3>
                      <p className="team-one__sub-title">Kinda</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/*Team One Single End*/}
            {/*Team One Single Start*/}
            <div
              className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp"
              data-wow-delay="300ms"
            >
              <div className="team-one__single">
                <div className="team-one__img-box">
                  <div className="team-one__img">
                    <img src="assets/images/team-kinda/laura.jpg" alt="Laura" />
                    <div className="team-one__name-box">
                      <h3 className="team-one__name">Laura</h3>
                      <p className="team-one__sub-title">Kinda</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/*Team One Single End*/}
            {/*Team One Single Start*/}
            <div
              className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp"
              data-wow-delay="400ms"
            >
              <div className="team-one__single">
                <div className="team-one__img-box">
                  <div className="team-one__img">
                    <img src="assets/images/team-kinda/gisell.jpg" alt="Gisell" />
                    <div className="team-one__name-box">
                      <h3 className="team-one__name">Gisell</h3>
                      <p className="team-one__sub-title">Kinda</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/*Team One Single End*/}
          </div>
        </div>
      </section>
      {/*Team One End*/}
    </>
  );
}
