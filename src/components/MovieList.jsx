import React from 'react'
import MovieCard from './MovieCard'

const MovieList = ({title, movies}) => {
    // console.log(title);
    // console.log(movies);
    if(!movies) return null;
    
  return (
    <div className='bg-transparent'>
        <h1 className='text-3xl font-bold bg-transparent text-white  py-4'>{title}</h1>
        <div className='flex gap-4 overflow-x-scroll'>
            {movies.map((movie,index) => (
                //Giving indexing
                <div key={movie.id} className='flex items-center gap-2'>
                    {/* Numbering */}
                    
                    {title=== "Now Playing" ? 

                      <span
                      className="text-transparent text-[10rem] font-extrabold -mr-8"
                      style={{ WebkitTextStroke: "4px gray" }}
                      >
                      {index + 1}
                    </span>
                    : null
                    }
                    {/* //poster card */}
                    <MovieCard key={movie.id} posterPath={movie.poster_path} />
                </div>
            ))}
        </div>
    </div>
  )
}

export default MovieList