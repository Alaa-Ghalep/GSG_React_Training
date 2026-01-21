import { useState } from 'react'
import { Routes, Route, Link } from "react-router-dom";
import Index from './Pages/home/index.jsx'
import Profile from './Pages/profile/index.jsx';

import './App.css'

function App() {
 

  return (
    <>
    <Link to="/profile">Profile</Link>
      <Routes> 
        <Route path='/' element={<Index />} />
        <Route path='/profile' element ={<Profile/>}/>
      </Routes>
    </>
  )
}

export default App
