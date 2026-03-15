import React, { useState, useEffect } from "react";
import SearchBar from "./SearchBar";
import MovieCard from "./MovieCard";

function App() {

  const [title, setTitle] = useState("");
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {

    if (title === "") return;

    const fetchMovie = async () => {
      const response = await fetch(
        `https://www.omdbapi.com/?t=${title}&apikey=f28eabc0`
      );

      const data = await response.json();

      if (data.Response === "False") {
        setError("Movie not found");
        setMovie(null);
      } else {
        setMovie(data);
        setError("");
      }
    };

    fetchMovie();

  }, [title]);

  return (
    <div style={{ textAlign: "center" }}>

      <h1 className='text-success'>Movie Search App</h1>

      <SearchBar setTitle={setTitle} />

      {error && <h2>{error}</h2>}

      {movie && <MovieCard movie={movie} />}

    </div>
  );
}
export default App
