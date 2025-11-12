import GrainOverlay from "./components/GrainOverlay";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Team from "./components/Team";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function App() {
  return (
    <main className="bg-white text-black font-sans">
      <GrainOverlay />
      <Navbar />
      <Hero />
      <About />
      <Team />
      <Projects />
      <Contact />
    </main>
  );
}
