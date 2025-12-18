import React, { useEffect } from 'react'
import { Popular_Options } from '../utils/constants'
import { useDispatch } from 'react-redux'
import { addPopularMovies } from '../utils/movieSlice';

const usePopular = () => {

    const dispatch = useDispatch();

    const getPopularMovies = async () => {
        const data = await fetch(
            "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1", 
            Popular_Options);
        const json = await data.json();
        console.log(json);
        dispatch(addPopularMovies(json.results));
    }

    useEffect(() => {
        getPopularMovies();
    },[])

    
}

export default usePopular