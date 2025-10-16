import React from 'react'
import Navbar from '../components/Navbar'
import Home from '../components/Home'

const Homepage = () => {
  return (
    <div className='min-h-screen bg-gray-950 text-white' style={{backgroundColor:"#0A0A0B"}}>
        <Navbar />
        <Home />
    </div>
  )
}

export default Homepage