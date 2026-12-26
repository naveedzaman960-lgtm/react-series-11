import React from 'react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import Values from 'values.js';
import SingleColor from './SingleColor';

const Generator = () => {
const [color,Setcolor] = useState ('');
const [error,Seterror] = useState('false');
const [list,setList] = useState(new Values('green').all(1.0));



const handleColor = (e)=>{
  e.preventDefault();

try{
   const myColors = new Values(color).all(1.0);
   setList(myColors);
  console.log(myColors);
  Seterror(false);

}catch(error)
{
toast.error('Invalid Color');
Seterror(true);
}

setTimeout(()=>{
Seterror(false);
}, 3000)
Setcolor("");





};



  return (
  <>
    <form className=" p-5 w-1/2 shadow-lg shadow-gray-500 mx-auto my-10 rounded-md ">
   <label htmlFor='number' className="text-gray-500 font-semibold text-sm">Number</label>
   <input
   id='number'
   name='number' 
   value={color}
   onChange={(e)=>Setcolor(e.target.value)}
   
    type="text"
    className={ `  p-2 ${error && 'border-red-500'} rounded-md focus:border-green-500  outline-0  w-full my-2 border border-gray-300`}
    placeholder='e.g green' />

    {
      error && <p className="text-sm text-red-500 font-semibold">
        Invalid Color
      </p>
    }


     <button
     style={{
      backgroundColor :  color && color,

     }}
      onClick={handleColor} className="w-full bg-gray-800 my-1 p-2 rounded-md text-white">Generate</button>
     </form>
     <div className="grid mx-auto container grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {
        list.map((item,index)=>{
          return <SingleColor {...item} hex={item.hex} key={index}/>
        })
      }
     </div>

    </>
  );
};

export default Generator;