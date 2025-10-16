import React from 'react'
import car from '../assets/car.png'

const Home = () => {
  return (
    <>
    <div className='text-center text-white space-y-5 py-8 px-4 md:py-12 md:px-8 lg:py-20'>
        <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold'>
            CHOOSE THE BEST <span className='text-emerald-500'>CAR.</span>
        </h1>
        <h2 className='text-2xl sm:text-3xl md:text-4xl font-semibold'>Porsche Mission E</h2>
        <h3 className='text-xl sm:text-2xl font-medium'>⚡Electric Car</h3>
        
        <div className='max-w-xl mx-auto p-4'>
            <img className='w-full h-auto' src={car} alt="Porsche Mission E Electric Car" />
        </div>

        <div className='flex justify-around items-start pt-4 sm:pt-6 md:pt-10 max-w-2xl mx-auto'>
            
            <div className='text-xl sm:text-2xl font-medium space-y-1'>
                <p>⚠️</p>
                <p className='text-3xl sm:text-4xl font-bold'>24°</p>
                <p className='text-sm sm:text-lg'>Temperature</p>
            </div>
            
            <div className='text-xl sm:text-2xl font-medium space-y-1'>
                <p>♾️</p>
                <p className='text-3xl sm:text-4xl font-bold'>874</p>
                <p className='text-sm sm:text-lg'>Mileage</p>
            </div>
            
            <div className='text-xl sm:text-2xl font-medium space-y-1'>
                <p>⚡</p>
                <p className='text-3xl sm:text-4xl font-bold'>94%</p>
                <p className='text-sm sm:text-lg'>Battery</p>
            </div>
        </div>
        
    </div>
    <h2 className='text-center text-sm md:text-md font-medium pb-5'>Created With ❤️ By @KetanKumar</h2>
    </>
  )
}

export default Home