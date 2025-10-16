import React from 'react'
import Navbar from '../components/Navbar'
import Featured from '../components/Featured'
import About from '../components/About'
import carimage from '../assets/subscribe 1.png'
import { useEffect } from 'react'
import toast from 'react-hot-toast'
import { useState } from 'react'

const Featuredpage = () => {

  const [showdata,setShowdata] = useState("")

  const FeaturedRequest = async () => {
    const response = await fetch("http://localhost:3000/feature",{
      method:"GET",
      headers:{
        'Content-Type':'application/json'
      },
      credentials:'include'
    })

    const data = await response.json()

    if(response.ok){
      // toast.success(data.msg)
      setShowdata(data.userfind)
    }
  }

  useEffect(()=>{
     FeaturedRequest()
  },[])

  return (
    <div style={{backgroundColor:"#0A0A0B"}}>
        <Navbar />
        <Featured showdata={showdata} />
        <About images={carimage} text1="Do you want to" text2="Receive special offer." text3="Be the first to receive all the information about our products and new cars by email by subscribing to our mailing list." />

    </div>
  )
}

export default Featuredpage