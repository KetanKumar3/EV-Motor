import React, { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { NavLink, useNavigate, BrowserRouter } from 'react-router-dom';


const Login = () => {

    const navigate = useNavigate()

    const [user,setUser] = useState({
        email:"",
        password:""
    })

    const handleChange = (e) => {
        const {name,value} = e.target
        setUser((prev)=>({...prev,[name]:value}))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        console.log(user)
        const response = await fetch("http://localhost:3000/login",{
            method:"POST",
            headers:{
                'Content-Type':'application/json'
            },
            body:JSON.stringify(user),
            credentials:'include'
        })

        const data = await response.json()

        if(response.ok){
            console.log("frontend data",data)
            toast.success(data.msg);
            localStorage.setItem("evcar",true)
            navigate('/')
        }
    }

    return (

        <div className='min-h-screen flex items-center justify-center p-4 bg-gray-950'>

            <div className='w-full max-w-sm sm:max-w-md p-6 sm:p-8 space-y-6 bg-gray-900 rounded-xl shadow-2xl border border-gray-800'>
                <div className='flex justify-end'>
                <NavLink to="/">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8 text-white cursor-pointer hover:text-emerald-400 transition">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </NavLink>
                </div>

                <h2 className='text-3xl font-bold text-white text-center'>Login Your Account 🚀</h2>

                <form className='space-y-6' onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor='email' className='block text-sm font-medium text-gray-300 mb-1'>
                            Email Address
                        </label>
                        <input
                            type='email'
                            name='email'
                            id='email'
                            placeholder='you@example.com'
                            className='w-full px-4 py-3 border border-gray-700 rounded-lg bg-gray-800 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition duration-150 shadow-inner'
                            value={user.email}
                            onChange={handleChange}
                            required
                        />
                    </div>


                    <div>
                        <label htmlFor='password' className='block text-sm font-medium text-gray-300 mb-1'>
                            Password
                        </label>
                        <input
                            type='password'
                            name='password'
                            id='password'
                            placeholder='••••••••'
                            className='w-full px-4 py-3 border border-gray-700 rounded-lg bg-gray-800 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition duration-150 shadow-inner'
                            value={user.password}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <button
                        type='submit'
                        className='w-full py-3 mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg shadow-lg transition duration-200 ease-in-out transform hover:scale-[1.01] focus:outline-none focus:ring-4 focus:ring-emerald-500 focus:ring-opacity-50'
                    >
                        Login
                    </button>
                </form>


                <p className='text-center text-sm text-gray-400 mt-4'>
                    You are new here?
                    <a href="/sign-up" className='text-emerald-400 hover:text-emerald-300 font-medium ml-1 transition duration-150'>
                        Signup in here.
                    </a>
                </p>

            </div>
        </div>
    );
};


export default Login;