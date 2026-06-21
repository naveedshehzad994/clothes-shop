import React from 'react'
import CartTitle from '../Components/CartTitle'
import CartProduct from '../Components/CartProduct'
import CartTotal from '../Components/CartTotal'

const Cart = () => {
  return (
    <div>
        <CartTitle text1={"YOUR "} text2={"CART"}/>
        <CartProduct/>
        <CartTotal/>
    </div>
  )
}

export default Cart