import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero";
import Programs from "../components/sections/Programs";
import About from "../components/sections/About";
import Trainers from "../components/sections/Trainers";
import Testimonials from "../components/sections/Testimonials";
import Membership from "../components/sections/Membership";
import Gallery from "../components/sections/Gallery";
import FAQ from "../components/sections/FAQ";
import Contact from "../components/sections/Contact";
import Footer from "../components/layout/Footer";
import WhatsAppButton from "../components/ui/WhatsAppButton";
import Reveal from "../components/ui/Reveal";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Reveal>
          <Programs />
        </Reveal>
        <Reveal>
          <About />
        </Reveal>
        <Reveal>
          <Trainers />
        </Reveal>
        <Reveal>
          <Testimonials />
        </Reveal>
        <Reveal>
          <Membership />
        </Reveal>
        <Reveal>
          <Gallery />
        </Reveal>
        <Reveal>
          <FAQ />
        </Reveal>
        <Reveal>
          <Contact />
        </Reveal>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
