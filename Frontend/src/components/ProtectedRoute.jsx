import React from 'react'
import { Navigate } from 'react-router-dom'

const ProtectedRoute = ({children}) => {
  
  
  const userLoggedin = localStorage.getItem("evcar") === 'true'
  
  if(!userLoggedin){
      return <Navigate to='/sign-up' />
  }

  return children
}

export default ProtectedRoute