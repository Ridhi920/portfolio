import { useState } from 'react'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import { WavyDown, CurveLeft, DashedRight, CurveRight, DashedDown } from './components/SectionLine'

export default function App() {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className="min-h-screen bg-[#08080f] text-slate-100 overflow-x-hidden">
      <Loader onDone={() => setLoaded(true)} />

      {loaded && (
        <div className="relative">
          <Navbar />
          <Hero />
          <WavyDown />
          <About />
          <CurveLeft />
          <Experience />
          <DashedRight />
          <Skills />
          <CurveRight />
          <Projects />
          <DashedDown />
          <Contact />
        </div>
      )}
    </div>
  )
}
