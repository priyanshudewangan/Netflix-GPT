import React from 'react'
import { useNavigate } from 'react-router-dom';

const PlayButton = () => {
    const navigate = useNavigate();
    const handleClick = () => {
        navigate("/browse");
    }
  return (
    <div className="min-h-screen bg-black flex items-center justify-center gap-10 flex-col">
      <h1 className="font-netflix font-bold uppercase text-white text-6xl tracking-[0.2em] text-center">
        Please go to
        <a
          href="https://www.netflix.com"
          target="_blank"
          rel="noopener noreferrer"
          className="ml-3 text-red-600 font-bold no-underline hover:text-red-500 transition"
        >
          NETFLIX
        </a>
      </h1>
      <button
        onClick={handleClick}
        className='text-white font-8xl p-10 bg-red-600 rounded-2xl hover:cursor-pointer' >
        Home Page
      </button>
    </div>
  );
};

export default PlayButton