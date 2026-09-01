'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';


const Navbar = () => {
    const correntPath = usePathname();
    const tabs = (
        <>
            <li className={`text-orange-300 hover:text-orange-500 lg:text-[15px] lg:font-bold flex justify-center items-center ${correntPath === '/' ? 'border-2 border-orange-500 text-orange-500 rounded-xl' : ''}`}><Link href={'/'}>Home</Link></li>
            <li className={`text-orange-300 hover:text-orange-500 lg:text-[15px] lg:font-bold flex justify-center items-center ${correntPath === `/foods` ? 'border-2 border-orange-500 text-orange-500 rounded-xl' : ''}`}><Link href={'/foods'}>Foods</Link></li>
            <li className={`text-orange-300 hover:text-orange-500 lg:text-[15px] lg:font-bold flex justify-center items-center ${correntPath === '/orders' ? 'border-2 border-orange-500 text-orange-500 rounded-xl' : ''}`}><Link href={'/orders'}>Orders</Link></li>
            <li className={`text-orange-300 hover:text-orange-500 lg:text-[15px] lg:font-bold flex justify-center items-center ${correntPath === '/about' ? 'border-2 border-orange-500 text-orange-500 rounded-xl' : ''}`}><Link href={'/about'}>About Us</Link></li>
        </>
    );
    const dropdown = (
        <>
            <div className="dropdown absolute top-3 left-0 block sm:hidden md:hidden lg:hidden">
                <div tabIndex={0} role="button" className="btn btn-ghost">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                </div>
                <ul
                    tabIndex={-1}
                    className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                    {tabs}
                </ul>
            </div>
        </>
    );
    return (
        <div className='flex justify-between items-center shadow py-3 px-5 my-5 mx-30 bg-[#ffffff] rounded-3xl relative'>
            <div className='w-[100vh] sm:w-auto md:w-auto lg:w-auto flex justify-center items-center'>
                {dropdown}
                <Link href={'/'} className="select-none bg-transparent border-0 text-[#212E50] text-shadow-[-2px_-2px_0_#ff9800,2px_-2px_0_#ff9800,-2px_2px_0_#ff9800,2px_2px_0_#ff9800] font-bold max-w-sm lg:max-w-6xl leading-[1.3] text-2xl md:text-3xl lg:text-4xl uppercase mb-2">Pooke <span className='text-orange-500 text-shadow-[-2px_-2px_0_#212E50,2px_-2px_0_#212E50,-2px_2px_0_#212E50,2px_2px_0_#212E50]'>Foods</span></Link>
            </div>
            <div className='hidden sm:flex md:flex lg:flex'>
                <ul className='menu menu-horizontal px-1 flex gap-5'>
                    {tabs}
                </ul>
            </div>
            <div className='hidden sm:flex md:flex lg:flex'>
                <a className="btn bg-transparent border-2 rounded-xl border-orange-500 text-orange-500 hover:rounded-2xl hover:border-transparent hover:text-white hover:bg-orange-500 duration-300">Get Start</a>
            </div>
        </div>
    );
};

export default Navbar;