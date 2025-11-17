import React from 'react';
import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <div className='px-5 lg:py-5 lg:mx-5'>
            <div className="navbar bg-base-100 shadow-sm">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">

                            <Link to="/">Home</Link>
                            <Link to="/my-bookings">My-Bookings</Link>
                            <Link to="/services">Blogs</Link>   {/* New Link */}
                            <Link to="/contact">Contact Us</Link>
                        </ul>
                    </div>
                    <div className='flex items-center gap-0'>
                        <img
                            src="../../image/logo.png"
                            alt="Logo"
                            className='h-[45px] hidden md:block'
                        />
                        <a className="btn btn-ghost lg:text-xl px-0 normal-case">Law.BD</a>
                    </div>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1  gap-5">
                        <p ><Link to="/">Home</Link></p>
                        <p><Link to="/my-bookings">My-Bookings</Link></p>
                        <p><Link to="/blog">Blogs</Link></p>   {/* New Link */}
                        <p><Link to="/contact-us">Contact Us</Link></p>
                    </ul>
                </div>
                <div className="navbar-end">
                    <a className="btn bg-[#0EA106] text-white rounded-3xl">Contact Now</a>
                </div>

            </div>
        </div>
    );
};

export default Navbar;