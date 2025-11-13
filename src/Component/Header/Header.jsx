import React from "react";
import { Link } from "react-router";

const Header = () => {
  return (
    <div
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center overflow-hidden"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1620306677888-10e367e6293d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjJ8fGltcG9ydHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600')`,
      }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/70"></div>

      {/* Floating Animated Circles for subtle motion effect */}
      <div className="absolute -top-10 -left-10 w-72 h-72 bg-purple-600/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl animate-pulse"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 sm:px-12 py-12 bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 max-w-3xl">
        {/* Title */}
        <h1 className="text-5xl sm:text-6xl font-extrabold text-white leading-tight mb-6">Empowering Global Commerce
      <span className=""> With Trust, </span>
          <br />
          <span className="text-cyan-950">Innovation, and Connection</span> 
        </h1>

        {/* Subtitle */}
        <p className="text-gray-200 text-lg mb-10">
          Your trusted gateway to seamless import and export growth worldwide.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
{/* <button className="btn  rounded-full px-8 py-3 hover:scale-105 transition-transform duration-200">
            Import Products
          </button> */}
          {/* <button className="btn  btn-secondary rounded-full px-8 py-3 hover:scale-105 transition-transform duration-200">
            Export Products
          </button> */}
          <Link to="/allProducts" className="btn  btn-secondary rounded-full px-8 py-3 hover:scale-105 transition-transform duration-200">
          Explore Products
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Header;


