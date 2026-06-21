import React from 'react'
import hero from '../assets/frontend_assets/about_img.png'

const AboutHero = () => {
    return (
        <div>
            <div className='flex '>
                <div className='px-30 w-1/2'>
                <img src={hero} className='h-96 ' />
            </div>
            <div className=' w-1/2 py-5 absolute left-2/5'>
                <p>ShopX  was born out of a passion for innovation and a desire to revolutionize the way people shop online. Our journey began with a simple idea: to provide a platform where customers can easily discover, explore, and purchase a wide range of products from the comfort of their homes.</p>
                <p className='mt-5'>Since our inception, we've worked tirelessly to curate a diverse selection of high-quality products that cater to every taste and preference. From fashion and beauty to electronics and home essentials, we offer an extensive collection sourced from trusted brands and suppliers.</p>
                <h3 className='text-xl font-bold mt-5'>Out Mission</h3>
                <p className='mt-5'>Our mission at Forever is to empower customers with choice, convenience, and confidence. We're dedicated to providing a seamless shopping experience that exceeds expectations, from browsing and ordering to delivery and beyond.</p>
            </div>
            </div>
            
        </div>
    )
}

export default AboutHero