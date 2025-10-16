import React from 'react'
import image1 from '../assets/Data features.png'
import image2 from '../assets/Car featured 1.png'
import image3 from '../assets/Car featured 2.png'
import image4 from '../assets/Car featured 3.png'
import image5 from '../assets/Car featured 4.png'

const Featured = ({showdata}) => {
  return (
    <div className='p-6 md:p-12 lg:px-20 text-white font-medium'>
        <h2 className='text-center text-2xl md:text-3xl font-bold'>
            Hey {showdata}, How're, <span className='text-emerald-500'>You?</span>
        </h2>
        <h2 className='text-center text-2xl md:text-3xl font-bold mt-2'>Scroll More Features Here.</h2>
        <img className='text-center mx-auto py-8 md:py-10 w-full max-w-lg h-auto' src={image1} alt="Data Features" />
        <h2 className='text-center text-2xl md:text-3xl font-bold'>Featured Luxury Cars</h2>
        <div className='flex flex-col items-center gap-6 py-10 md:py-20 md:flex-row md:justify-around lg:justify-between flex-wrap'>
            <div className='w-full sm:w-1/2 md:w-1/4 p-2'>
                <img src={image2} alt="Featured Car 1" className='w-full h-auto object-cover rounded-lg shadow-lg' />
            </div>
            <div className='w-full sm:w-1/2 md:w-1/4 p-2'>
                <img src={image3} alt="Featured Car 2" className='w-full h-auto object-cover rounded-lg shadow-lg' />
            </div>
            <div className='w-full sm:w-1/2 md:w-1/4 p-2'>
                <img src={image4} alt="Featured Car 3" className='w-full h-auto object-cover rounded-lg shadow-lg' />
            </div>
            <div className='w-full sm:w-1/2 md:w-1/4 p-2'>
                <img src={image5} alt="Featured Car 4" className='w-full h-auto object-cover rounded-lg shadow-lg' />
            </div>
        </div>
    </div>
  )
}

export default Featured