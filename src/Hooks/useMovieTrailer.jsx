import { useDispatch } from "react-redux";
import options from '../utils/constants'
import { addTrailerVideo } from "../utils/movieSlice";
import { useEffect } from "react";


const useMovieTrailer = (movieId) => {


    const dispatch = useDispatch();

    const getMovieVideo = async () => {
        const data = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US`, options);
        const json = await data.json();

        const filterData = json.results.filter((video) => video.type === "Trailer");
        const trailer =
            filterData[1] ||
            json.results.find((video) => video.site === "YouTube");
        dispatch(addTrailerVideo(trailer));
    }

    useEffect(() => {
        if(movieId){
            getMovieVideo();
        }
    }, [movieId])


}

export default useMovieTrailer;