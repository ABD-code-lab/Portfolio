import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollTop from './components/ScrollTop'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Contact from './sections/Contact'
import './sections/sections.css'
import './App.css'

export default function App() {
  return (
    <>
      {/* Animated background layers */}
      <div className="aurora">
        <div className="aurora-blob" />
      </div>
      <div className="grid-overlay" />

      <Cursor />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <Footer />
      <ScrollTop />
    </>
  )
}
