import React from 'react'
import { BsShop } from 'react-icons/bs';
import { FaAngleRight } from 'react-icons/fa';
import { X } from "lucide-react";



const Card = ({name, address, timing, status, distance}) => { 
  return (
    <>
     <div className="w-full max-w-[780px] bg-[#fffbeb] border-b border-gray-200 px-3 py-5 flex items-center gap-5">
  {/* Store Icon */}
  <div className="w-[66px] h-[66px] shrink-0 rounded-full bg-[#ffdb00] flex items-center justify-center">
    <BsShop className='text-[24px] text-[#111827]' />
  </div>

  {/* Market Details */}
  <div className="flex-1 min-w-0">
    <h2 className="text-[14px] leading-9 font-bold text-[#1c1c1c]">
      {name}
    </h2>

    <p className="text-sm leading-4 text-gray-500">
      {address}
    </p>

    <p className="text-[12px] leading-4 font-bold text-[#171717]">
      {timing}
    </p>

    <div className="flex items-center gap-3 flex-wrap">
      <span className={`text-[14px] font-bold text-green-700 ${status == 'Closed'? 'text-red-500' : 'text-green-700'}`}>
        {status}
      </span>
      <span className="text-[12px] text-gray-400">
        {distance} 
      </span>
    </div>
  </div>

  {/* Arrow */}
  <div className="shrink-0 text-[#f56624]">
   <FaAngleRight  className="text-[24px]" />
  </div>

</div>



    
    </>
    
  );
};

export default Card;