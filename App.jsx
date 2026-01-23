import Navbar from "./components/Navbar.jsx"
import Hero from "./components/Hero.jsx"
import About from "./components/About.jsx"
import Skills from "./components/Skills.jsx"
import Projects from "./components/Projects.jsx"
import Experience from "./components/Experience.jsx"
import Education from "./components/Education.jsx"
import Certificates from "./components/Certificates.jsx"
import Footer from "./components/Footer"
import Background from "./components/Background"

import "./App.css"

function App() {
  return (
    <>
    <Background />

      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Certificates />
      <Footer />
    </>
  )
}

export default App
