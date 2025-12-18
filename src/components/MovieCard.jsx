import React from 'react'
import { IMAGE_URL } from '../utils/constants'

const MovieCard = ({posterPath}) => {

    // console.log(posterPath);
    
  return (
    <div className="w-40 flex-shrink-0 overflow-hidden rounded-md">
        <img
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-115"
          src={IMAGE_URL + posterPath}
          alt="Movie poster"
        />
    </div>
  )
}

export default MovieCard