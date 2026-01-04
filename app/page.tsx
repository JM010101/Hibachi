import Hero from "@/components/Hero";
import Menu from "@/components/Menu";
import Booking from "@/components/Booking";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import ServiceAreas from "@/components/ServiceAreas";
import About from "@/components/About";
import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <>
      <Hero />
      <Menu />
      <Booking />
      <Gallery />
      <Testimonials />
      <ServiceAreas />
      <About />
      <FAQ />
    </>
  );
}

