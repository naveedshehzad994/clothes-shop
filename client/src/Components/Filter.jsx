import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../ContextApi/ContextApi";

const Filter = () => {
  //Context api for useState 
  const {
   filters, setFilter
  } = useContext(ShopContext);

 
  const handleCategory = (category) => {
    if(filters.includes(category)) {
      setFilter(prev => prev.filter(items => items != category))
    } else {
      setFilter([...filters,category])
    }
  }


  return (
    <div className="px-20">
      <h2 className="text-xl font-medium mb-10">FILTERS</h2>
      {/* Category filter */}
      <div className="border  border-gray-500 w-48 mb-10">
        <h2 className="font-medium py-1 px-3">CATEGORIES</h2>
        <div>
          <label className="text-gray-500 text-sm flex items-center gap-2 py-1 px-3">
            <input type="checkbox" onClick={() => handleCategory("Men")} />
            <span>Man</span>
          </label>
          <label className="flex items-center gap-2 py-1 px-3 text-gray-500 text-sm ">
            <input type="checkbox" onClick={() => handleCategory("Women")} />
            <span>Woman</span>
          </label>
          <label className="flex items-center gap-2 py-1 px-3 text-gray-500 text-sm">
            <input type="checkbox" onClick={() => handleCategory("Kids")} />
            <span>kids</span>
          </label>
        </div>
      </div>

      {/* TYPE */}
      {/* <div className="border border-gray-500 w-48">
        <h2 className="font-medium px-3 py-1">TYPE</h2>
        <div>
          <label className="text-gray-500 text-sm flex items-center gap-2 px-3 py-1">
            <input type="checkbox" />
            <span>Man</span>
          </label>
          <label className="flex items-center gap-2 px-3 py-1 text-gray-500 text-sm">
            <input type="checkbox" />
            <span>Woman</span>
          </label>
          <label className="flex items-center gap-2 px-3 py-1 text-gray-500 text-sm">
            <input type="checkbox" />
            <span>kids</span>
          </label>
        </div>
      </div> */}
    </div>
  );
};

export default Filter;
