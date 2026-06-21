import { createContext, useState } from "react";
import { useEffect } from "react";
import { productList,protectRoute } from "../api/authApi";

export const ShopContext = createContext();
export const AuthContext = createContext()

const ShopContextProvider = (prop) => {
  const [product, setProduct] = useState([])
  const [cartItem, setCartItem] = useState(()=> {
     
    try {
      const saved = localStorage.getItem("cart")
      return JSON.parse(saved) || {}
    } catch  {
      return {}
    }
  })


  useEffect(()=> {
    localStorage.setItem("cart", JSON.stringify(cartItem))
  }, [cartItem])

  const count = () => {
    let totalCount = 0;
    for (const item in cartItem) {
      try {
        if (cartItem[item] > 0) {
          totalCount += cartItem[item] 
        }
      } catch (error) {
        console.log(error);
        
      }
    }
    return totalCount
  }


  const addProduct = (itemId) => {
    let cartData = structuredClone(cartItem) || {}

    if (cartData[itemId]) {
      cartData[itemId] += 1;
    } else {
      cartData[itemId] = {};
      cartData[itemId] = 1;
    }
    setCartItem(cartData)
  }

  const updateQuantaty = async (id , quantity) => {
    let cartData = structuredClone(cartItem)

    cartData[id] = quantity

    setCartItem(cartData)
  }

  // UseEffect for GET the products
  useEffect(() => {
    const check = async () => {
      const { data } = await productList()
      setProduct(data);
    }
    check()
  }, [])


  return (
    <ShopContext.Provider value={{ product, cartItem, setCartItem, addProduct, count, updateQuantaty }}>
      {prop.children}
    </ShopContext.Provider>
  );
};


const AuthContextProvider = (prop) => {
  const [Login, setLogin] = useState('')
  // Get request of Protect raout to check the token is present and valid
  useEffect(() => {
    const check = async () => {
      const { data } = await protectRoute()
      setLogin(data)
    }
    check()
  }, [])
  return (
    <AuthContext.Provider value={{Login,setLogin}}>
      {prop.children}
    </AuthContext.Provider>
  )
}
export { ShopContextProvider , AuthContextProvider}
