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
        <div className="relative w-full h-screen overflow-hidden">
            {/* Background video */}
            <VideoBg movieId={id} />

            {/* Overlay content */}
            <div className="relative z-10">
                <VideoTitle title={original_title} overview={overview} />
            </div>
        </div>
    )
}

export default MainContainer