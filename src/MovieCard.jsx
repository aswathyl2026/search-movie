import React from 'react'

function MovieCard({movie}) {
  
  return (
    <div style={{ marginTop: "20px" }}>

      <img src={movie.Poster} alt={movie.Title} width="200" />

      <h2 className='text-danger'>{movie.Title}</h2>

      <p><b>Release Year:</b> {movie.Year}</p>

      <p><b>Rating:</b> {movie.imdbRating}</p>

      <p><b>Plot:</b> {movie.Plot}</p>

    </div>
  )
}

export default MovieCard
