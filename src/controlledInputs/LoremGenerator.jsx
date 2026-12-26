import React, { useState } from 'react'
import { data } from './loremData';

const LoremGenerator = () => {
const [number,setNumber] = useState('');
const [lorems,setLorems] = useState([ ]);   
const [error,setError] = useState(false);
const [message,setMessage] = useState('')

const handleGenerate =(e)=>{
    e.preventDefault();

    if (number ===  '' || number <=0){
        setError(true);
        setLorems([]);
        setMessage('number should be greater than 0');
    }else if (number > 10){

        let paras = []
        for(let i=0;i<number;i++){
            paras.push(data[0]);
        }
            setLorems(paras);
    } 
    else{
        setError(false);

    let newData = data.slice(0,number);
    setLorems(newData);
    }
};



  return (
    <>
    <form className=" p-5 w-1/2 shadow-lg shadow-gray-500 mx-auto my-10 rounded-md ">
   <label htmlFor='number' className="text-gray-500 font-semibold text-sm">Number</label>

   <input 
   id='number'
   name='number'
   value={number}
   onChange={(e)=>setNumber(e.target.value)}
    type="number"
    className="rounded-md focus:border-green-500  outline-0  p-2 w-full my-2 border border-gray-300"
    placeholder='e.g 5' />
   {
    error ? ( <p className="text-red-500 mb-1 font-semibold text-sm">
      {message}
    </p>) : (
        ''
    )
   }

    <button onClick={handleGenerate} className="w-full bg-gray-800 my-1 p-2 rounded-md text-white">Generate</button>
    </form>

    <div className="container mx-auto">
        {
            lorems.map((item,index)=>{
                return <p className='text-gray-500 text-center'>{item}</p>
            })
        }
    </div>
   
    </>
  );
};

export default LoremGenerator;