import React, { useContext } from 'react'
import AboutTitle from './AboutTitle'
import Hero from '../assets/frontend_assets/contact_img.png'
import { ShopContext } from '../ContextApi/ContextApi';

const ContactDetails = () => {

 
  return (
    <div>
      
      <AboutTitle text1={"CONTACT "} text2={"US"} />
      <div className='flex flex-row justify-center gap-10 mt-10'>
        <div >
          <img src={Hero} className='h-96' />
        </div>
        <div className='text-gray-500'>
          <h3 className='text-gray-700 text-xl font-medium'>Our Store </h3>
          <p className='mt-8'>54709 Willms Station</p>
          <p>Suite 350, Washington, USA</p>
          <p className='mt-8'>Tel: (415) 555-0132</p>
          <p>Email: admin@forever.com</p>
          <h3 className='mt-8 text-gray-700 text-xl font-medium'>Careers at Forever</h3>
          <p className='mt-8'>Learn more about our teams and job openings.</p>
        <button className='h-15 w-35 text-sm border mt-8 hover:text-white hover:bg-black hover:transition duration-300'>Explore Jobs</button>
        </div>
      </div>

    </div>
  )
}

export default ContactDetails