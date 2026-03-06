import React, { useState, useEffect } from 'react';
import './Movies.css';
import WatchMovies from '../watchMovies/WatchMovies';

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const BASE_URL = import.meta.env.VITE_BASE_URL;
  const API_KEY = import.meta.env.VITE_API_KEY;

  useEffect(() => {
    async function fetchMovies() {
      try {
        const response = await fetch(${BASE_URL}/movie/popular?api_key=);
        const data = await response.json();
        setMovies(data.results || []);
      } catch (err) {
        console.error('Failed to fetch movies', err);
      }
    }
    fetchMovies();
  }, [BASE_URL, API_KEY]);

  return (
    <section className="movie-list">
      <header className="movie-header">
        <h2 className="movie-title">Popular Movies</h2>
      </header>

      <div className="movie-grid">
        {movies.map(movie => (
          <WatchMovies key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
