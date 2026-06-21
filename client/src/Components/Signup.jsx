import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { signup, login_get } from '../api/authApi'


const Signup = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [passError, setPassError] = useState('')
  const [EmailError, setEmailError] = useState('')
  
  // Error notifications
  const EmailErrorNotify = () => {
    toast.error(EmailError)
  }
  const passErrorNotify = () => {
    toast.error(passError)
  }


  console.log(email , password);
  
  //Auth api POST request 
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const {data }= await signup({ email, password })
      console.log(data);
      
      // check the Errors
      if (!data.user) {
        setPassError(data.errors.password)
        setEmailError(data.errors.email)
      } else {
        location.assign('/')
      }
    } catch (error) {
      console.log(error.response.data);
      setEmailError(error.response.data.errors.email)
      setPassError(error.response.data.errors.password)
    }
  }
  return (
    <div className='h-96 flex justify-center items-center flex-col'>
      <div>
        <h2 className='text-2xl font-bold mb-6 flex items-start'>Signup</h2>
      </div>
      <form className='flex flex-col'>
        <label>Email Address</label>
        <input type="email" placeholder='your@email.com' required className=' border px-3 h-9 w-72' name='email' onChange={(e) => setEmail(e.target.value)} />
        <span className='mb-5'>{EmailError}</span>
        <label>Password</label>
        <input type="password" placeholder='Enter the password' required className=' border px-3 h-9 W-72' onChange={(e) => setPassword(e.target.value)} name='password' />
        <span className='mb-5 text-red-700'>{passError}</span>
        <button className='w-72 h-11 bg-black text-white rounded' onClick={handleSubmit}>Signup </button>
      </form>
      <div>
        <Link to={'Login'}>
        Already have an account
        </Link>
      </div>
    </div>
  )
}

export default Signup