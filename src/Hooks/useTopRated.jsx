import React, { useEffect } from 'react'
import { Top_Rated_Options } from '../utils/constants'
import { useDispatch } from 'react-redux'
import { addTopRatedMovies } from '../utils/movieSlice';

const useTopRated = () => {
    const dispatch = useDispatch();
    const topRated = async() => {
        const data = await fetch("https://api.themoviedb.org/3/tv/top_rated?language=en-US&page=1",
            Top_Rated_Options
        );
        const json = await data.json();
        dispatch(addTopRatedMovies(json.results));
    }

    useEffect(() => {
        topRated();
    },[])

}

export default useTopRated