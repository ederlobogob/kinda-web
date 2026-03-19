import Link from "next/link";
export default function About() {
  return (
    <>
      {/*About One Start*/}
      <section className="about-one">
        <div className="container">
          <div className="row">
            <div className="col-xl-6">
              <div className="about-one__left">
                <div
                  className="about-one__img wow slideInLeft"
                  data-wow-delay="100ms"
                  data-wow-duration="2500ms"
                >
                  <img
                    src="assets/images/team-kinda/francisco.jpg"
                    alt="Equipo Kinda"
                  />
                </div>
              </div>
            </div>
            <div className="col-xl-6">
              <div className="about-one__right">
                <div className="section-title text-left">
                  <div className="section-title__tagline-box">
                    <div className="section-title__tagline-icon">
                      <img
                        src="assets/images/icon/section-title-icon.png"
                        alt=""
                      />
                    </div>
                    <p className="section-title__tagline">Nuestra propuesta</p>
                  </div>
                  <h2 className="section-title__title">
                    Tecnología práctica <br /> e integrada
                  </h2>
                </div>
                <p className="about-one__text">
                  Creemos en una tecnología práctica e integrada que optimiza procesos,
                  mejora la experiencia del usuario y fortalece decisiones inteligentes
                  basadas en datos.
                </p>
                <ul className="about-one__points list-unstyled">
                  <li>
                    <div className="icon">
                      <span className="fa fa-check" />
                    </div>
                    <div className="text">
                      <p>
                        Transformamos el acceso y la atención en instituciones de salud,
                        aportando orden, visibilidad y control antes del acto clínico.
                      </p>
                    </div>
                  </li>
                  <li>
                    <div className="icon">
                      <span className="fa fa-check" />
                    </div>
                    <div className="text">
                      <p>
                        Mejoras medibles en eficiencia desde los primeros 90 días de operación.
                      </p>
                    </div>
                  </li>
                </ul>
                <div className="about-one__btn-and-contact">
                  <div className="about-one__btn-box">
                    <Link href="about" className="about-one__btn thm-btn">
                      Conoce más
                      <span className="fa fa-plus" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*About One End*/}
    </>
  );
}
