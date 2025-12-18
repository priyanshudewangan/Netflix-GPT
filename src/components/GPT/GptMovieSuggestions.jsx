import { useSelector } from "react-redux";
import MovieList from "../MovieList";

const GptMovieSuggestions = () => {
  const movies = useSelector((store) => store.gpt.movies);

  if (!movies) return null;

  return <MovieList title="Recommended for You" movies={movies} />;
};

export default GptMovieSuggestions;