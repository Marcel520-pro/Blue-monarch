import React from 'react' 
import { assets } from '../assets/assets'
const Hero = () => { 
    return ( 
        <div className='flex flex-col sm:flex-row bg-brand-bg'> 
            {/* Hero Left Side */} 
            <div className='w-full sm:w-1/2 flex flex-col justify-center py-20 px-10 sm:px-16 lg:px-24 text-brand-text'> 
                <div className='flex items-center gap-4 mb-6'> 
                    <p className='w-12 h-[2px] bg-brand-beige'></p> 
                    <p className='font-semibold tracking-widest text-sm uppercase text-brand-text/70'>Our Bestsellers</p> 
                </div> 
                <h1 className='font-playfair text-5xl sm:text-6xl lg:text-7xl leading-tight mb-8 text-brand-text'>Latest Arrivals</h1>
                <div className='flex items-center gap-4 cursor-pointer hover:text-brand-accent transition-colors w-max'>
                    <p className='font-bold tracking-widest text-sm uppercase'>Shop Now</p>
                    <p className='w-12 h-[2px] bg-brand-accent'></p>
                </div>
            </div> 
            {/* Hero Right Side */}
            <div className='w-full sm:w-1/2'>
                <img className='w-full h-full object-cover max-h-[80vh]' src={assets.hero_img} alt="" />
            </div>
        </div> 
    ) 
} 
export default Hero