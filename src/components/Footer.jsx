import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <div className="px-6 md:px-16 lg:px-24 bg-primary/5 flex flex-col justify-center items-center">
      
      {/* Footer content */}
      <div className="w-full flex flex-col sm:flex-row justify-between gap-10 border-b border-gray-400 py-8 ">
        
        {/* Brand Info */}
        <div className="max-w-sm">
          <h5 className="text-xl font-semibold">FissionInfo</h5>
          <p className="text-gray-600 mt-3">
            We are a creative design and technology studio, transforming brands
            through innovative solutions, AI-driven design, and web development
            expertise. Our mission is to craft experiences that inspire and engage.
          </p>
        </div>

        <div>
          <h5 className="text-lg font-semibold mb-3">Quick Links</h5>
          <ul className="space-y-2 text-gray-700">
            <li className="cursor-pointer hover:text-primary">About</li>
            <li className="cursor-pointer hover:text-primary ">Services</li>
            <li className="cursor-pointer hover:text-primary">Home</li>
          </ul>
        </div>

        <div>
          <h5 className="text-lg font-semibold mb-3">Follow Us</h5>
          <ul className="space-y-2 text-gray-700">
            <li className="cursor-pointer ">LinkedIn</li>
            <li className="cursor-pointer ">Twitter</li>
            <li className="cursor-pointer ">Instagram</li>
          </ul>
        </div>
      </div>

      {/* Bottom Text */}
      <p className="text-gray-500 py-4 text-center text-sm md:text-base">
        © 2025 DesignShift - All Rights Reserved | Crafted with ❤️ by our team
      </p>
    </div>
  )
}

export default Footer;
