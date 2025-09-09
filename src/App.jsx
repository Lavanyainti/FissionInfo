import React from 'react'
import Navbar from './components/Navbar'
import Scene from './components/Scene';
import { motion } from "framer-motion";
import WavingRibbon from './components/WavingRibbon';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home'
import About from './pages/About';
import Services from './pages/Services';
import RotatingTextCircle from './components/RotatingTextCircle';
import Footer from './components/Footer';
import Web from './pages/Web';
import Software from './pages/Software';
import FrontEnd from './pages/FrontEnd';
import BackEnd from './pages/BackEnd';
import ContactSupport from './pages/ContactSupport';


const App = () => {
  const techs = ["Web Development", "Front-End", "Back-End", "Software"];
  return (
    <div style={{ position: "relative", overflow: "scroll", height: "100vh" }} >
      <Navbar />
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/services' element={<Services/>}></Route>
        <Route path='/web' element={<Web/>}></Route>
        <Route path='/software' element={<Software/>}></Route>
        <Route path='/frontend' element={<FrontEnd/>}></Route>
        <Route path='/backend' element={<BackEnd/>}></Route>
        <Route path='/contact' element={<ContactSupport/>}></Route>
      </Routes>
       <div className='md:block hidden'>
        <Footer/>
       </div>
      
    </div>
  );
};


export default App
