import { useSelector } from 'react-redux';
import useMovieTrailer from '../Hooks/useMovieTrailer';

const VideoBg = ({ movieId }) => {
    // FIX: Changed trailerVideo to nowPlayingTrailer to match your Redux state
    const trailerVideo = useSelector((store) => store.movies?.nowPlayingTrailer); 

    useMovieTrailer(movieId);

    // Safety check: Don't render if the video key isn't there yet
    if (!trailerVideo?.key) return null;

    return (
        <div className='absolute top-0 left-0 w-screen h-full z-0'>
            <iframe 
                className="w-full h-full object-cover pointer-events-none" 
                src={`https://www.youtube.com/embed/${trailerVideo.key}?autoplay=1&mute=1&loop=1&playlist=${trailerVideo.key}&controls=0&rel=0&modestbranding=1&fs=0&disablekb=1&iv_load_policy=3`} 
                title="YouTube video player" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
            ></iframe>
        </div>
    );
};

export default VideoBg;