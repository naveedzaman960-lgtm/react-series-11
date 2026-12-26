import React, { useState } from 'react'

const Counter = () => {
    const [count,setCount] = useState(0);

    const handleCount = (e)=>{
        if (e.target.innerHTML == "Decrease"){
          setCount(count - 1);
        }else if (e.target.innerHTML == "Reset"){
            setCount(0);
        }else{
            setCount(count + 1);
        }
    };
  return (
    <>
    <div className="text-center">
        <h1 className={`text-9xl ${ count == 0 ? 'text-yellow-400' :count > 0 ? 'text-green-500' : "text-red-500"}`}> {count}
        </h1>
        <buttun onClick={handleCount} className="text-white cursor-pointer mx-2 rounded-md justify-center gap-3 active-scale-95 py-2 px-2 rounded-md bg-red-500 hover:bg-green-700 active:scale-95 transition-all"> 
            Decrease
        </buttun>
        <buttun onClick={handleCount} className="text-white cursor-pointer mx-2 rounded-md justify-center gap-3 active-scale-95 py-2 px-2 rounded-md bg-yellow-500 hover:bg-green-700 active:scale-95 transition-all"> 
            Reset
        </buttun>
        <buttun onClick={handleCount} className="text-white cursor-pointer mx-2 rounded-md justify-center gap-3 active-scale-95 py-2 px-2 rounded-md bg-green-500 hover:bg-green-700 active:scale-95 transition-all"> 
            Increase
        </buttun>
        

    </div>
    </>
  );
};

export default Counter;