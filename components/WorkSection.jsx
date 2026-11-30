import React from 'react'

const WorkSection = () => {
    return (
        <section className='bg-stone-50 py-8'>
            <main className='max-w-7xl mx-auto  space-y-3 md:space-y-4 px-6 '>
                <p className='font-medium text-[12px] text-orange-700'>01 / SELECTED WORK</p>
                <h1 className='text-stone-900 font-semibold text-3xl md:text-5xl'>Selected work, <br />
                    not just screenshots.</h1>
                <p className='font-normal text-stone-600 text-[16px] mb-7'>Two concept explorations. Space for your next real-world project.</p>

                <a href='https://shopnest-pern-by-hamza.netlify.app/' target='_blank' className='grid grid-cols-12 bg-white border focus:outline-none border-stone-200 rounded-xl'>

                    {/* Left section */}
                    <div className='col-span-12 md:col-span-4'>
                        <img src="/ShopNest Dark Workspace Mockup.png" alt="Project 1" className='rounded-t-xl  md:rounded-t-none md:rounded-l-xl w-full h-64 md:h-full object-cover' />
                    </div>

                    {/* Right section */}
                    <div className='col-span-12 md:col-span-8 px-4 md:px-8 py-6 space-y-2 md:space-y-4 md:flex flex-col justify-center'>
                        <p className='text-stone-600 font-medium text-[12px]'>01 / E-COMMERCE</p>
                        <h1 className='text-stone-900 font-semibold text-2xl md:text-3xl'>ShopNest – E-Commerce Platform</h1>
                        <h3 className='text-stone-800 font-medium text-lg'>Online Shopping & Store Management</h3>
                        <p className='text-sm text-stone-600'>A full-stack e-commerce platform with shopping, orders, and admin management.</p>
                        <div className='flex flex-wrap gap-2 py-2'>
                            <p className='px-2 py-1 text-[12px] bg-stone-100 font-medium text-stone-600 rounded-lg'>PostgreSQL</p>
                            <p className='px-2 py-1  text-[12px] bg-stone-100 font-medium text-stone-600 rounded-lg'>Drizzle ORM</p>
                            <p className='px-2 py-1  text-[12px] bg-stone-100 font-medium text-stone-600 rounded-lg'>React.js</p>
                            <p className='px-2 py-1  text-[12px] bg-stone-100 font-medium text-stone-600 rounded-lg'>Express.js</p>
                            <p className='px-2 py-1  text-[12px] bg-stone-100 font-medium text-stone-600 rounded-lg'>Cloudinary</p>
                        </div>
                        <p className='text-orange-700 font-medium text-[12px]'>CONCEPT SHOWCASE</p>

                    </div>

                </a>

                <a href='https://mern-portfolio-by-hamza.netlify.app/' target='_blank' className='grid grid-cols-12 bg-white border focus:outline-none border-stone-200 rounded-xl'>

                    {/* Left section */}
                    <div className='col-span-12 order-1 md:order-2 md:col-span-4'>
                        <img src="/Modern MERN Portfolio Desk Setup.png" alt="Project 1" className='rounded-t-xl  md:rounded-t-none md:rounded-r-xl w-full h-64 md:h-full object-cover'  />
                    </div>

                    {/* Right section */}
                    <div className='col-span-12 order-2 md:order-1 md:col-span-8 px-4 md:px-8 py-6 space-y-2 md:space-y-4 md:flex flex-col justify-center'>
                        <p className='text-stone-600 font-medium text-[12px]'>01 / Portfolio</p>
                        <h1 className='text-stone-900 font-semibold text-2xl md:text-3xl'>MERN Portfolio</h1>
                        <h3 className='text-stone-800 font-medium text-lg'>Authentication & Project Management</h3>
                        <p className='text-sm text-stone-600'>A portfolio platform with secure authentication and project management.</p>
                        <div className='flex flex-wrap gap-2 py-2'>
                            <p className='px-2 py-1 text-[12px] bg-stone-100 font-medium text-stone-600 rounded-lg'>Express</p>
                            <p className='px-2 py-1  text-[12px] bg-stone-100 font-medium text-stone-600 rounded-lg'>MongoDB</p>
                            <p className='px-2 py-1  text-[12px] bg-stone-100 font-medium text-stone-600 rounded-lg'>React</p>
                            <p className='px-2 py-1  text-[12px] bg-stone-100 font-medium text-stone-600 rounded-lg'>JWT Authentication</p>
                        </div>
                        <p className='text-orange-700 font-medium text-[12px]'>CONCEPT SHOWCASE</p>

                    </div>

                </a>
            </main>
        </section>
    )
}

export default WorkSection
