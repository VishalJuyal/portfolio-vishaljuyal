import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Motion from "./components/Motion";
import ScrollProgress from "./components/ScrollProgress";
import Background from "./components/Background";

export default function Home() {
  return (
    <Motion>
      <ScrollProgress />
      <div className="relative overflow-x-clip bg-black text-white">
        <Background />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <Portfolio />
          <About />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </Motion>
  );
}
