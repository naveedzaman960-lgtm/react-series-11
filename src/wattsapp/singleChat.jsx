import React from 'react'

const SingleChat = ({image,name,messagecount,time,message}) => {
  return (
    <>
    <div className="flex items-center justify-between shadow-2xl my-3 p-3 rounded-md shadow-gray-400">
        <div className="flex gap-3 items-center">
            <img  src={image} className="w-15 h-15 rounded-full border border-green-500" />

            <div className=''>
                <h2>{name}</h2>
                <p className="text-gray-500">{message}</p>
            </div>
             </div>
             <div className="">
                <p className="text-green-500 text-sm">
                    {time}
                </p>
                <div className="h-5 w-5 text-white text-center font-bold text-sm bg-green-500 rounded-full ms-lg-auto">
                    {messagecount}
                </div>
                
                </div>   
    </div>
    </>
  );
};

export default SingleChat;