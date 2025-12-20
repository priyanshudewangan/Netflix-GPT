import React from 'react'
import { useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from 'react-redux';
//this useSelector reads data from redux store

import { signOut } from 'firebase/auth';
import { auth } from '../utils/firebase';
import { toggleGptSearchView } from '../utils/GptSlice';


const Header = () => {

  const user = useSelector((store) => store.user);

  const navigate = useNavigate();

  const dispatch = useDispatch();
  const handleButtonClick = () => {
    //Toogle GPT search
    dispatch(toggleGptSearchView(true));

  }

  //making signOut feature
  const handleSignOut = () => {
    signOut(auth).then(() => {
      navigate("/");
    });
  };

  const handleClick = () => {
    if (user) {
      // dispatch(toggleGptSearchView(false));
      navigate("/browse");
    } else {
      navigate("/");
    }
  };

  return (
    <div className='absolute top-0 left-0 w-full h-16 md:h-20 px-4 md:px-6 bg-gradient-to-b from-black to-transparent flex items-center justify-between z-50'>
      <img
        onClick={handleClick}
        className='w-[90px] md:w-[120px] cursor-pointer'
        src='https://images.ctfassets.net/y2ske730sjqp/821Wg4N9hJD8vs5FBcCGg/9eaf66123397cc61be14e40174123c40/Vector__3_.svg?w=460'
        alt='Netflix Logo'
      />

      {user ? (
        <div className="flex items-center gap-2 md:gap-4">
          <button 
            onClick={handleButtonClick}
            className="hidden md:block bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium transition">
            GPT Search
          </button>
          <img
            src="https://wallpapers.com/images/hd/netflix-profile-pictures-1000-x-1000-qo9h82134t9nv0j0.jpg"
            alt="user avatar"
            className="w-7 h-7 md:w-8 md:h-8 rounded-full cursor-pointer border border-white"
          />
          <button
            onClick={handleSignOut}
            className="hidden md:block text-white text-sm hover:underline"
          >
            Sign Out
          </button>
        </div>
      ) : (
        <button
          className="text-white text-xs md:text-sm"
          onClick={() => navigate("/login")}
        >
          Sign In
        </button>
      )}

    </div>
  )
}

export default Header