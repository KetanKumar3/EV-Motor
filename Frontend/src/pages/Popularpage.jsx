import React from 'react'
import Navbar from '../components/Navbar'
import Popular from '../components/Popular'

const Popularpage = () => {
  return (
    <div className='min-h-screen bg-gray-950 text-white' style={{backgroundColor:"#0A0A0B"}}>
        <Navbar />
        <Popular />
    </div>
  )
}

export default Popularpage