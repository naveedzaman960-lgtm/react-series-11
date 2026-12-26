import React, { useState } from 'react'
import { FaTrash } from 'react-icons/fa';
import { FaPencil } from 'react-icons/fa6';


const Item = ({name,id,removeData}) => {
 

  return (
    <div className="">
  <div className="p-4 gap-4 flex justify-between  items-center shadow-lg">
    {name}
    
   <div className=" flex gap-2">
     <FaTrash onClick={()=>removeData(id)} className='text-red-500 cursor-pointer hover:scale-95 active:scale-95'/>
    <FaPencil onClick={(()=>setShow(!show))} className='text-blue-500 cursor-pointer hover:scale-95 active:scale-95'/>
   </div>
   </div>
    <form>
        <label className='text-gray-500 font-semibold text-sm'>Name</label>
        <input
       
        placeholder='Enter Name...' type='text' className='w-full p-1 rounded-md border border-gray-800 outline-0'/>
        
        
        <button
       
        className='w-full my-3 text-blue hover:bg-gray-900 active:scale-95 bg-blue-800 p-2 rounded-md '>Update</button>
        
    </form>
   </div>

   
  );
}

export default Item;