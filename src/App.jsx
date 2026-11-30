import React from 'react'
import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import WorkSection from '../components/WorkSection'

const App = () => {
  return (
    <>
      <main className='bg-stone-50'>
        <Navbar />

        <section id="home" className="min-h-screen">
          <HeroSection />
        </section>
        <section id="work" className="min-h-screen">
          <WorkSection />
        </section>


      </main>
    </>
  )
}

export default App
