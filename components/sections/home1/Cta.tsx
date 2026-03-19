import Link from "next/link";
export default function Cta() {
  return (
    <>
      {/*CTA One Start*/}
      <section className="cta-one">
        <div className="container">
          <div className="cta-one__inner wow fadeInUp" data-wow-delay="300ms">
            <h3 className="cta-one__title">¿Tienes alguna pregunta?</h3>
            <div className="cta-one__icon">
              <span className="icon-phone" />
            </div>
            <div className="cta-one__content">
              <p className="cta-one__text">Hablemos y agendamos tu demo</p>
              <p className="cta-one__number">
                <Link href="tel:+5712360488">+57 (1) 236 0488</Link>
              </p>
            </div>
          </div>
        </div>
      </section>
      {/*CTA One End*/}
    </>
  );
}
