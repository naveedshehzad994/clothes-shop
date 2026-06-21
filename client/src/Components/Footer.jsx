import React from 'react'

const Footer = () => {
  return (
    <div className='flex justify-around gap-5 p-20'>
        <div className='w-1/3'>
            <h3 className='text-2xl font-medium mb-5'>ShopX</h3>
            <p className='text-sm text-gray-600'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book</p>
        </div>
        <div className='w-1/ flex flex-col'>
            <h3 className='text-xl font-medium mb-5'>COMPANY</h3>
            <a href="/" className='text-sm text-gray-600'>Home</a>
            <a href="/" className='text-sm text-gray-600 py-1'>About us</a>
            <a href="/" className='text-sm text-gray-600 py-1'>Delivery</a>
            <a href="/" className='text-sm text-gray-600 py-1'>Privavy Policy</a>
        </div>
        <div className='w-1/4'>
            <h3 className='text-xl font-medium mb-5'>GET IN TOUCH</h3>
            <p className='text-sm text-gray-600 py-1' >+92-330-5096311</p>
            <p className='text-sm text-gray-600 py-1'>Contact@gmail.com</p>
        </div>
    </div>
  )
}

export default Footer