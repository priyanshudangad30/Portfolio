import About from './sections/About'
import Navbar from './component/Navbar'
import Home from './sections/Home'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Testimonials from './sections/Testimonials'
import Contact from './sections/Contact'
import Bottom from './sections/Bottom'
import ParticlesBackground from './component/ParticlesBackground'
import CustomCursor from './component/CustomCursor'
import React from 'react'
import IntroAnimation from './component/IntroAnimation'

export default function App() {
  const [introDone , setIntroDone]=React.useState(false);
  return (
    <>
    {!introDone && <IntroAnimation onFinish={()=> setIntroDone(true)}/>}

      {introDone && (
    <div className="bg-black">
      <CustomCursor/>
      {/* <ParticlesBackground/> */}
      <Navbar/>
      <Home/>
      <About/>
      <Skills/>
      <Projects/>
      <Testimonials/>
      <Contact/>
      <Bottom/>
    </div>
    )}
    </>
  )
}