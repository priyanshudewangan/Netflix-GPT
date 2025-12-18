import { TMDB_OPTIONS } from "./constants";

export const fetchMoviesByGenres = async (genreIds) => {
  const res = await fetch(
    `https://api.themoviedb.org/3/discover/movie?with_genres=${genreIds}&sort_by=popularity.desc`,
    TMDB_OPTIONS
  );

  const data = await res.json();
  return data.results;
};