import Navbar from "@/components/Navbar";
import gsap from "@/lib/gsap";
import Hero from "@/components/Hero";
import Drinks from "@/components/Drinks";
import About from "@/components/About";
import HorizontalSection from "@/components/HorizontalSection";
import Contact from "@/components/Contact";

const Homepage = () => {

  return (
    <main>
      <Navbar />
      <Hero />
      <Drinks />
      <About />
      <HorizontalSection />
      <Contact />
    </main>
  )
}

export default Homepage