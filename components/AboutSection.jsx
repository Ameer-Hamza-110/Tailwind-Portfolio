import { CodeXml, Database, Server } from 'lucide-react'
import React from 'react'

const AboutSection = () => {
    return (
        <section className='bg-stone-50 py-8 border-t  border-stone-200 '>
            <main className='max-w-7xl mx-auto space-y-3  px-6 grid grid-cols-12'>
                <div className='col-span-12 lg:col-span-5 space-y-4 flex flex-col justify-center lg:px-10'>
                    <p className='font-medium text-[12px] text-orange-700'>02 / About & Stack WORK</p>
                    <h1 className='text-stone-900 font-semibold text-3xl md:text-5xl'>Curious by nature. <br />
                        Full-stack by craft.</h1>
                    <p className='font-light text-stone-600 text-[16px] '>I’m Ameer Hamza, a full-stack developer who connects thoughtful interfaces with the systems behind them.</p>

                    <p className='font-light text-stone-600 text-[16px] '>Right now, I’m rebuilding my Tailwind CSS fluency through this portfolio: layout, responsiveness, and the little details.</p>
                </div>

                <div className='col-span-12 lg:col-span-7 py-4'>
                    <div className='flex flex-col md:items-center md:flex-row gap-2 md:gap-20 border-t border-b border-stone-200 py-4'>
                        <h1 className='text-[16px] text-stone-900 flex gap-2'><CodeXml className='text-orange-700' /> <span>Frontend</span></h1>
                        <div className='flex flex-wrap gap-2 py-2'>
                            <p className='px-2 py-1 text-[12px] bg-stone-100 font-medium text-stone-600 rounded-lg'>HTML / CSS</p>
                            <p className='px-2 py-1  text-[12px] bg-stone-100 font-medium text-stone-600 rounded-lg'>JavaScript / TS</p>
                            <p className='px-2 py-1  text-[12px] bg-stone-100 font-medium text-stone-600 rounded-lg'>React</p>
                            <p className='px-2 py-1  text-[12px] bg-stone-100 font-medium text-stone-600 rounded-lg'>Tailwind CSS</p>
                        </div>
                    </div>
                    <div className='flex flex-col md:items-center md:flex-row gap-2 md:gap-20  border-b border-stone-200 py-4'>
                        <h1 className='text-[16px] text-stone-900 flex gap-2'><Server className='text-orange-700' /> <span>Backend</span></h1>
                        <div className='flex flex-wrap gap-2 py-2'>
                            <p className='px-2 py-1 text-[12px] bg-stone-100 font-medium text-stone-600 rounded-lg'>Nest.js</p>
                            <p className='px-2 py-1  text-[12px] bg-stone-100 font-medium text-stone-600 rounded-lg'>Express</p>
                            <p className='px-2 py-1  text-[12px] bg-stone-100 font-medium text-stone-600 rounded-lg'>REST APIs</p>
                            <p className='px-2 py-1  text-[12px] bg-stone-100 font-medium text-stone-600 rounded-lg'>Authentication</p>
                        </div>
                    </div>
                    <div className='flex flex-col md:items-center md:flex-row gap-2 md:gap-20  border-b border-stone-200 py-4'>
                        <h1 className='text-[16px] text-stone-900 flex gap-2'><Database className='text-orange-700' /> <span>Databases</span></h1>
                        <div className='flex flex-wrap gap-2 py-2'>
                            <p className='px-2 py-1 text-[12px] bg-stone-100 font-medium text-stone-600 rounded-lg'>PostgreSQL</p>
                            <p className='px-2 py-1  text-[12px] bg-stone-100 font-medium text-stone-600 rounded-lg'>MongoDB</p>
                            <p className='px-2 py-1  text-[12px] bg-stone-100 font-medium text-stone-600 rounded-lg'>Prisma</p>
                            <p className='px-2 py-1  text-[12px] bg-stone-100 font-medium text-stone-600 rounded-lg'>Drizzle ORM</p>
                        </div>
                    </div>
                    <div className='flex flex-col md:items-center md:flex-row gap-2 md:gap-20   border-stone-200 py-4'>
                        <h1 className='text-[16px] text-stone-900 flex gap-2'><CodeXml className='text-orange-700' /> <span>Tools</span></h1>
                        <div className='flex flex-wrap gap-2 py-2'>
                            <p className='px-2 py-1 text-[12px] bg-stone-100 font-medium text-stone-600 rounded-lg'>Git / GitHub</p>
                            <p className='px-2 py-1  text-[12px] bg-stone-100 font-medium text-stone-600 rounded-lg'>Postman</p>
                            <p className='px-2 py-1  text-[12px] bg-stone-100 font-medium text-stone-600 rounded-lg'>VS Code</p>
                            <p className='px-2 py-1  text-[12px] bg-stone-100 font-medium text-stone-600 rounded-lg'>Figma</p>
                        </div>
                    </div>

                 
                </div>
            </main>
        </section>
    )
}

export default AboutSection
