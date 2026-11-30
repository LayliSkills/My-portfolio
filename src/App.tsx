import { motion, useScroll, useSpring } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Journey from "./components/Journey";
import Layli from "./components/Layli";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <>
      <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-jade" />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Journey />
        <Layli />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
