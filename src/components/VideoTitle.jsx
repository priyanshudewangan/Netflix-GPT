import React from 'react'

const VideoTitle = ({title, overview}) => {
  return (
    <div className='text-white pt-40 px-20'>
        <h1 className='text-6xl font-bold'>{title}</h1>
        <p className='text-lg w-1/3 pt-10'>{overview}</p>

        <div className='flex text-black font-semibold pt-10'>
            <button className='flex items-center justify-center gap-2 w-30 h-12 rounded-sm bg-gray-50 cursor-pointer'> <span className='text-xl'>▶︎</span> Play</button>
            <button className='flex items-center justify-center gap-2 w-40 h-12 mx-4 rounded-sm bg-gray-500 text-white cursor-pointer'><span className='text-xl'>ⓘ</span> More Info</button>
        </div>
    </div>
  )
}

export default VideoTitle