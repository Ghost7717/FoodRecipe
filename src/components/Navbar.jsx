import React from 'react'
import { NavLink } from 'react-router-dom'
import { useState } from 'react';
import { IoIosMenu } from "react-icons/io";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <>
      <nav className='bg-red-800 fixed w-full'>
        <div className='h-12 flex justify-between items-center p-4'>
          <div className='logo'>
              <img className='relative h-10' src="25.png" alt="" />
          </div>
          <div className="hidden sm:block space-x-4 text-white ">
              <NavLink to={`/`}>Home</NavLink>
              <NavLink to={`/About`}>About</NavLink>
              <NavLink to={`/Contact`}>Contact Us</NavLink>
          </div>
          <button className='block sm:hidden text-3xl' onClick={()=>{setIsOpen(!isOpen)}}><IoIosMenu /></button>
        </div>
        <div className={`${isOpen? "block" : "hidden"} sm:hidden space-x-4 text-white px-5 space-y-1.5 pb-2.5`}>
              <NavLink className={"block"} to={`/`}>Home</NavLink>
              <NavLink className={"block"} to={`/About`}>About</NavLink>
              <NavLink className={"block"} to={`/Contact`}>Contact Us</NavLink>
        </div>
      </nav>
    </>
  )
}

export default Navbar
