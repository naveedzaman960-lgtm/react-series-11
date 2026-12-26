
import React, { useState } from 'react';

import {
  BsCart,
  BsPerson,
  BsSend,
  BsShop
} from 'react-icons/bs';

import {
  FaChevronRight,
  FaSearch
} from 'react-icons/fa';

import { FaLocationDot } from 'react-icons/fa6';
import { MdOutlineFilterList } from "react-icons/md";

import Sidebar from './Sidebar';
import Modal from './Modal';

const Navbar = () => {


const [show, setShow] = useState(false);
const [showModal, setShowModal] = useState(false);
  return (
    <>

      <header className="w-full bg-white shadow-sm">

        <div className="mx-auto flex max-w-screen-2xl flex-wrap items-center gap-3 p-3 lg:flex-nowrap lg:gap-4">

          {/* Menu + Logo */}
          <div className="flex items-center gap-3 order-1">

           <MdOutlineFilterList
  onClick={() => setShow(true)}
  className="text-3xl text-orange-500 shrink-0 cursor-pointer"
/>

            <img
              src="https://cheezious.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FmainLogo.c4a33b22.png&w=1200&q=75"
              className="w-24 sm:w-28 lg:w-32"
              alt="Cheezious"
            />

          </div>

          {/* Cart + Login */}
          <div className="order-2 ml-auto flex items-center gap-2 lg:order-5 lg:ml-0">

            <button className="flex items-center gap-2 rounded-md bg-yellow-300 p-2">
              <BsCart />
              <span className="hidden font-semibold sm:inline">Cart</span>
            </button>

            <button className="flex items-center gap-2 rounded-md bg-yellow-300 p-2">
              <BsPerson />
              <span className="hidden font-semibold sm:inline">Login</span>
            </button>

          </div>

        {/* Delivery / Pickup toggle */}
<div className="order-3 flex w-full sm:w-auto shrink-0">

  
  
   {/* Delivery / Pickup toggle */}
<div className="order-3 flex w-full sm:w-auto shrink-0">

  {/* Delivery */}
  <button className="z-10 flex items-center justify-center gap-2 rounded-md bg-yellow-300 p-2 uppercase whitespace-nowrap">
    <FaLocationDot />
    <span className="font-bold">Delivery</span>
  </button>

  {/* Pickup */}
  <button
    onClick={() => setShowModal(true)}
    className="-ml-1 flex items-center justify-center gap-2 rounded-r-md border border-gray-300 bg-gray-100 p-2 uppercase text-gray-600 whitespace-nowrap"
  >
    <BsShop />
    <span className="font-semibold">Pickup</span>
  </button>

</div>
          {/* Search */}
          <div className="order-4 flex w-full items-center gap-3 rounded-md bg-gray-100 p-2 sm:flex-1 lg:max-w-md">

            <FaSearch className="shrink-0 text-gray-500" />

            <input
              type="text"
              placeholder="Search for items..."
              className="w-full bg-transparent text-sm text-gray-600 outline-none"
            />

          </div>

          {/* Delivery Address */}
          <div className="order-4 flex w-full items-center gap-3 rounded-md bg-gray-100 p-2 sm:w-auto sm:flex-1 lg:max-w-xs">

            <BsSend className="shrink-0 text-gray-500" />

            <input
              type="text"
              placeholder="Enter the delivery..."
              className="w-full bg-transparent text-sm text-gray-600 outline-none"
            />

            <FaChevronRight className="shrink-0 text-gray-500" />

          </div>
          </div>

        </div>

      </header>

     {/* Sidebar */}
<Sidebar setShow={setShow} show={show} />

{/* Modal */}
{showModal && (
  <Modal onClose={() => setShowModal(false)} />
)}
    </>
  );
};

export default Navbar;
