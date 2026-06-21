import React from "react";

const TItle = ({ text1, text2 }) => {
  return (
    <div >
      <div className="flex justify-center ">
        <p className="text-3xl text-gray-500 font-medium ">
          {text1}
          <span className="text-gray-700 ">      {text2} </span>
          <span>&#8212;&#8212;&#8212;</span>
        </p>
      </div>
      <div className="flex justify-center mt-5 text-sm font-mediums">
        <p className="text-gray-500 font-medium">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Veniam maxime beatae necessitatibus, hic explicabo assumenda ipsum distinctio obcaecati!</p>
      </div>
    </div>
  );
};

export default TItle;
