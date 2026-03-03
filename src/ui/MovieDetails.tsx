import { useEffect, useState } from "react";
import { useParams } from "react-router";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_API_KEY;

interface Movie {
  title: string;
  overview: string;
  poster_path: string | null;
  genres: { id: number; name: string }[];
  production_countries: { name: string }[];
}

export function MovieDetails() {
  const [movie, setMivieDetails] = useState<Movie | null>(null);
  const { id } = useParams();
  useEffect(() => {
    async function getMovieDetails() {
      try {
        const response = await fetch(
          `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=uk-UA`,
        );

        if (!response.ok) {
          throw new Error(`Error: ${response.status}`);
        }

        const data = await response.json();
        console.log(data);
        setMivieDetails(data);
      } catch (error) {
        console.error("Something go wrong:", error);
      }
    }
    getMovieDetails();
  }, [id]);

  if (movie) {
    return (
      <div className="movie">
        {movie.poster_path && (
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            style={{ width: "300px" }}
          />
        )}
        <div className="movie__content">
          <div>
            <h1>{movie.title}</h1>
            <p>{movie.overview}</p>
          </div>
          <div>
            {movie.genres.map((ele) => (
              <p key={ele.id}>{ele.name}</p>
            ))}
          </div>
          <div>
            {movie.production_countries.map((ele, index) => (
              <p key={index}>{ele.name}</p>
            ))}
          </div>
        </div>
      </div>
    );
  } else {
    return <p>Something go wrong</p>;
  }
}
