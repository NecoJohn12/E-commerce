import React from 'react'
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { assets } from '../assets/assets'

const Hero = () => {

    const images = [assets.hero, assets.hero1, assets.hero2];
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
        setIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
        }, 5000);
        return () => clearInterval(interval);
    }, []);

  return (
    <div className='flex flex-col sm:flex-row mt-24 sm:mt-24 md:mt-10 border border-gray-400'>
        <div className='w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0 drop-shadow-xl animate-scale-fade'>
            <div className='text-[#414141]'>
                <div className='flex items-center gap-2'>
                    <p className='w-8 md:w-11 h-[2px] bg-[#414141]'></p>
                    <p className='font-medium text-sm md:text-base'>OUR BESTSELLER</p>
                    <p className='w-8 md:w-11 h-[2px] bg-[#414141]'></p>
                </div>
                <h1 className='text-3xl sm:py-3 lg:text-5xl leading-relaxed'>New Arivals</h1>
                <div className='flex items-center gap-2'>
                    <p className='font-semibold text-sm md:text-base'>Shop Now</p>
                    <p className='w-8 md:w-11 h-[2px] bg-[#414141]'></p>
                </div>
            </div>
        </div>


        <div className="relative w-full sm:w-3/4 md:w-1/2 mx-auto overflow-hidden h-[450px] sm:h-80 md:h-[450px] lg:h-[550px]">
            <AnimatePresence mode="wait">
                <motion.img
                key={index}
                src={images[index]}
                alt="Hero Slide"
                className="w-full h-full object-cover"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.8 }}
                />
            </AnimatePresence>

            <div className="absolute bottom-4 w-full flex justify-center gap-2">
                {images.map((_, i) => (
                <div key={i} onClick={() => setIndex(i)} className={`w-3 h-3 rounded-full cursor-pointer transition-all ${ i === index ? "bg-white scale-125" : "bg-gray-400"}`}></div>
                ))}
                </div>
            </div>
    </div>  
  )
}

export default Hero