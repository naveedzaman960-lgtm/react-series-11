import React, { useState } from 'react'


const StateBasics = () => {
  
  const [name,setName] = useState ("Salam");

  const handleClick = () =>{
   if ( name == "Salam"){
    setName("W Salam");
   } else {
    setName("Salam");
   }
  };
  return (
   <>
   <div className="text-center">
    <h1 className="text-3xl font-bold ">
      {name}
    </h1>
    <button
     onClick={handleClick}
     className="px-5 my-10 cursor-pointer active:scale-95 py-2 bg-blue-500 text-white rounded-md bg-black hover:black/70">
    change title 
    </button>
   </div>
   
   </>
  );
};

export default StateBasics;