import MotionEnhancements from "./components/MotionEnhancements"
import Skills from "./components/Skills"
import Organizations from "./components/Organizations"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Experience from "./components/Experience"
import Projects from "./components/Projects"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import Gallery from "./components/Gallery"
import Certifications from "./components/Certifications"
import "./components/Responsive.css"
export default function App() {
  return (
    <>
      <MotionEnhancements />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Organizations />
        <Projects />
        <Certifications />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
