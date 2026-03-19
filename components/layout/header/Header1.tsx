import Link from "next/link"
import Menu from "../Menu"
import MobileMenu from "../MobileMenu"

export default function Header1({ scroll, handleMobileMenu, handlePopup }) {
    return (
        <>

        <header className="main-header">
            <nav className="main-menu">
            <div className="main-menu__wrapper">
                <div className="main-menu__wrapper-inner">
                <div className="main-menu__left">
                    <div className="main-menu__logo">
                    <Link href="/">
                        <img src="assets/images/resources/logo-kinda.png" alt="Kinda" style={{ height: "40px", width: "auto" }} />
                    </Link>
                    </div>
                    <div className="main-menu__main-menu-box">
                    <Link onClick={handleMobileMenu} href="#" className="mobile-nav__toggler">
                        <i className="fa fa-bars" />
                    </Link>
                    <Menu/>
                    </div>
                </div>
                <div className="main-menu__right">
                    <div className="main-menu__btn-box">
                    <Link href="contact" className="main-menu__btn">
                        Agenda tu demo <i className="fas fa-plus" />
                    </Link>
                    </div>
                </div>
                </div>
            </div>
            </nav>
        </header>
        <div className={`stricky-header stricked-menu main-menu ${scroll ? "stricky-fixed" : ""}`}>
            <div className="sticky-header__content">
                <nav className="main-menu">
            <div className="main-menu__wrapper">
                <div className="main-menu__wrapper-inner">
                <div className="main-menu__left">
                    <div className="main-menu__logo">
                    <Link href="/">
                        <img src="assets/images/resources/logo-kinda.png" alt="Kinda" style={{ height: "40px", width: "auto" }} />
                    </Link>
                    </div>
                    <div className="main-menu__main-menu-box">
                    <Link href="#" className="mobile-nav__toggler">
                        <i className="fa fa-bars" />
                    </Link>
                    <Menu/>
                    </div>
                </div>
                <div className="main-menu__right">
                    <div className="main-menu__btn-box">
                    <Link href="contact" className="main-menu__btn">
                        Agenda tu demo <i className="fas fa-plus" />
                    </Link>
                    </div>
                </div>
                </div>
            </div>
            </nav>
            </div>
        </div>
        {/* /.stricky-header */}

        <MobileMenu handleMobileMenu={handleMobileMenu} />

        </>
    )
}
