import React from 'react';

import { Route, Routes } from 'react-router-dom';
import Login from './Login'
import Signup from './Signup';
import Dashboard from './Dashboard'
import Cart from './Cart';


const RouterApp = () => {
  return (
    <>
    <Routes>
    
    <Route index element={<Signup />} />
     <Route path='/login' element={<Login />} />    

     <Route path='/dashboard' element={<Dashboard />} />
     <Route path='/cart' element={<Cart />} />

    
    </Routes>

</>
  )
}



export default RouterApp;