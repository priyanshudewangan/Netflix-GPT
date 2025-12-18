import React from 'react'
import MovieList from './MovieList'
import { useSelector } from 'react-redux'

const SecondaryContainer = () => {
  const movies = useSelector((store) => store.movies);

  return (

    <div className="bg-black">
      <div className='relative z-20 -mt-[15vh] sm:-mt-[18vh] lg:-mt-[22vh] pl-15 bg-linear-to-b from transparent via-black/80 to-black px-6'>
        <MovieList title={"Popular"} movies={movies.popularMovies} />
        <MovieList title={"Top Rated"} movies={movies.topRated} />
        <MovieList title={"Now Playing"} movies={movies.nowPlayingMovies} />
        <MovieList title={"Upcoming"} movies={movies.upcomingMovies} />
        <MovieList title={"TV series"} movies={movies.tvSeries} />
      </div>
    </div>

  )
}

export default SecondaryContainer