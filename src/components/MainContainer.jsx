import React from 'react'
import { useSelector } from 'react-redux'
import VideoTitle from './VideoTitle'
import VideoBg from './VideoBg'

const MainContainer = () => {

    const movies = useSelector((store) => store.movies?.nowPlayingMovies)
    if (!movies) return null;
    const mainMovie = movies[0];
    console.log(mainMovie);

    const { original_title, overview, id } = mainMovie;

    return (
        <div className="relative w-full min-h-screen z-0">
            {/* Background video */}
            <VideoBg movieId={id} />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent z-0"></div>
            
            {/* Overlay content */}
            <div className="relative z-10">
                <VideoTitle title={original_title} overview={overview} />
            </div>
        </div>
    )
}

export default MainContainer