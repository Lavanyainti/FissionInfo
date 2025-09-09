import React from 'react';
import { motion } from "framer-motion";
import Scene from '../components/Scene';
import WavingRibbon from '../components/WavingRibbon';
import RotatingTextCircle from '../components/RotatingTextCircle';

const Home = () => {
  const techs = ["Web Development", "Front-End", "Back-End", "Software"]; 

  return (
    <div className=""> 
      
      <section className="pt-20 sm:h-screen  flex md:flex-row flex-col items-center justify-center text-center  gap-20">
                <div className="w-full md:w-70 lg:w-80 lg:h-80 h-64  md:h-70 ">
                  <Scene />
                </div>
                <div className=' w-90'>
                  <motion.h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-bold mb-4 flex items-center justify-center" initial={{ y: 20, color: "#d1d5db" }} animate={{ y: 0, color: "#111827" }}  transition={{ duration: 1.5, ease: "easeOut" }}>
                    DesignShift
                  </motion.h1>
      
                  <motion.p className="text-lg sm:text-2xl text-gray-800 mb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2 }} >
                    Transforming brands through design & AI.
                  </motion.p>
                </div>
              </section>
              <section className=" bg-white text-center mt-10 sm:mt-0">
                <motion.h2  className="sm:text-6xl text-2xl font-bold mb-6"  whileInView={{ y: [20, 0], opacity: [0, 1] }} viewport={{ once: false, amount: 0.3 }} transition={{ duration: 0.5, ease: "easeOut" }}>
                  Who We Are
                </motion.h2>
                <motion.p  className="max-w-6xl sm:text-2xl  mx-auto text-gray-600" whileInView={{ y: [20, 0], opacity: [0, 1] }} viewport={{ once: false, amount: 0.3 }}  transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}>
                    We blend creativity, technology, and behavioral science to craft
                    impactful digital experiences. Our goal is to design with purpose
                  and transform brands into experiences that last.
                </motion.p>
                <div className="h-24 sm:h-32 md:h-48 flex items-center justify-center">
                  <WavingRibbon />
                </div>
              </section>
      
              <section className=" bg-white text-center">
                  <motion.h2 className="sm:text-6xl text-2xl font-bold mb-6" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.3 }} transition={{ duration: 0.6 }}>
                    Design And Technology
                  </motion.h2>
      
                  <div className="flex flex-col gap-2 mt-4">
                    {techs.map((item, index) => (
                      <motion.p key={index} className="max-w-2xl mx-auto sm:text-2xl  text-gray-800" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.3 }} transition={{duration: 0.5,ease: "easeOut",delay: index * 0.3}}>
                        {item}
                      </motion.p>
                    ))}
                  </div>
                  <div className="h-24 sm:h-32 md:h-48 flex items-center justify-center">
                      <WavingRibbon />
                  </div>
              </section>
              
      
              <div style={{ position: "fixed",  bottom: 100, right: 100, width: 200, height: 200, pointerEvents: "none", zIndex: 50 }} className='hidden md:block'>
                <RotatingTextCircle />
              </div>
    </div>
  );
};

export default Home;
