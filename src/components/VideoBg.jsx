import { useSelector } from 'react-redux';
import useMovieTrailer from '../Hooks/useMovieTrailer';

const VideoBg = ({ movieId }) => {
    // FIX: Changed trailerVideo to nowPlayingTrailer to match your Redux state
    const trailerVideo = useSelector((store) => store.movies?.nowPlayingTrailer);

    useMovieTrailer(movieId);

    // Safety check: Don't render if the video key isn't there yet
    if (!trailerVideo?.key) return null;

    return (
        <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="w-full aspect-video">
                <iframe
                    className="w-full h-full object-cover scale-140 pointer-events-none"
                    src={`https://www.youtube.com/embed/${trailerVideo.key}?autoplay=1&mute=1&loop=1&playlist=${trailerVideo.key}&controls=0&modestbranding=1&fs=0&disablekb=1&iv_load_policy=3&rel=0`} />
            </div>
        </div>
    );
};

export default VideoBg;