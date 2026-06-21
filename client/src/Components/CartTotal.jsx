import React from 'react'
import CartTitle from './CartTitle'

const CartTotal = () => {
    return (


        <div className="w-full md:w-1/3 ml-auto mt-10 mx-15">
            <h2 className="font-semibold text-lg mb-4">CART TOTALS</h2>
            <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>$38</span>
                </div>

                <div className="flex justify-between">
                    <span>Shipping Fee</span>
                    <span>$10</span>
                </div>

                <div className="flex justify-between font-bold">
                    <span>Total</span>
                    <span>$48</span>
                </div>
            </div>

            <button className="mt-6 bg-black text-white w-full py-3">
                PROCEED TO CHECKOUT
            </button>
        </div>
    )
}

export default CartTotal