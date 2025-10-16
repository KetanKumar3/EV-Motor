import React, { useEffect, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { NavLink, useNavigate, BrowserRouter } from 'react-router-dom';

const MenuIcon = ({ onClick, isOpen }) => (
    <button onClick={onClick} className="text-white focus:outline-none p-2 rounded hover:bg-gray-800 transition duration-150">
        {isOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
        ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
        )}
    </button>
);

const NavContent = ({ handleLogout, isLoggedIn, isMobile, closeMenu }) => (
    <ul className={`flex ${isMobile ? 'flex-col items-center space-y-8 text-2xl' : 'gap-6 lg:gap-10 text-lg lg:text-xl'} font-medium`}>
        <NavLink onClick={isMobile ? closeMenu : null} className={({isActive}) => isActive ? 'text-emerald-500 transition duration-150' : 'text-white hover:text-emerald-300 transition duration-150'} to='/'>Home</NavLink>
        <NavLink onClick={isMobile ? closeMenu : null} className={({isActive}) => isActive ? 'text-emerald-500 transition duration-150' : 'text-white hover:text-emerald-300 transition duration-150'} to='/about'>About</NavLink>
        <NavLink onClick={isMobile ? closeMenu : null} className={({isActive}) => isActive ? 'text-emerald-500 transition duration-150' : 'text-white hover:text-emerald-300 transition duration-150'} to='/popular'>Popular</NavLink>
        <NavLink onClick={isMobile ? closeMenu : null} className={({isActive}) => isActive ? 'text-emerald-500 transition duration-150' : 'text-white hover:text-emerald-300 transition duration-150'} to='/feature'>Featured</NavLink>
        {!isLoggedIn ? (
            <>
            <NavLink onClick={isMobile ? closeMenu : null} className={({isActive}) => isActive ? 'text-emerald-500 transition duration-150' : 'text-white hover:text-emerald-300 transition duration-150'} to='/sign-up'>Sign-up</NavLink>
            <NavLink onClick={isMobile ? closeMenu : null} className={({isActive}) => isActive ? 'text-emerald-500 transition duration-150' : 'text-white hover:text-emerald-300 transition duration-150'} to='/login'>Login</NavLink>
            </>
        ) : (
            <button onClick={() => { handleLogout(); if(isMobile) closeMenu(); }} className='text-red-400 hover:text-red-500 font-medium py-1 px-3 border border-red-400 rounded transition duration-150' >Logout</button>
        )}
    </ul>
);

const Navbar = () => {

    const navigate = useNavigate()
    const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem("evcar") === "true")
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const checkLogin = () => setIsLoggedIn(localStorage.getItem("evcar") === "true")
        window.addEventListener("storage", checkLogin)
        return () => window.removeEventListener("storage", checkLogin)
    }, [])

    const handleLogout = async () => {
        try {
            const res = await fetch("http://localhost:3000/logout", {
                method: "POST",
                credentials: "include",
            });

            const data = await res.json();
            console.log("logout response", data);

            if (res.ok) {
                toast.success(data.msg || "Logout successful!");
                localStorage.removeItem("evcar");

                setTimeout(() => {
                    navigate("/login");
                }, 800);
            } else {
                toast.error(data.msg || "Logout failed!");
            }
        } catch (error) {
            console.error("Logout error:", error);
            toast.error("Something went wrong while logging out!");
        }
    };

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <div className='relative'>
            <div className='flex items-center justify-between text-white p-4 md:px-8 lg:px-20 py-4 border-b border-gray-800 shadow-md'>
                <div className='flex-shrink-0'>
                    <h1 className='text-3xl font-extrabold text-emerald-400'>Ele-Car</h1>
                </div>

                {/* Desktop Menu */}
                <div className='hidden md:flex items-center'>
                    <NavContent handleLogout={handleLogout} isLoggedIn={isLoggedIn} isMobile={false} />
                </div>

                {/* Mobile Menu Button */}
                <div className='md:hidden z-[100]'>
                    <MenuIcon onClick={toggleMenu} isOpen={isMenuOpen} />
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isMenuOpen && (
                <div className='md:hidden fixed inset-0 w-full h-full bg-gray-950 bg-opacity-95 z-50 flex flex-col items-center pt-24 transition-opacity duration-300'>
                    <NavContent handleLogout={handleLogout} isLoggedIn={isLoggedIn} isMobile={true} closeMenu={closeMenu} />
                </div>
            )}
        </div>
    )
}

export default Navbar;
