import Link from "next/link"
export default function Footer1() {
    return (
        <>

        {/*Site Footer Start*/}
        <footer className="site-footer">
            <div
            className="site-footer__bg-2"
            style={{
                backgroundImage: "url(assets/images/backgrounds/site-footer-bg-2.jpg)"
            }}
            />
            <div
            className="site-footer__bg-3 float-bob-y"
            style={{
                backgroundImage: "url(assets/images/backgrounds/site-footer-bg-3.png)"
            }}
            />
            <div
            className="site-footer__bg"
            style={{
                backgroundImage: "url(assets/images/backgrounds/site-footer-bg.jpg)"
            }}
            ></div>
            <div className="site-footer__top">
            <div className="container">
                <div className="row">
                <div
                    className="col-xl-3 col-lg-3 col-md-6 wow fadeInUp"
                    data-wow-delay="100ms"
                >
                    <div className="footer-widget__column footer-widget__about">
                    <div className="footer-widget__title-box">
                        <h3 className="footer-widget__title">Navegación</h3>
                    </div>
                    <ul className="footer-widget__list list-unstyled">
                        <li>
                        <Link href="/">Home</Link>
                        </li>
                        <li>
                        <Link href="about">Nosotros</Link>
                        </li>
                        <li>
                        <Link href="services">Tecnología</Link>
                        </li>
                        <li>
                        <Link href="contact">Contacto</Link>
                        </li>
                    </ul>
                    </div>
                </div>
                <div
                    className="col-xl-3 col-lg-3 col-md-6 wow fadeInUp"
                    data-wow-delay="200ms"
                >
                    <div className="footer-widget__column footer-widget__contact">
                    <div className="footer-widget__title-box">
                        <h3 className="footer-widget__title">Colombia</h3>
                    </div>
                    <ul className="footer-widget__contact-list list-unstyled">
                        <li>
                        <p>Calle 97Bis 19-20 Oficina 602, Bogotá</p>
                        </li>
                        <li>
                        <Link href="tel:+5712360488">+57 (1) 236 0488</Link>
                        </li>
                    </ul>
                    </div>
                </div>
                <div
                    className="col-xl-3 col-lg-3 col-md-6 wow fadeInUp"
                    data-wow-delay="300ms"
                >
                    <div className="footer-widget__column footer-widget__contact">
                    <div className="footer-widget__title-box">
                        <h3 className="footer-widget__title">Perú</h3>
                    </div>
                    <ul className="footer-widget__contact-list list-unstyled">
                        <li>
                        <p>Jr. Cruz del Sur 140 - 154, Of. 907, Surco, Lima</p>
                        </li>
                        <li>
                        <Link href="tel:+51981515131">+51 981 515 131</Link>
                        </li>
                        <li>
                        <Link href="tel:+5113685167">+51 1 368 5167</Link>
                        </li>
                    </ul>
                    </div>
                </div>
                <div
                    className="col-xl-3 col-lg-3 col-md-6 wow fadeInUp"
                    data-wow-delay="400ms"
                >
                    <div className="footer-widget__column footer-widget__contact">
                    <div className="footer-widget__title-box">
                        <h3 className="footer-widget__title">USA</h3>
                    </div>
                    <ul className="footer-widget__contact-list list-unstyled">
                        <li>
                        <p>5599 W Crossville Rd Suite 125, Roswell, GA</p>
                        </li>
                        <li>
                        <Link href="tel:+573138535694">+57 313 853 5694</Link>
                        </li>
                    </ul>
                    </div>
                </div>
                </div>
            </div>
            </div>
            <div className="site-footer__bottom">
            <div className="container">
                <div className="site-footer__bottom-inner">
                <p className="site-footer__bottom-text">
                    Copyright © 2025 Kinda. Todos los derechos reservados.
                </p>
                </div>
            </div>
            </div>
        </footer>
        {/*Site Footer End*/}

        </>
    )
}
