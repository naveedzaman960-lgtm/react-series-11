import React from 'react'
import SingleChat from './singleChat';
import { chats } from './Data';



const Screen = () => {
  return (
    <>
 <div className="w-1/2 shadow-2xl rounded-md shadow-gray-400 p-10 mx-auto">
 <h1 className="text-center text-4xl text-green-500">WattsApp</h1>
 {
   chats.map((item)=>{
    return  <SingleChat {...item}/>
    
   })
 }

 </div>
    
    </>

  )
};
export default Screen;