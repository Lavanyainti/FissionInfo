import React, { useState } from 'react';
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import Sparkles from '../assets/sparkles.png'
import { useNavigate } from 'react-router-dom';



const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navigate=useNavigate();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  return (
    <div>
      <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
        <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between h-16 ">
          
          <div className="text-2xl font-bold flex items-center gap-2 hover:cursor-pointer" onClick={()=>navigate('/')} ><img src={Sparkles} className='w-5 h-5' alt="" />FissionInfo</div>

          <ul className="hidden md:flex space-x-8 font-medium md:items-center mt-3 justify-center ">
            <motion.li  whileHover={{ scale: 1.1 }}  transition={{ type: "spring", stiffness: 200 }} className='hover:cursor-pointer' onClick={()=>navigate('/')}>  Home</motion.li>
            <motion.li  whileHover={{ scale: 1.1 }}  transition={{ type: "spring", stiffness: 200 }} className='hover:cursor-pointer' onClick={()=>navigate('/about')}>  About</motion.li>
            <li className="relative cursor-pointer">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                onClick={() => setServicesOpen(!servicesOpen)}
              >
                Services
              </motion.div>

              <div className={`absolute top-full mt-2 w-80 bg-white shadow-lg rounded-lg transition-all duration-300 z-50
                ${servicesOpen ? 'visible opacity-100' : 'invisible opacity-0'}`}
              >
                <ul className="flex flex-col p-0 m-0">
                  <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer" onClick={()=>navigate('/web')}>Web Development</li>
                  <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer" onClick={()=>navigate('/software')}>UI/UX Design</li>
                  <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer" onClick={()=>navigate('/frontend')}>Branding</li>
                  <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer" onClick={()=>navigate('/backend')}>AI Solutions</li>
                </ul>
              </div>
            </li>
            <li className="hover:scale-108 cursor-pointer transition-colors border px-2 py-1 text-white bg-black rounded hover:cursor-pointer "  onClick={()=>navigate('/contact')}>Contact</li>
          </ul>

          <button
            className="md:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        <div
          className={`md:hidden bg-white shadow-md transition-all duration-500 ease-in-out overflow-scroll ${
            open ? "max-h-60" : "max-h-0"
          }`}
        >
          <ul className="flex flex-col p-4 space-y-4 font-medium">
            <li className=" cursor-pointer " onClick={()=>navigate('/')}>Home</li>
            <li className="cursor-pointer" onClick={()=>navigate('/about')}>About</li>
            <li>
              <div
                className="cursor-pointer flex justify-between items-center"
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              >
                Services
                <span>{mobileServicesOpen ? "▲" : "▼"}</span>
              </div>
              {mobileServicesOpen && (
                <ul className="ml-4 mt-2 space-y-2 border w-60 bgShadow rounded p-0 m-0">
                  <li className="cursor-pointer py-2 hover:bg-gray-200 flex items-center justify-center" onClick={() => navigate('/web')}>Web Development</li>
                  <li className="cursor-pointer py-2 hover:bg-gray-200 flex items-center justify-center" onClick={() => navigate('/software')}>UI/UX Design</li>
                  <li className="cursor-pointer py-2 hover:bg-gray-200 flex items-center justify-center" onClick={() => navigate('/frontend')}>Branding</li>
                  <li className="cursor-pointer py-2 hover:bg-gray-200 flex items-center justify-center" onClick={() => navigate('/backend')}>AI Solutions</li>
                </ul>
              )}
            </li>
            <li className=" cursor-pointer border border-black/100 bg-black text-white w-20 rounded flex justify-center py-1 hover:scale-105" onClick={()=>navigate('/contact')}>Contact</li>
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
