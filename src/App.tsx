import MotionEnhancements from "./components/MotionEnhancements"
import Skills from "./components/Skills"
import Organizations from "./components/Organizations"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import WhatIDo from "./components/WhatIDo"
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
        <WhatIDo />
        <Skills />
        <Experience />
        <Organizations />
        <Projects />
        <Gallery />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
