import React, { useContext, useEffect, useState } from 'react'
import { Trash } from 'lucide-react'
import { ShopContext } from '../ContextApi/ContextApi'

const CartProduct = () => {
    const [counts, setCount] = useState(1)
    const { cartItem, product, count, updateQuantaty } = useContext(ShopContext);
    const [cart, setCart] = useState([]);
    useEffect(() => {
        let tempData = [];
        for (const item in cartItem) {
            if (cartItem[item] > 0) {
                tempData.push({
                    _id: item,
                });
            }
        }
        setCart(tempData);
    }, [cartItem]);

    return (
        <>
            {cart.map((item) => {
                const products = product.find((product) => product._id === item._id)
                if(!products){
                    return null
                }
                return (
                    <div className='px-30 mt-10 flex gap-5' key={item._id}>
                        <div>
                            <img src={products.image[0]} className='h-30' />
                        </div>
                        <div>
                            <p className='font-medium text-lg mb-5' >{products.ProductName}</p>
                            <p >{products.price * cartItem[item._id]}
                                <span className='px-2 py-1 border border-gray-300 mx-6'>
                                    S
                                </span>
                            </p>
                        </div>
                        <div className='flex items-center gap-5 justify-end px-64'>
                            <input type="number" placeholder={count()} onChange={(e) => { e.target.value === '0' || e.target.value === '' ? null : updateQuantaty(item._id, Number(e.target.value)) }} min={1}  defaultValue={cartItem[item._id]}/>
                        </div>

                        <div className='flex items-center justify-end cursor-pointer'>
                            <Trash onClick={() => updateQuantaty(item._id, 0)} />
                        </div>
                    </div>
                )
            })}

        </>
    )
}

export default CartProduct