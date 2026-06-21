import React from 'react'
import { assets} from '../assets/frontend_assets/assets'

export const Policy = () => {
  return (
    <div className='flex justify-around p-20'>
        <div className='flex flex-col items-center'>
            <img src={assets.exchange_icon} className='h-15'/>
            <p className='font-bold mt-5'>Easy Exchange Policy</p>
            <p className='text-gray-500 text-[16px] mt-1'>We offer hassle free exchange policy</p>
        </div>
        <div className='flex flex-col items-center'>
            <img src={assets.quality_icon}  className='h-15'/>
            <p className='font-bold mt-5'>7 Days Return Policy</p>
            <p className='text-gray-500 text-[16px] mt-1'>We provide 7 days free return policy</p>
        </div>
        <div className='flex flex-col items-center'>
            <img src={assets.support_img} className='h-15'/>
            <p className='font-bold mt-5'>Best customer support</p>
            <p className='text-gray-500 text-[16px] mt-1'>we provide 24/7 customer support</p>
        </div>
    </div>
  )
}
