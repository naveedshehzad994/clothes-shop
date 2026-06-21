import React from 'react'
import Filter from '../Components/Filter'
import AllCollection from '../Components/AllCollection'

const Collection = () => {
  return (
    <div className='flex justify-around'>
        <Filter/>
        <AllCollection/>
    </div>
  )
}

export default Collection