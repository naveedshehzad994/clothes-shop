import React, { useEffect, useState } from 'react'
import { login_post } from '../api/authApi'
import { useNavigate } from 'react-router-dom'
const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [emailError, setEmailError] = useState('')
  const [PassError, setPassError] = useState('')


  const navigate = useNavigate()

  // handle the login_post api
  const handleLogin = async (e) => {
    e.preventDefault()

    try {
      const { data } = await login_post({ email, password })

      // if user is login it will rediect to home 
      if (data) {
        location.assign('/')
      }

    } catch (error) {
      console.log(error.response);

      console.log(error.response.data)
      setEmailError(error.response.data.email)
      setPassError(error.response.data.password)
    }
  }
  return (
    <div className='h-96 flex justify-center items-center flex-col'>
      <div>
        <h2 className='text-2xl font-bold mb-6 flex items-start'>LOGIN Panel</h2>
      </div>
      <form className='flex flex-col'>
        <label>Email Address</label>
        <input type="email" placeholder='your@email.com' required className=' border px-3 h-9 w-72' name='email' onChange={(e) => setEmail(e.target.value)} value={email} />
        <span className='mb-5'>{emailError}</span>
        <label>Password</label>
        <input type="password" placeholder='Enter the password' required className=' border px-3 h-9 W-72' onChange={(e) => setPassword(e.target.value)} name='password' value={password} />
        <span className='mb-5 text-red-700'>{PassError}</span>
        <button className='w-72 h-11 bg-black text-white rounded' onClick={handleLogin}>Login </button>
      </form>
    </div>
  )
}

export default Login