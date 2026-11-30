import { ArrowRight, ArrowUpRight, CodeXml, Database, Server } from 'lucide-react';
import React from 'react'


const HeroSection = () => {
    return (
        <section className='bg-stone-50'>
            <main className='grid grid-cols-12 container mx-auto  py-8 px-6'>
                {/* Left Side */}
                <div className='col-span-12 md:col-span-7 flex flex-col justify-center'>
                    <h3 className='text-xs sm:text-sm text-stone-600 font-medium mb-4 md:mb-6'>AMEER HAMZA / FULL-STACK DEVELOPER</h3>

                    <h1 className='text-4xl sm:text-5xl font-bold text-stone-900 mb-4 md:mb-6'>From pixel <br /> to <span className='text-orange-700'> possibility. </span></h1>

                    <p className='text-[16px] font-light lg:text-lg text-stone-600  mb-4 md:mb-6'>I build web experiences from interface to database. Thoughtful on the outside. Solid underneath.</p>

                    <div className='flex  items-left gap-4'>
                        <a href='#work' className='flex gap-2 bg-stone-900 text-white px-3 py-2 sm:px-4 sm:py-3 rounded-lg text-sm'>View my work <ArrowRight size={20} /></a>

                        <a href='#stack' className='flex gap-2 text-orange-700 px-3 py-2 sm:px-4 sm:py-3 rounded-lg text-sm'>About Me <ArrowUpRight size={20} /></a>
                    </div>
                </div>

                {/* Right Side */}
                <div className='col-span-12 md:col-span-5 flex justify-start md:justify-center py-8'>
                    <div className='flex  flex-col justify-center border border-stone-200 rounded-lg bg-white w-sm sm:w-sm '>
                        <img src="/Workspace · generated editorial image@2x.png" alt="Hero Image" className='w-full rounded-t-lg' />
                        <div className='flex py-4 px-4 gap-2 text-sm text-stone-600'><CodeXml className='text-orange-700' size={20} /> <span>Build simply. Think deeply.</span></div>
                    </div>
                </div>
            </main>
            <div className='bg-orange-50 mb-2 flex px-4 md:px-8 py-4 flex-col md:flex-row  md:justify-between '>
                <div className='px-4 md:mb-0 mb-2 flex gap-4 '>
                    <span className='flex items-center gap-2 text-sm text-stone-900'><CodeXml className='text-orange-700' size={16} /> Interfaces</span>
                    <span className='flex items-center gap-2 text-sm text-stone-900'><Server className='text-orange-700' size={16} /> APIs</span>
                    <span className='flex items-center gap-2 text-sm text-stone-900'><Database className='text-orange-700' size={16} /> Data</span>
                </div>

                <h1 className='text-stone-600 px-4   text-sm '>Revisiting Tailwind CSS</h1>
            </div>
        </section>
    )
}

export default HeroSection;