import React from 'react'
import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import WorkSection from '../components/WorkSection'
import AboutSection from '../components/AboutSection'
import ContactSection from '../components/ContactSection'
import Footer from '../components/Footer'

const App = () => {
  return (
    <>
      <main className='bg-stone-50'>
        <Navbar />

        <section id="home" >
          <HeroSection />
        </section>

        <section id="work" >
          <WorkSection />
        </section>

        <section id="stack" >
          <AboutSection />
        </section>

        <section id="contact" >
          <ContactSection />
        </section>

        <section id="footer" >
          <Footer />
        </section>

      </main>
    </>
  )
}

export default App
