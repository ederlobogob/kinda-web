import Layout from "@/components/layout/Layout"
import Banner from "@/components/sections/home1/Banner"
import About from "@/components/sections/home1/About"
import Working from "@/components/sections/home1/Working"
import Feature from "@/components/sections/home1/Feature"
import Cta from "@/components/sections/home1/Cta"
import Team from "@/components/sections/home1/Team"
import Video from "@/components/sections/home1/Video"
import Testimonial from "@/components/sections/home1/Testimonial"

export default function Home() {

    return (
        <>
            <Layout headerStyle={1} footerStyle={1}>
                <Banner />
                <Feature />
                <About />
                <Working />
                <Cta />
                <Team />
                <Video />
                <Testimonial />
            </Layout>

        </>
    )
}
