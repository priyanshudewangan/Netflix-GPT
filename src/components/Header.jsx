import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div className='absolute w-full z-1 bg-gradient-to-b from-black to-transparent flex items-center justify-between'>
      <img  
        className='min-w-[100px] w-[12%] p-5' 
        src='https://images.ctfassets.net/y2ske730sjqp/821Wg4N9hJD8vs5FBcCGg/9eaf66123397cc61be14e40174123c40/Vector__3_.svg?w=460' 
        alt='Netflix Logo' 
      />

      {/* <Link to="/login"> */}
        <button className='hover:cursor-pointer w-[70px] text-[14px] text-white flex justify-center flex-row border-solid p-2 rounded-[5px] bg-red-600 mr-3.5'>
          Sign In
        </button>
      {/* </Link> */}
    </div>
  )
}

export default Header