import About from "./Components/About";
import Education from "./Components/Education";
import Experience from "./Components/Experience";
import FeaturedWork from "./Components/FeaturedWork";
import Footer from "./Components/Footer";
import Hero from "./Components/Hero";
import HowIWork from "./Components/HowIWork";
import Navbar from "./Components/Navbar";
import SelectedProjects from "./Components/SelectedProjects";
import Skills from "./Components/Skills";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-black-100">
      <a
        href="#about"
        className="absolute left-4 top-4 z-[60] -translate-y-16 rounded-md bg-white px-3 py-2 text-sm text-black focus:translate-y-0"
      >
        Skip to content
      </a>
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <FeaturedWork />
      <SelectedProjects />
      <Skills />
      <Education />
      <HowIWork />
      <Footer />
    </main>
  );
}
