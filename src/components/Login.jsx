import React, { useState } from 'react'

const Login = () => {

  const [isSignIn, setIsSignIn] = useState(true)
  function ToggleClick() {
    setIsSignIn(!isSignIn)
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <img
        className="object-cover w-full h-full absolute"
        src="https://assets.nflxext.com/ffe/siteui/vlv3/a92a67ee-cd07-46a8-8354-c431a96a97b0/web/IN-en-20251103-TRIFECTA-perspective_8a65e995-9926-414c-83c5-f7cc9af10871_large.jpg"
        alt="Netflix background"
      />

      <div className="relative text-white flex flex-col bg-black/80 p-8 rounded-md shadow-lg">
        <h2 className="text-3xl font-bold mb-6 text-left">
          {isSignIn ? "Sign In" : "Sign Up"}
        </h2>

        {!isSignIn && (
          <div className="relative mb-4">
            <input
              type="text"
              id="fullname"
              className="peer w-80 pt-4 pb-2 px-3 text-sm border border-amber-50 rounded bg-black/60
                focus:outline-none focus:ring-2 focus:ring-red-600 text-white placeholder-transparent"
              placeholder="Full Name"
            />
            <label
              htmlFor="fullname"
              className="absolute left-3 top-3 text-gray-400 text-sm transition-all
                peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm
                peer-focus:top-1 peer-focus:text-xs
                peer-not-placeholder-shown:top-1 peer-not-placeholder-shown:text-xs"
            >
              Full Name
            </label>
          </div>
        )}

        <div className="relative mb-4">
          <input
            type="email"
            id="email"
            className="peer w-80 pt-4 pb-2 px-3 text-sm border border-amber-50 rounded bg-black/60
              focus:outline-none focus:ring-2 focus:ring-red-600 text-white placeholder-transparent"
            placeholder="Email or mobile number"
          />
          <label
            htmlFor="email"
            className="absolute left-3 top-3 text-gray-400 text-sm transition-all
              peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm
              peer-focus:top-1 peer-focus:text-xs
              peer-not-placeholder-shown:top-1 peer-not-placeholder-shown:text-xs"
          >
            Email or mobile number
          </label>
        </div>

        <div className="relative mb-6">
          <input
            type="password"
            id="password"
            className="peer w-80 pt-4 pb-2 px-3 text-sm border border-amber-50 rounded bg-black/60
              focus:outline-none focus:ring-2 focus:ring-red-600 text-white placeholder-transparent"
            placeholder="Password"
          />
          <label
            htmlFor="password"
            className="absolute left-3 top-3 text-gray-400 text-sm transition-all
              peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm
              peer-focus:top-1 peer-focus:text-xs
              peer-not-placeholder-shown:top-1 peer-not-placeholder-shown:text-xs"
          >
            Password
          </label>
        </div>

        <button className="mb-6 w-80 p-3 bg-red-600 hover:bg-red-700 rounded font-semibold">
          Continue
        </button>

        <h5 className="mb-4 text-center text-sm hover:cursor-pointer">
          Get Help <span>⬇️</span>
        </h5>

        <p className="mb-6 w-80 text-xs text-gray-500 text-center">
          This page is protected by Google reCAPTCHA to ensure you're not a bot.{" "}
          <span className="text-white hover:cursor-pointer">Learn more</span>
        </p>

        <p className="text-center text-sm">
          New to Netflix?{" "}
          <span
            onClick={ToggleClick}
            className="text-white hover:cursor-pointer underline"
          >
            {isSignIn ? "Sign Up Now" : "Sign In now"}
          </span>
        </p>
      </div>
    </div>
  )
}

export default Login