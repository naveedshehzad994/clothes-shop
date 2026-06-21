import React from 'react'

const AboutTitle = ({text1,text2}) => {
  return (
    <div>
        <div className="flex justify-center ">
        <p className="text-3xl text-gray-500 font-medium ">
          {text1}
          <span className="text-gray-700 ">      {text2} </span>
          <span>&#8212;&#8212;&#8212;</span>
        </p>
      </div>
    </div>
  )
}

export default AboutTitle