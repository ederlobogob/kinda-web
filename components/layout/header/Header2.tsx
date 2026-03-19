
import Link from "next/link"
import Menu from "../Menu"
import MobileMenu from "../MobileMenu"

export default function Header2({ scroll, handlePopup, handleMobileMenu }) {
    return (
        <>

        <>
        <header className="main-header-two">
            <nav className="main-menu main-menu-two">
            <div className="main-menu-two__wrapper">
                <div className="main-menu-two__wrapper-inner">
                <div className="main-menu-two__left">
                    <div className="main-menu-two__logo">
                    <Link href="/">
                        <img src="assets/images/resources/logo-kinda.png" style={{ height: "40px", width: "auto" }} alt="Kinda" />
                    </Link>
                    </div>
                    <div className="main-menu-two__main-menu-box">
                    <Link onClick={handleMobileMenu} href="#" className="mobile-nav__toggler">
                        <i className="fa fa-bars" />
                    </Link>
                    <Menu/>
                    </div>
                </div>
                <div className="main-menu-two__right">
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
        <div className={`stricky-header stricked-menu main-menu main-menu-two ${scroll ? "stricky-fixed" : ""}`}>
            <div className="sticky-header__content">
                <nav className="main-menu main-menu-two">
            <div className="main-menu-two__wrapper">
                <div className="main-menu-two__wrapper-inner">
                <div className="main-menu-two__left">
                    <div className="main-menu-two__logo">
                    <Link href="/">
                        <img src="assets/images/resources/logo-kinda.png" style={{ height: "40px", width: "auto" }} alt="Kinda" />
                    </Link>
                    </div>
                    <div className="main-menu-two__main-menu-box">
                    <Link onClick={handleMobileMenu} href="#" className="mobile-nav__toggler">
                        <i className="fa fa-bars" />
                    </Link>
                    <Menu/>
                    </div>
                </div>
                <div className="main-menu-two__right">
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
        </>


        <MobileMenu handleMobileMenu={handleMobileMenu} />


        </>
    )
}
