import React from "react";
import { useContext } from "react";
import { ShopContext } from "../ContextApi/ContextApi";

const ListItems = () => {
  const { product } = useContext(ShopContext)

  return (
    <div className="w-full text-gray-600">
      <div>
        <p>All Products List</p>
      </div>

      <div className="flex gap-20 border border-gray-200 bg-gray-100 px-3 my-2 font-bold">
        <p>Image</p>
        <p className="w-1/3">Name</p>
        <p>Category</p>
        <p>Price</p>
        <p>Action</p>
      </div>

      {/* Items */}
      {product.map((item, id) => {
        return (
          < div className="flex gap-20 items-center text-sm  border border-gray-200 mb-5"key={id} >
            <img
              src={item.image}
              className="w-15"
            />
            <p className="w-1/3">{item.ProductName}</p>
            <p className="w-17">{item.category}</p>
            <p>{item.price}</p>
            <p>X</p>
          </div>
        )
      })}

    </div >
  );
};

export default ListItems;
