import Link from "next/link";

export default function Menu() {
  return (
    <>
      <ul className="main-menu__list">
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
    </>
  );
}
