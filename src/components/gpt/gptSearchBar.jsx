import { useState } from "react";
import { getMovieIntent } from "../../utils/aiClient";
import { GENRE_MAP } from "../../utils/genreMap";
import { fetchMoviesByGenres } from "../../utils/tmdbClient";
import { useDispatch } from "react-redux";
import { addGptMovies } from "../../utils/GptSlice";


const GptSearchBar = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch(); // ✅ FIX 1

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    try {
      const intent = await getMovieIntent(query);
      console.log("AI intent:", intent);

      const genreIds = intent.genres
        .map((g) => GENRE_MAP[g])
        .filter(Boolean)
        .join(",");

      console.log("Genre IDs:", genreIds);

      const movies = await fetchMoviesByGenres(genreIds);
      dispatch((addGptMovies(movies))); // ✅ works now

    } catch (err) {
      console.error("Failed to get AI intent", err);
    }
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex w-full max-w-xl gap-4 mx-auto mt-20"
    >
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="How are you feeling?"
        className="w-full p-4 rounded-md bg-gray-500/80 text-white placeholder-white/70"
      />
      <button
        type="submit"
        className="px-6 rounded-md bg-red-600 hover:bg-red-700 transition text-white"
      >
        Search
      </button>

    </form>
  );
};

export default GptSearchBar;