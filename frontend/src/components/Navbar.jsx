import React, { useState, useEffect } from "react";
import { assets } from "../assets/assets";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const [visible, setVisible] = useState(false);
  
    useEffect(() => {
      const handleResize = () => {
        if (window.innerWidth >= 1024) {
          setVisible(false);
        }
      };

      window.addEventListener("resize", handleResize);

      handleResize();

      return () => window.removeEventListener("resize", handleResize);
    }, []);

  return (
    <div>
      <div className="relative flex items-center justify-between pt-10 lg:pb-6 pb-4  border-b-2 border-gray-400">
        <ul className="hidden lg:flex justify-center items-center gap-8 text-gray-700 drop-shadow-xl animate-fade-in-up">
          <NavLink to="/" className="flex flex-col items-center gap-1">
            <p>Home</p>
            <hr className="w-3/4 h-[2px] bg-gray-700 hidden group-hover:block" />
          </NavLink>
          <NavLink to="/about" className="flex flex-col items-center gap-1">
            <p>About</p>
            <hr className="w-3/4 h-[2px] bg-gray-700 hidden group-hover:block" />
          </NavLink>
          <NavLink to="/collection" className="flex flex-col items-center gap-1">
            <p>Collection</p>
            <hr className="w-3/4 h-[2px] bg-gray-700 hidden group-hover:block" />
          </NavLink>
          <NavLink to="/contact" className="flex flex-col items-center gap-1">
            <p>Contact</p>
            <hr className="w-3/4 h-[2px] bg-gray-700 hidden group-hover:block" />
          </NavLink>
        </ul>

          <div className="absolute top-32 left-0 w-full flex items-center px-4 md:hidden">
            <div className="relative flex-1">
              <input type="text" placeholder="Search..." className="w-full pl-10 pr-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-all duration-300"/>
              <img src={assets.search_icon} alt="Search" className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 cursor-pointer"/>
            </div>
            <p className="ml-4 text-gray-700 cursor-pointer">Cancel</p>
          </div>


        <div className="absolute lg:w-full flex justify-center sm:justify-start md:justify-center xs:bottom-0 sm:bottom-5 md:bottom-5 lg:-bottom-5">
          <div className="bg-white flex justify-center items-center w-40 sm:w-48 md:w-48 lg:w-64">
            <img src={assets.logo} className="drop-shadow-xl animate-pulse-custom" alt="" />
          </div>
        </div>

        <div className="flex items-center gap-6 ml-auto">
          <div className="relative hidden md:block">
            <input type="text" placeholder="Search..." className="w-32 focus:w-72 transition-all duration-300 pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400" />
            <img src={assets.search_icon} alt=""className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 cursor-pointer"/>
          </div>

          <Link to="/cart" className="hidden lg:flex items-center cursor-pointer relative">
            <p className="text-white bg-black px-6 py-2 rounded-full">Cart</p>
            <span className="absolute right-[-10px] top-[-10px] text-black text-sm bg-white hover:bg-gray-400 border-[4px] border-black py-0 px-2 rounded-full">2</span>
          </Link>
          <Link to="/cart" className="lg:hidden"> <img src={assets.cart_icon} className="w-6" alt=""/></Link>
          <div className="relative">
            <div className="group bg-black hover:bg-gray-400 p-3 rounded-full hover:drop-shadow-xl">
              <img src={assets.profile_icon} className="w-4 cursor-pointer" alt="" />
              <div className="hidden group-hover:block absolute right-0 pt-4">
                <div className="flex flex-col gap-2 w-40 py-3 px-5 bg-white drop-shadow-xl text-gray-500 rounded">
                  <p className="cursor-pointer hover:text-black">My Profile</p>
                  <p className="cursor-pointer hover:text-black">Orders</p>
                  <p className="cursor-pointer hover:text-black">Logout</p>
                </div>
              </div>
            </div>
          </div>
          <img onClick={() => setVisible(!visible)} src={visible ? assets.cross_icon : assets.menu_icon} className="w-6 cursor-pointer z-20 lg:hidden" alt=""/>
        </div>
      </div>

      <div className={`absolute z-10 top-0 left-0 bottom-0 bg-white transition-all duration-300 ${visible ? "w-full" : "w-0"} overflow-hidden`}>
        <div className="flex flex-col text-gray-600 mt-20">
          <NavLink onClick={()=>setVisible(false)} className="py-3 pl-6 border-b hover:bg-gray-200" to="/">Home</NavLink>
          <NavLink onClick={()=>setVisible(false)} className="py-3 pl-6 border-b hover:bg-gray-200" to="/about">About</NavLink>
          <NavLink onClick={()=>setVisible(false)} className="py-3 pl-6 border-b hover:bg-gray-200" to="/collection">Collection</NavLink>
          <NavLink onClick={()=>setVisible(false)} className="py-3 pl-6 border-b hover:bg-gray-200" to="/contact">Contact</NavLink>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
