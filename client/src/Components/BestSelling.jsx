import React, { useContext, useEffect, useState } from 'react'
import TItle from './TItle'
import { ShopContext } from '../ContextApi/ContextApi'
import Product from './Product'

const BestSelling = () => {
  const { product}  = useContext(ShopContext)

  const[bestSell,setBestSell]=useState(product)

  // useEffect(()=> {
  //   setBestSell(product.slice(10,15))
  // },[])
  
  const bestSeller = product.filter((item)=> item.BestSeller == true ).slice(0,5)
  return (
    <div>
        <TItle text1={"BEST"} text2={"SELLERS"}/>
        <div className="flex flex-row justify-between p-15">
          <div className="flex flex-row flex-wrap px-15">
            {bestSeller.map((v,i)=> {
              return (

              <Product v={v} key={i} i={v._id}/>
              )
            })}
          </div>
        </div>
    </div>
  )
}

export default BestSelling