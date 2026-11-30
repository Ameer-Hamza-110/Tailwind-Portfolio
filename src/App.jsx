import React from 'react'
import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'

const App = () => {
  return (
    <>
      <main className='bg-stone-50'>
        <Navbar />

        <section id="home" className="min-h-screen">
         <HeroSection/>
        </section>


      </main>
    </>
  )
}

export default App
