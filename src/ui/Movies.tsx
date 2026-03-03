import { useEffect, useState } from "react";
import { NavLink } from "react-router";

const API_KEY = import.meta.env.VITE_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

interface Movie {
  id: number;
  title: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
}

interface MoviesProps {
  category: "popular" | "now_playing" | "upcoming" | "top_rated";
}

export function Movies({ category }: MoviesProps) {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    async function getPopularMovies() {
      try {
        const response = await fetch(
          `${BASE_URL}/movie/${category}?api_key=${API_KEY}&language=uk-UA`,
        );

        if (!response.ok) {
          throw new Error(`Error: ${response.status}`);
        }

        const data = await response.json();
        console.log(data.results);
        setMovies(data.results);
      } catch (error) {
        console.error("Something go wrong:", error);
      }
    }
    getPopularMovies();
  }, [category]);

  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <div key={movie.id} className="movie-card">
          <NavLink to={`/movie/${movie.id}`}>
            <img
              src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
              alt={movie.title}
            />
          </NavLink>
          <h3>{movie.title}</h3>
          <p>{movie.release_date}</p>
          <p>Рейтинг: {movie.vote_average}</p>
        </div>
      ))}
    </div>
  );
}
