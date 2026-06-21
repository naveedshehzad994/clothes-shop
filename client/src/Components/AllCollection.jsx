import React, { useContext, useEffect, useState } from "react";
import Product from "./Product";
import { ShopContext } from "../ContextApi/ContextApi";

const AllCollection = () => {
  //Use of contextApi
  const {  product } = useContext(ShopContext);
//   const [category,setCategory] = useState([])

//   //Function for filter Products
//   const filterProduct = () => {
//     //Create copy of products
//     let productCopy = product.slice()
    
//     //filter the selected category 
//     if (filters.length > 0) {
//       productCopy = productCopy.filter(items => filters.includes(items.category))
//     }
//     setCategory(productCopy)
    
//   }

//   //Call the Filter Product function
// useEffect(()=> {
//    filterProduct()
// },[filters])


  return (
    <div>
      <div className="mb-4">
        <p className="text-3xl text-gray-500 font-medium ">
          ALL
          <span className="text-gray-700 "> COLLECTIONS </span>
          <span>&#8212;&#8212;&#8212;</span>
        </p>
      </div>
      {/* All Product show */}
      <div className="flex justify-around">
        <div className="flex flex-row flex-wrap  gap-5">
          {product.map((v,i) => {
            return <Product v={v}/>
          })}
          {/* {category.map((v, i) => {
            return <Product v={v} i={i} />;
          })} */}
        </div>
      </div>
    </div>
  );
};

export default AllCollection;
