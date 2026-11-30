import { ArrowUp, ArrowUpRight, CodeXml, Link, Mail } from 'lucide-react'
import React from 'react'

const ContactSection = () => {
    return (
        <section className='bg-stone-900  py-12'>
            <main className='max-w-7xl mx-auto  space-y-3 px-6  grid grid-cols-12 '>
                <div className='col-span-12  lg:col-span-7 space-y-6 flex flex-col justify-center lg:px-10'>
                    <p className='font-medium text-[12px] text-orange-300'>02 / About & Stack WORK</p>
                    <h1 className='text-white font-semibold text-3xl md:text-5xl'>Curious by nature. <br />
                        Full-stack by craft.</h1>
                    <p className='font-light text-stone-200 text-[16px] '>A project, a question, or just a good conversation. <br />
                        Reach out directly — no forms, no fuss.</p>
                </div>

                <div className='col-span-12 lg:col-span-5 '>
                    <a target='_blank' href="mailto:ameerhamza.dev.pk@gmail.com" className='flex items-center justify-between gap-4 py-4 border-b border-stone-600'>
                        <div className='flex  items-center  gap-4'>
                            <Mail className='text-orange-300' />
                            <div className='space-y-1'>
                                <h1 className='text-white text-[16px]'>Email</h1>
                                <p className='text-stone-200 text-[12px]' >ameerhamza.dev.pk@gmail.com</p>
                            </div>
                        </div>
                        <ArrowUpRight size={20} className='text-orange-300' />
                    </a>
                    <a href="https://github.com/Ameer-Hamza-110" target='_blank' className='flex items-center justify-between gap-4 py-4 border-b border-stone-600'>
                        <div className='flex  items-center  gap-4'>
                            <CodeXml className='text-orange-300' />
                            <div className='space-y-1'>
                                <h1 className='text-white text-[16px]'>GitHub</h1>
                                <p className='text-stone-200 text-[12px]' >https://github.com/Ameer-Hamza-110</p>
                            </div>
                        </div>
                        <ArrowUpRight size={20} className='text-orange-300' />
                    </a>
                    <a target='_blank' href="https://www.linkedin.com/in/ameer-hamza-jameel-556717332/" className='flex items-center justify-between gap-4 py-4 '>
                        <div className='flex  items-center  gap-4'>
                            <Link className='text-orange-300' />
                            <div className='space-y-1'>
                                <h1 className='text-white text-[16px]'>LinkedIn</h1>
                                <p className='text-stone-200 text-[12px]' >https://www.linkedin.com/in/ <br/> ameer-hamza-jameel-556717332</p>
                            </div>
                        </div>
                        <ArrowUpRight size={20} className='text-orange-300' />
                    </a>
                </div>
            </main>
        </section>
    )
}

export default ContactSection
