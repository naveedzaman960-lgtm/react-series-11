import React, { useState } from 'react'
import toast from 'react-hot-toast';
import Item from './Item';

const inputs = () => {
  const [name,setName] = useState('');
  const[error, setError] = useState(false);
  const[success, setSuccess] = useState(false);
  const [data,setData] = useState([]);

const removeData =(clickID)=>{
  let newData = data.filter((item,index)=>{
    return item.id != clickID;
});
setData(newData);
};

const handleInput =(e) =>{
    e.preventDefault();
    if(!name){
      setError(true);
      setSuccess(false);
      toast.error('plz enter the value');
    }else{
      setSuccess(true);
     setError(false);
     
     toast.success('value picked successfullly');
     setName('');

     setData([...data,{name,id:Date.now()}]);
    }
    setTimeout(() => { setSuccess(false)
      setError(false)
      
    }, 3000);
      

  };
  return (
    <>
    <div className="w-1/2 p-5 rounded-md shadow-2xl shadow-gray-500 mx-auto">
    <form>
        <label className='text-gray-500 font-semibold text-sm'>Name</label>
        <input
        value={name} 
        onChange={(e)=>setName(e.target.value)}
        placeholder='Enter Name...' type='text' className='w-full p-3 rounded-md border border-gray-400 outline-0'/>
        {error &&(<p className="text-red-500 text-sm text-semibold">Please enter a value</p>)}
        {success &&(<p className="text-green-500 text-sm text-semibold"> Value Added Successfully</p>)}
        
        <button
       
        onClick={handleInput} className='w-full my-3 text-white hover:bg-gray-900 active:scale-95 bg-gray-800 p-2 rounded-md '>Add</button>
        
    </form>
    </div>
    <div className="grid gap-4 container mx-auto grid-cols-4">
      {
        data.map((item,index)=>{
          return <Item name={item.name} id={item.id} key={item.id} removeData={removeData} />
        })
      }
    </div>
    
    </>
  );
};

export default inputs;