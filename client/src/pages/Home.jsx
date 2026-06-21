import React from 'react'
import Hero from '../Components/Hero'
import LatstCollection from '../Components/LatstCollection'
import BestSelling from '../Components/BestSelling'
import { Policy } from '../Components/Policy'
import Footer from '../Components/Footer'


const Home = () => {
  return (
    <div>
      <Hero/>
      <LatstCollection/>
      <BestSelling/>
      <Policy/>
    </div>
  )
}

export default Home