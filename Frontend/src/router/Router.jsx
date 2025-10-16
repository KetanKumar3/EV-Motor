import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Homepage from '../pages/Homepage'
import Aboutpage from '../pages/Aboutpage'
import Popularpage from '../pages/Popularpage'
import Featuredpage from '../pages/Featuredpage'
import Signup from '../components/Signup'
import Login from '../components/Login'
import ProtectedRoute from '../components/ProtectedRoute'

const Router = () => {

    const router = createBrowserRouter([
        {
            path: '/',
            element: <Homepage />
        },
        {
            path: '/about',
            element: <Aboutpage />
        },
        {
            path: '/popular',
            element: <Popularpage />
        },
        {
            path: '/feature',
            element: <ProtectedRoute>
            <Featuredpage />
            </ProtectedRoute>
        },
        {
            path: '/sign-up',
            element: <Signup />
        },
        {
            path: '/login',
            element: <Login />
        }
    ])
    return (
        <RouterProvider router={router} />
    )
}

export default Router