import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

const sectionVariant = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

function App() {
  return (
    <div className="font-sans bg-[#0a1a3a] overflow-x-hidden">
      <Navbar />

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <Hero />
      </motion.div>

      {[
        <About key="about" />,
        <Skills key="skills" />,
        <Projects key="projects" />,
        <Contact key="contact" />,
      ].map((Component, i) => (
        <motion.div
          key={i}
          variants={sectionVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {Component}
        </motion.div>
      ))}
    </div>
  );
}

export default App;
