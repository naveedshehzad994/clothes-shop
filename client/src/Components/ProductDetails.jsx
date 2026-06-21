import React, { useContext, useState, useEffect } from "react";
import { ShopContext } from "../ContextApi/ContextApi";
import { useParams } from "react-router-dom";
import { singleProduct } from "../api/authApi";

const ProductDetails = () => {
  //use of Context hook
  const [productDetails, setProductDetails] = useState("");
  const { cartItem, product, setCartItem, addProduct } = useContext(ShopContext);


  //Use param to get id from url
  const { id } = useParams();

  console.log(cartItem);

  

  // GET REQUEST FOR SINGLE PRODUCT
  useEffect(() => {
    const check = async () => {
      try {
        const { data } = await singleProduct(id);
        setProductDetails(data);
      } catch (error) {
        console.log(error.response);
      }
    };
    check();
  }, []);


  return (
    <>
   
      <div className="bg-white p-6 rounded-xl shadow-lg w-[1000px] flex gap-10">
        <div className="flex gap-4">
          {/* Main Image */}
          <div>
            <img
              src={productDetails.image}
              className="w-[400px] h-[500px] object-cover rounded"
            />
          </div>
        </div>

        {/* RIGHT SIDE (DETAILS) */}
        <div className="flex flex-col gap-4 flex-1">
          <h2 className="text-2xl font-semibold"></h2>

          {/* Rating */}
          <div className="flex items-center gap-2 text-sm">
            <div className="text-orange-500">★★★★☆</div>
            <span className="text-gray-500">(122)</span>
          </div>

          {/* Price */}
          <div className="text-2xl font-bold">{productDetails.ProductName}</div>

          {/* Description */}
          <p className="text-gray-500 text-sm leading-relaxed">
            {productDetails.description}
          </p>

          {/* Sizes */}
          {/* <div>
          <p className="mb-2 font-medium">Select Size</p>
          <div className="flex gap-3">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-4 py-2 border rounded 
                ${selectedSize === size ? "bg-black text-white" : "bg-white"}`}
              >
                {size}
              </button>
            ))}
          </div>
        </div> */}

          {/* Button */}
          <button
            className="bg-black text-white py-3 mt-4 hover:opacity-80"
            onClick={() => addProduct(productDetails._id)}
          >
            ADD TO CART
          </button>

          <p className="text-xs text-gray-400 mt-4">100% Original product.</p>
        </div>
      </div>
    </>
  );
};

export default ProductDetails;
