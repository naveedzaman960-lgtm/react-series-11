import React from 'react'
import { useState } from 'react';
import toast from "react-hot-toast";
import { IoCheckmarkDone, IoCopyOutline } from 'react-icons/io5';

const SingleColor = ({rgb,hex,type}) => {
    const [copy,setCopy] = useState(false);
    const handleCopy = ()=>{
        setCopy(true)
        navigator.clipboard.writeText(`#${hex}`);
        toast.success('Copied Successfully')
        setTimeout (()=>{
          setCopy(false);
        },2000);
    };
  return (
    <div style={{
        backgroundColor : `rgb(${rgb})`,
    }} className={` ${type == 'shade' } p-20 group overflow-hidden rounded-md shadow-2xl relative`}>
        {
            copy ?
       
        <IoCheckmarkDone  className='absolute cursor-pointer top-5 left-5 text-2xl group-hover:translate-y-0 transition-all duration-300  -translate-y-20' /> : <IoCopyOutline onClick={handleCopy}
         className='absolute cursor-pointer top-5 left-5 text-2xl group-hover:translate-y-0 transition-all duration-300  -translate-y-20' /> }
        

        <h2 className="text-xl text-center ">#{hex}</h2>
        
    </div>
  )
}

export default SingleColor;