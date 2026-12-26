
import React from 'react';
import { BsShop } from 'react-icons/bs';
import { storeData } from './Data';

import { FaAngleRight, FaSearch } from 'react-icons/fa';
import { FaShop } from 'react-icons/fa6';
import Card from './Card';
import { X } from 'lucide-react';

const Modal = ({ onClose }) => {
  return (
    <>
      <div className="fixed flex justify-center items-center top-0 left-0 w-full min-h-screen bg-black/50 z-50">
       


        <div className="relative w-[90%] md:w-[60%] bg-white p-5 rounded-md shadow-2xl">
                {/* Close Button */}
        <button
  onClick={() => {
    console.log("Cross clicked");
    onClose();
  }}
  className="absolute top-2 right-2 z-[9999] bg-yellow-400 w-10 h-10 rounded-lg flex items-center justify-center cursor-pointer"
>
  <X size={26} />
</button>


        
          <div className="flex gap-3">
       
            <div className="left w-full">
      

              {/* Search */}
              <div className="order-4 flex w-full items-center gap-3 rounded-md bg-gray-100 p-2 sm:flex-1">
                <FaSearch className="shrink-0 text-gray-500" />

                <input
                  type="text"
                  placeholder="Search By Branches..."
                  className="w-full bg-transparent text-sm text-gray-600 outline-none"
                />
              </div>

              <h1 className='text-3xl font-semibold'>
                All Branches
              </h1>

              {storeData.map((item, index) => {
                return <Card key={item.id} {...item} />
              })}

            </div>

            <div className="right w-full">

              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3389.689633062793!2d70.90803827391635!3d31.833444131610623!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39266f876687375d%3A0x5ce4c2d036803e70!2sLasani%20Pizza%20Time!5e0!3m2!1sen!2s!4v1796983322092!5m2!1sen!2s"
                className="h-full"
                width="100%"
                height="400"
                style={{ border: '0' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              ></iframe>

            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default Modal;
