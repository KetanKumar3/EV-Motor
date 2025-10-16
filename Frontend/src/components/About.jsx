import React from 'react'
import aboutimg from '../assets/aboutimg.png'

const About = ({structure,images,text1,text2,text3}) => {
  return (
    structure == "1" ? (
      <div className='flex flex-col md:flex-row justify-center items-center text-white p-6 md:p-12 lg:px-20 lg:py-20 gap-8'>
        <div className='w-full md:w-1/2 order-2 md:order-1'>
          <img src={images} alt="About Section" className='w-full h-auto' />
        </div>
        <div className='space-y-4 md:space-y-5 w-full md:w-1/2 order-1 md:order-2'>
          <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold'>
            {text1} <br/>
            <span className='text-emerald-500'>{text2}</span>
          </h2>
          <p className='text-base md:text-lg'>{text3}</p>
          <div className='px-5 py-2 bg-blue-500 inline-block rounded cursor-pointer transition duration-300 hover:bg-blue-600'>Know More</div>
        </div>
      </div>
    ) : (
      <div className='flex flex-col md:flex-row justify-center items-center text-white p-6 md:p-12 lg:px-20 lg:py-20 gap-8'>
        <div className='space-y-4 md:space-y-5 w-full md:w-1/2 order-1 md:order-1'>
          <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold'>
            {text1} <br/>
            <span className='text-emerald-500'>{text2}</span>
          </h2>
          <p className='text-base md:text-lg'>{text3}</p>
          <div className='px-5 py-2 bg-blue-500 inline-block rounded cursor-pointer transition duration-300 hover:bg-blue-600'>Know More</div>
        </div>
        <div className='w-full md:w-1/2 order-2 md:order-2'>
          <img src={images} alt="About Section" className='w-full h-auto' />
        </div>
      </div>
    )
  )
}

export default About