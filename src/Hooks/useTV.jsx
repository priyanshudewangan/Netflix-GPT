import React, { useEffect } from 'react'
import { TV_Options } from '../utils/constants'
import { useDispatch } from 'react-redux'
import { addTV } from '../utils/movieSlice'

const useTV = () => {
    const dispatch = useDispatch();
    const Tv = async () => {
        const data = await fetch("https://api.themoviedb.org/3/trending/tv/day?language=en-US",
            TV_Options
        );
        const json = await data.json();
        dispatch(addTV(json.results));
    }

    useEffect(() => {
        Tv();
    },[])
}

export default useTV