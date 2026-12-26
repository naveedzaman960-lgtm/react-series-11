import React, { useState } from 'react'
import { BiSolidPhoneCall } from 'react-icons/bi';
import { BsPhone } from 'react-icons/bs';
import { FaPhone, FaUser } from 'react-icons/fa'
import { FaShop } from 'react-icons/fa6';
import { FiPhoneCall } from 'react-icons/fi';
import { HiOutlineSquares2X2 } from "react-icons/hi2";

const Sidebar = ({ setShow, show }) => {
  
  return (
   
    
    <div onClick={() => setShow(false)} className={`fixed  top-0 left-0 ${show ? 'visible' : 'invisible'} transition-all duration-100 min-h-screen z-50 w-full bg-black/50`}>
        <div onClick={(e)=>e.stopPropagation()} className={`min-h-screen ${show ? 'translate-x-0' : '-translate-x-full'}  transition-all duration-300 relative bg-white xl:w-[25%] lg:w-[30%] md:w-[35%] w-1/2`}>
        <div className="flex gap-4 mx-4 items-center">
            <div className="w-10 h-10 flex justify-center items-center bg-yellow-500 rounded-full">
                <FaUser/>
               
            </div>
             <div className="">
                    <p>Login to explore</p>
                    <h5 className="font-bold">world of flavors</h5>
                </div>
        </div>
        <button className="px-3 py-2 rounded-xl uppercase border mx-5 my-5 border-black" >Login</button>
        <hr className='border-gray-300'/>
       <ul className="flex gap-5  flex-col mx-5 my-5">
  <li className="flex cursor-pointer rounded-md transition-all hover:bg-gray-100 items-center gap-3 text-2xl">
    <HiOutlineSquares2X2 />
    <h4 className='text-sm font-semibold'>Explore Menu</h4>
  </li>
  <li className="flex cursor-pointer rounded-md transition-all hover:bg-gray-100 items-center gap-3 text-2xl">
    <FaShop />
    <h4 className='text-sm font-semibold'>Branch Locator</h4>
  </li>
</ul>
<hr className='border-gray-300'/>
<ul className="flex gap-5  flex-col mx-5 my-5">
  <li className="flex cursor-pointer rounded-md transition-all hover:bg-gray-100 items-center gap-3 text-2xl">
    
    <h4 className='text-sm font-semibold'>Blog</h4>
  </li>
  <li className="flex cursor-pointer rounded-md transition-all hover:bg-gray-100 items-center gap-3 text-2xl">
   
    <h4 className='text-sm font-semibold'>Privacy Policy</h4>
  </li>
</ul>
                <div className="p3 mt-auto absolute bottom-0 w-full bg-yellow-400 flex justify-center text-center text-center"> 
                  <img src="https://cheezybites.pk/logo-og.png" alt="Logo" className='w-10 ' />
                  <h3 className="text-xl text-sm font-semibold text-center my-5"> Chezious Hotline</h3>
                  <FiPhoneCall className=' my-5'/>
                </div>
                
        
        </div>
     </div>
 
     
    
  );
}; 

export default Sidebar;