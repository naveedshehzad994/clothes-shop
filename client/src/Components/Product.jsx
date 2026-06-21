import React from "react";
import { Link } from "react-router-dom";

const Product = ({ v}) => {
  return (
    <div className="w-1/5">
      <Link to={`/product/${v._id}`}>
        <div className="overflow-hidden mb-5">
          <img
            src={v.image}
            className="h-60  transition-transform duration-300 hover:scale-110"
          />
        </div>
      </Link>
      <div className="text-sm mb-10 text-gray-700 ">
        <p className="font-medium">{v.ProductName}</p>
        <p className="font-bold">${v.price}</p>
      </div>
    </div>
  );
};

export default Product;
