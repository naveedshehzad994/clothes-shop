import React, { useEffect, useState } from 'react'
import assests_upload from '../assets/frontend_assets/upload.png'
import { toast } from 'react-toastify'
import { add_product } from '../api/authApi'
const AddItems = () => {
  const [image1, setFile] = useState(null)
  const [ProductName, setProductName] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('Men')
  const [SubCategory, setSubCategory] = useState('Topwaer')
  const [Price, setPrice] = useState(25)
  const [size, setProductSize] = useState('')
  const [isBestSeller, setIsBestSeller] = useState(false)
  const [loading, setLoading] = useState(false)
  // For errors
  const [nameError, setNameError] = useState("")
  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      setLoading(true)
      const formData = new FormData()

      formData.append('ProductName', ProductName)
      formData.append('description', description)
      formData.append('price', Price)
      formData.append('category', category)
      formData.append('SubCategory', SubCategory)
      formData.append('size', size)
      formData.append("image1", image1)
      formData.append('BestSeller', isBestSeller)

      const product = await add_product(formData)

      if (product.data.message) {
        toast.success(product.data.message)
        setProductName('')
        setDescription('')
        setFile('')
        setIsBestSeller(false)

      }
    } catch (error) {
      console.log(error.response.data.ProductName);
      setNameError(error.response.data.ProductName)
    } finally {
      setLoading(false)
    }

  }


  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div className='mb-2'>
          <p>Upload Image</p>
        </div>
        <div className='flex w-fit gap-4 mb-5'>
          <label htmlFor="image1" className='border border-gray-300 w-20  flex justify-center'>
            <img src={!image1 ? assests_upload : URL.createObjectURL(image1)} className='h-18' />
            <input type="file" id="image1" hidden onChange={(e) => setFile(e.target.files[0])} />
          </label>

          <label htmlFor="image2" className='border border-gray-300 w-20  flex justify-center'>
            <img src={assests_upload} className='h-18' />
            <input type="file" id="image2" hidden />
          </label>

          <label htmlFor="image3" className='border border-gray-300 w-20  flex justify-center'>
            <img src={assests_upload} className='h-18' />
            <input type="file" id="image3" hidden />
          </label>

          <label htmlFor="image3" className='border border-gray-300 w-20  flex justify-center'>
            <img src={assests_upload} className='h-18' />
            <input type="file" id="image3" hidden />
          </label>
        </div>

        <div >
          <p className='mb-2'>
            Product name
          </p>
          <input type="text" placeholder='Type here' className='w-xl ' onChange={(e) => setProductName(e.target.value)} value={ProductName} />
          <span className='text-red-600'>{nameError}</span>
        </div>

        <div>
          <p className='mb-2 mt-5'>Product description</p>
          <textarea placeholder='Write content here' className='w-xl h-20 mb-5' onChange={(e) => setDescription(e.target.value)} value={description}>

          </textarea>
        </div>

        <div className='flex gap-5'>
          <div>
            <p className='mb-2'>Product category</p>
            <select className='border border-gray-300 p-3' onClick={(e) => setCategory(e.target.value)} >
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Kids">Kids</option>
            </select>
          </div>
          <div>
            <p className='mb-2'>Sub category</p>
            <select className='border border-gray-300  p-3' onClick={(e) => setSubCategory(e.target.value)}>
              <option value="Topwaer">Topwaer</option>
              <option value="Bottomwear">Bottomwear</option>
              <option value="Winterwear">Winterwear</option>
            </select>
          </div>
          <div>
            <p className='mb-2'>Product Price</p>
            <input type="Number" placeholder='25' className='border border-gray-300 p-2' onChange={(e) => setPrice(e.target.value)} value={Price} />
          </div>
        </div>

        <div>
          <p className='mb-2'>Product sizes</p>
          <div className='flex gap-2 mb-5' onClick={(e) => {
            e.preventDefault()
            setProductSize(e.target.innerText)
          }}>
            <button className='bg-gray-300 p-2 focus:bg-black focus:text-white rounded-sm cursor-pointer '>S</button>
            <button className='bg-gray-300 p-2 focus:bg-black focus:text-white rounded-sm cursor-pointer'>M</button>
            <button className='bg-gray-300 p-2 focus:bg-black focus:text-white rounded-sm cursor-pointer'>L</button>
            <button className='bg-gray-300 p-2 focus:bg-black focus:text-white rounded-sm cursor-pointer'>XL</button>
            <button className='bg-gray-300 p-  focus:bg-black focus:text-white rounded-sm cursor-pointer'>XXL</button>
          </div>
        </div>

        <div>
          <input type="checkbox" onChange={(e) => setIsBestSeller(e.target.checked)
          } checked={isBestSeller} />
          <span className='mx-2'>Add to BestSeller</span>
        </div>

        <div>
          <button className='bg-black text-white w-35 h-12 mt-5'>
            {loading ? "Adding..." : "Add product"}
          </button>
        </div>
      </form>
    </div>
  )
}

export default AddItems