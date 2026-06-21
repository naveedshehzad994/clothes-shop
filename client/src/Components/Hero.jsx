import React from 'react'
import heroImage from '../assets/Hero.avif'
const Hero = () => {
  return (
    <div className='flex justify-around items-center'>
        <div className='text-[#414141]'>
            <p className='font-bold mb-5 '>&#8212;&#8212;&#8212; OUR BESTSELLERS</p>
            <h1 className='text-6xl mb-5'>Latest Arrivals</h1>
            <p className='font-bold'>Shop now &#8212;&#8212;&#8212;</p>
        </div>
        <div>
            <img src={heroImage}  className='h-96'/>
        </div>
    </div>
  )
}

export default Hero