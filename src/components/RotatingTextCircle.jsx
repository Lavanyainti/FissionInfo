import React from "react";
import { motion } from "framer-motion";
import Logo from '../assets/Loin.jpg'

const RotatingTextCircle = () => {
  // Removed extra spaces between "•" and words
  const text = "• Fission Info • Fission Info • Fission Info ";

  return (
    <div className="relative w-64 h-64 flex items-center justify-center overflow-visible">
      {/* Center Image */}
      <img
        src={Logo} // replace with your image path
        alt="Logo"
        className="w-40 h-40 rounded-full border"
      />

      {/* Rotating Circle Text */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
        style={{ overflow: "visible" }}
      >
        {text.split("").map((char, i) => (
          <span
            key={i}
            className="text-xs font-bold text-gray-800"
            style={{
              position: "absolute",
              transform: `rotate(${i * (360 / text.length)}deg) translate(95px) rotate(${-i * (360 / text.length)}deg)`,
              whiteSpace: "pre",
            }}
          >
            {char}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default RotatingTextCircle;
