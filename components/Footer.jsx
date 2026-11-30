import { ArrowUpRight } from 'lucide-react'
import React from 'react'

const Footer = () => {
    return (
        <section className='py-4'>
            <main className='max-w-7xl mx-auto flex flex-col md:flex-row gap-4 px-6 md:items-center md:justify-between '>
                <p className='font-medium text-[12px] text-stone-600'>© {new Date().getFullYear()} Ameer Hamza</p>
                <p className='font-light text-[12px] text-stone-600'>Simple on purpose.</p>
                <a href='#home' className='flex items-center gap-2'><span className='font-medium text-[12px] text-orange-700 '>Back to top </span> <ArrowUpRight size={16} className='text-orange-700' /></a>
            </main>
        </section>
    )
}

export default Footer
