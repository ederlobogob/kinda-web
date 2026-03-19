export default function Working() {
  return (
    <>
      {/*Nuestro Compromiso Start*/}
      <section className="benefits-one">
        <div
          className="benefits-one__bg-one"
          style={{
            backgroundImage:
              "url(assets/images/kinda/asi-de-claro-01.jpg)",
          }}
        />
        <div className="benefits-one__overly" />
        <div className="container">
          <div className="row">
            <div className="col-xl-5">
              <div className="benefits-one__left">
                <div
                  className="benefits-one__img wow slideInLeft"
                  data-wow-delay="100ms"
                  data-wow-duration="2500ms"
                >
                  <img
                    src="assets/images/kinda/asi-de-claro-02.jpg"
                    alt="Nuestro compromiso"
                  />
                </div>
              </div>
            </div>
            <div className="col-xl-7">
              <div className="benefits-one__right">
                <div className="section-title text-left">
                  <div className="section-title__tagline-box">
                    <div className="section-title__tagline-icon">
                      <img
                        src="assets/images/icon/section-title-icon.png"
                        alt=""
                      />
                    </div>
                    <p className="section-title__tagline">Nuestro compromiso</p>
                  </div>
                  <h2 className="section-title__title">
                    Así de claro. Así de transparente.
                  </h2>
                </div>
                <div className="benefits-one__points-and-mission" style={{ flexDirection: "column" }}>
                  <div className="benefits-one__mission" style={{ marginLeft: 0, marginBottom: "25px" }}>
                    <h3 className="benefits-one__mission-title">Nuestra promesa</h3>
                    <p className="benefits-one__mission-text">
                      Te garantizamos mejoras medibles en eficiencia de mínimo 10%*
                      dentro de los primeros 90 días de operación.
                    </p>
                  </div>
                  <ul className="benefits-one__points list-unstyled" style={{ maxWidth: "100%" }}>
                    <li>
                      <div className="icon">
                        <span className="fa fa-check" />
                      </div>
                      <div className="text">
                        <p>No vendemos promesas. Sin fórmulas genéricas.</p>
                      </div>
                    </li>
                    <li>
                      <div className="icon">
                        <span className="fa fa-check" />
                      </div>
                      <div className="text">
                        <p>Asumimos el riesgo contigo. Sin frenar la operación.</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*Nuestro Compromiso End*/}
    </>
  );
}
