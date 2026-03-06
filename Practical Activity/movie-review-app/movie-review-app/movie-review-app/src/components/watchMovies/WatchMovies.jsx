import React from 'react';
import './WatchMovies.css';

export default function WatchMovies({ movie }) {
  const IMAGE_BASE = import.meta.env.VITE_IMAGE_BASE || 'https://image.tmdb.org/t/p/w500';
  const poster = movie.poster_path ? ${IMAGE_BASE} : '';

  return (
    <a
      className='movie-card'
      href={https://www.themoviedb.org/movie/}
      target='_blank'
      rel='noopener noreferrer'
    >
      <img
        className='movie-image'
        src={poster}
        alt={movie.title}
      />
      <div className='movie-details'>
        <h3 className='movie-name'>{movie.title}</h3>
        <div className='movie-meta'>
          <p className='movie-date'>{movie.release_date}</p>
          <p className='movie-rating'>Rating: {movie.vote_average}</p>
        </div>
      </div>
    </a>
  );
}
