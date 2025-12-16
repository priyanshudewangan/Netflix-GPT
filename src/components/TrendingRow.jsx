import { useEffect, useState } from "react"

const TrendingRow = () => {
    const [movies, setMovies] = useState([]);

    const IMG_URL = "https://image.tmdb.org/t/p/w300";

    useEffect(() => {
        fetch("https://api.themoviedb.org/3/trending/movie/week?language=en-US",
            {
                headers: {
                    accept: "application/json",
                    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`
                },
            })
            .then(res => res.json())
            .then(data => setMovies(data.results))
            .catch(err => console.log(err));
    }, []);
    return (
        <div className="px-12 py-8 bg-black text-white">
            <h2 className="text-2xl font-semibold mb-6">Trending Now</h2>

            <div className="flex gap-6 overflow-x-scroll scrollbar-hide">
                {movies.map((movie, index) => (
                    <div key={movie.id} className="relative flex-shrink-0">
                        <span
                         className="absolute -left-6 bottom-4 text-8xl font-extrabold text-white/70">
                            {index + 1}
                        </span>

                        <img
                            src={`${IMG_URL}${movie.poster_path}`}
                            alt={movie.title}
                            className="w-[160px] h-[240px] rounded-lg object-cover
                         hover:scale-110 transition-transform duration-300"
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default TrendingRow;