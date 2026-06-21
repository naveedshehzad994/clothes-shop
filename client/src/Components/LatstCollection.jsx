import { useContext, useEffect, useState } from "react";
import TItle from "./TItle";
import { ShopContext } from "../ContextApi/ContextApi";
import Product from "./Product";

const LatstCollection = () => {
  const {product} = useContext(ShopContext);

  //Store the first 10 latest collection
  const lastest = product.slice(5,15)
  

  return (
    <div className="mt-30">
      <TItle text1={"LATEST"} text2={"COLLECTIONS"} />

      {/* Latest product */}
      <div className="flex flex-row justify-between p-15">
        <div className="flex flex-row flex-wrap px-15">
          {lastest.map((v, i) => {
            return (
              <Product v={v} key={i} i={i} />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default LatstCollection;
