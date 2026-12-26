import React, { useEffect } from 'react'

const Cleanup = () => {
    const [size, setSize] = React.useState(window.innerWidth);


const handlesize = () => {
    setSize(window.innerWidth);
}


useEffect(() => {
    window.addEventListener('resize', handlesize);
    console.log('use effect run ');

  return () => {
    window.removeEventListener('resize', handlesize);
    console.log('cleanup run');
    };
  });
      
  return (
    <>
    
    <div className="text-center">
<h1 className="text-5xl">window size : {size}px</h1>
    </div>
    
    </>
  );
};

export default Cleanup