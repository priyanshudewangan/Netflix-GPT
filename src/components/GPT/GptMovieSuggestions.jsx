import { useDispatch, useSelector } from "react-redux";
import MovieList from "../MovieList";
import { clearGptMovies } from "../../utils/GptSlice";

const GptMovieSuggestions = () => {
  const { movies, isLoading } = useSelector((store) => store.gpt);

  const dispatch = useDispatch();
  const handleClick = () => {
    dispatch(clearGptMovies());
  }

  if (isLoading) {
    return (
      <div className="px-6 py-8">
        <h2 className="text-white text-xl mb-4">Recommended for You</h2>
        <div className="flex gap-4 overflow-x-hidden">
          {Array(8)
            .fill("")
            .map((_, index) => (
              <div
                key={index}
                className="w-40 h-60 bg-gray-800 animate-pulse rounded"
              />
            ))}
        </div>


      </div>
    );
  }

  if (!movies) return null;

  return (
    <div>
      <MovieList title="Recommended for You" movies={movies} />
      <div className="pt-20 w-screen flex justify-center items-center text-white">
        <button
          onClick={handleClick}
          className=" bg-red-600 w-20 h-10 rounded-lg ">Clear All</button>
      </div>
    </div>
  )
};

export default GptMovieSuggestions;