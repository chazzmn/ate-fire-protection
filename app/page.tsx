import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Manufacturer from "@/components/Manufacturer";
import WhyATE from "@/components/WhyATE";
import Compliance from "@/components/Compliance";
import Work from "@/components/Work";
import Reviews from "@/components/Reviews";
import ServiceAreas from "@/components/ServiceAreas";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Manufacturer />
        <WhyATE />
        <Compliance />
        <Work />
        <Reviews />
        <ServiceAreas />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
