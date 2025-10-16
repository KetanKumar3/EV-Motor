import React from 'react'
import image1 from '../assets/Carpopular1.png'
import image2 from '../assets/Carpopular2.png'
import image3 from '../assets/Carpopular3.png'

const Popular = () => {
  return (
    <div className='p-6 md:p-10 lg:px-20'>
        <h2 className='text-white text-center text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight'>
            Choose Your Electric Car<br/> Of The <span className='text-emerald-500'>Porsche Brand.</span>
        </h2>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 py-12 md:py-20'>
            <div className='flex flex-col items-center p-4 bg-gray-900 rounded-xl shadow-lg hover:shadow-emerald-500/30 transition duration-300 transform hover:scale-105'>
                <img src={image1} alt="Porsche Popular Model 1" className='w-full h-auto object-cover rounded-t-lg' />
                <div className='mt-4 text-center'>
                    <h3 className='text-xl font-semibold text-white'>Porsche Model X</h3>
                    <p className='text-sm text-gray-400'>2024 Edition</p>
                </div>
            </div>
            <div className='flex flex-col items-center p-4 bg-gray-900 rounded-xl shadow-lg hover:shadow-emerald-500/30 transition duration-300 transform hover:scale-105'>
                <img src={image2} alt="Porsche Popular Model 2" className='w-full h-auto object-cover rounded-t-lg' />
                 <div className='mt-4 text-center'>
                    <h3 className='text-xl font-semibold text-white'>Porsche Electric GT</h3>
                    <p className='text-sm text-gray-400'>Performance Spec</p>
                </div>
            </div>
            <div className='flex flex-col items-center p-4 bg-gray-900 rounded-xl shadow-lg hover:shadow-emerald-500/30 transition duration-300 transform hover:scale-105'>
                <img src={image3} alt="Porsche Popular Model 3" className='w-full h-auto object-cover rounded-t-lg' />
                 <div className='mt-4 text-center'>
                    <h3 className='text-xl font-semibold text-white'>Porsche Taycan</h3>
                    <p className='text-sm text-gray-400'>Base Model</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Popular