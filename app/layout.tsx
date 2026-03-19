import React from "react"
import "../public/assets/css/zeena.css"
import 'swiper/css'
// import "swiper/css/navigation"
import "swiper/css/pagination"
import 'swiper/css/free-mode';
import { openSans, poppins } from '@/lib/font'
export const metadata = {
    title: 'Kinda — Menos espera, mejor experiencia en salud',
    description: 'Creamos un ecosistema tecnológico que diagnostica, define objetivos y optimiza la atención, mejorando el acceso y la experiencia de los usuarios en tu institución.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="es" className={`${openSans.variable} ${poppins.variable}`}>
            <body>{children}</body>
        </html>
    )
}
