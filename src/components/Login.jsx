import React, { useState } from 'react'

const Login = () => {

  const [isSignIn, setIsSignIn] = useState(true)
  function ToggleClick(){
    setIsSignIn(!isSignIn )
  }

  return (
    <div className='flex items-center justify-center min-h-screen bg-black'>
      <img className='object-cover w-full h-full absolute' src = "https://assets.nflxext.com/ffe/siteui/vlv3/a92a67ee-cd07-46a8-8354-c431a96a97b0/web/IN-en-20251103-TRIFECTA-perspective_8a65e995-9926-414c-83c5-f7cc9af10871_large.jpg"></img>
      <div className='relative text-white flex flex-col bg-black/50 bg-opacity-10 p-8 rounded-md shadow-lg'>
        <h2 className='text-3xl font-bold mb-6 text-left'>{isSignIn ? "Sign In" : "Sign up"}</h2>
        {isSignIn ? " " : 
        <input
          placeholder='Full Name'
          className='mb-4 w-80 p-3 text-sm border border-amber-50 border-solid placeholder:text-xs rounded bg-black bg-opacity-60 focus:outline-none focus:ring-2 focus:ring-red-600'
        ></input>}
        <input 
          type="email"
          className='mb-4 w-80 p-3 text-sm border border-amber-50 border-solid placeholder:text-xs rounded bg-black bg-opacity-60 focus:outline-none focus:ring-2 focus:ring-red-600' 
          placeholder='Email or mobile number' 
          aria-label="Email or mobile number"
        />
        <input 
          type="password"
          className='mb-6 w-80 p-3 text-sm border border-amber-50 border-solid placeholder:text-xs rounded bg-black bg-opacity-60 focus:outline-none focus:ring-2 focus:ring-red-600' 
          placeholder='Password' 
          aria-label="Password"
        />
        <button className='mb-6 w-80 p-3 hover:cursor-pointer bg-red-600 rounded font-semibold'>Continue</button>

        <h5 className='mb-4 text-center hover:cursor-pointer text-sm'>Get Help <span>⬇️</span></h5>
        <p className='mb-6 w-80 text-xs text-gray-500 text-center'>This page is protected by Google reCAPTCHA to ensure you're not a bot. <span className='text-white hover:cursor-pointer'>Learn more</span></p>
        <p className='text-center text-sm'>
          New to Netflix?{' '}
          <span onClick={ToggleClick} className='text-white hover:cursor-pointer underline'>{isSignIn ? "Sign Up Now" : "Sign In now"}</span>
        </p>
      </div>
    </div>
  )
}

export default Login