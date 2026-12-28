import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ProjectCarousel from "@/components/ProjectCarousel";
import Skills from "@/components/Skills";
import Courses from "@/components/Courses";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <ProjectCarousel />
        <About />
        <Skills />
        <Courses />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
