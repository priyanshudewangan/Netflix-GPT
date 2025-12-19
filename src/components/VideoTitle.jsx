import React from 'react'
import { useNavigate } from 'react-router-dom'

const VideoTitle = ({title, overview}) => {

  const navigate = useNavigate();

  const handlePlayClick = () => {
    navigate("/PlayButton");
  }

  return (
    <div className='text-white px-6 sm:px-10 lg:px-20 pt-[20vh] sm:pt-[25vh] lg:pt-[30vh]'>
        <h1 className='text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 max-w-xl'>
          {title}
        </h1>
        <p className='text-white/80 text-sm sm:text-base lg:text-lg max-w-md sm:max-w-lg lg:max-w-xl line-clamp-4'>
          {overview}
        </p>

        <div className='flex flex-col sm:flex-row gap-4 text-black font-semibold pt-6 sm:pt-10'>
            <button onClick={handlePlayClick} className='flex items-center justify-center gap-2 px-6 h-12 rounded-sm bg-gray-50 cursor-pointer w-full sm:w-auto'> <span className='text-xl'>▶︎</span> Play</button>
            <button className='flex items-center justify-center gap-2 px-6 h-12 rounded-sm bg-gray-500 text-white cursor-pointer w-full sm:w-auto'><span className='text-xl'>ⓘ</span> More Info</button>
        </div>
    </div>
  ) 
}

export default VideoTitle