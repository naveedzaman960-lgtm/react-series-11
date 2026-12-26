
import React, { useState } from 'react';


import Screen from './wattsapp/Screen';
import StateBasics from './hooks/useState/StateBasics';
import Counter from './hooks/useState/Counter';
import Conditions from './shortCircuits/Conditions';
import Navbar from './hooks/useState/Cheezious/Navbar';

import Modal from './hooks/useState/Cheezious/Modal';
import EffectBasics from './hooks/useEffect/EffectBasics';
import Cleanup from './hooks/useEffect/Cleanup';
import Api from './apis/Api';
import SingleChat from './wattsapp/singleChat';
import SingleUser from './apis/SingleUser';
import Inputs from './controlledinputs/inputs';
import { Toaster } from 'react-hot-toast';
import LoremGenerator from './controlledInputs/LoremGenerator';
import Generator from './colorGenrator/Generator';

const App = () => {

  const [showModal, setShowModal] = useState(true);

  return (
    <>
    
      {/* <Navbar />

      <showModal/> */}
      {/* <EffectBasics/> */}
      {/* <Cleanup/> */}
      {/* <Api/>
      <SingleUser/> */}
       {/* <Inputs/> */}
       <Toaster/>
       
        {/*<LoremGenerator/>*/}
        <Generator/>
    </>
  );
};

export default App;
