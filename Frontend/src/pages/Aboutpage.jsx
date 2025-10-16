import React from 'react'
import Navbar from '../components/Navbar'
import About from '../components/About'
import aboutimg from '../assets/aboutimg.png'

const Aboutpage = () => {
  return (
    <div className='min-h-screen bg-gray-950 text-white' style={{backgroundColor:"#0A0A0B"}}>
        <Navbar />
        <About structure="1" images={aboutimg} text1="Machines With" text2="Future Technology." text3="See the future with high-performance electric cars produced by renowned brands. They feature futuristic builds and designs with new and innovative platforms that last a long time." />
    </div>
  )
}

export default Aboutpage