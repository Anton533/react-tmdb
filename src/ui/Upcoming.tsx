import { useEffect, useState } from "react";

const API_KEY = "03dc6d0da664ba5eabf1962062f48d4c";
const BASE_URL = "https://api.themoviedb.org/3";

interface Movie {
  id: number;
  title: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
}

export function Upcoming() {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    async function getPopularMovies() {
      try {
        const response = await fetch(
          `${BASE_URL}/movie/upcoming?api_key=${API_KEY}&language=uk-UA`,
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
  }, []);

  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <div key={movie.id} className="movie-card">
          <img
            src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
            alt={movie.title}
          />
          <h3>{movie.title}</h3>
          <p>{movie.release_date}</p>
          <p>Рейтинг: {movie.vote_average}</p>
        </div>
      ))}
    </div>
  );
}
