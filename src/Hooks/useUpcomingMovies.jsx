import React, { useEffect } from 'react'
import { Upcoming_Options } from '../utils/constants'
import { useDispatch } from 'react-redux'
import { addUpcomingMovies } from '../utils/movieSlice';

const useUpcomingMovies = () => {

    const dispatch = useDispatch();
  
    const upcoming = async() => {
        const data = await fetch("https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=1",
            Upcoming_Options
        );
        const json = await data.json();
        dispatch(addUpcomingMovies(json.results));
    }

    useEffect(() => {
        upcoming();
    },[])

}

export default useUpcomingMovies