const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w1280';

{/*const APILINK =
  "https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=c90ba7bec175cef2af006c44cb6804ce&page=1";

const IMG_PATH = "https://image.tmdb.org/t/p/w1280";

const SEARCHAPI =
  "https://api.themoviedb.org/3/search/movie?api_key=c90ba7bec175cef2af006c44cb6804ce&query=";*/} 

export const fetchTrendingMovies = async () => {
  try {
    const response = await fetch(
      `${BASE_URL}/trending/movie/week?api_key=${API_KEY}`
    );
    return await response.json();
  } catch (error) {
    console.error('Error fetching trending movies:', error);
    return null;
  }
};

export const fetchMovieDetails = async (movieId) => {
  try {
    const response = await fetch(
      `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&append_to_response=videos,credits,similar`
    );
    return await response.json();
  } catch (error) {
    console.error('Error fetching movie details:', error);
    return null;
  }
};

export const searchMovies = async (query) => {
  try {
    const response = await fetch(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
    );
    return await response.json();
  } catch (error) {
    console.error('Error searching movies:', error);
    return null;
  }
};

export const fetchPopularMovies = async (page = 1) => {
  try {
    const response = await fetch(
      `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`
    );
    return await response.json();
  } catch (error) {
    console.error('Error fetching popular movies:', error);
    return null;
  }
};

export const fetchMoviesByGenre = async (genreId, page = 1) => {
  try {
    const response = await fetch(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&page=${page}`
    );
    return await response.json();
  } catch (error) {
    console.error('Error fetching movies by genre:', error);
    return null;
  }
};

export const getImageUrl = (path, width = 500) => {
  if (!path) return null;
  return `https://image.tmdb.org/t/p/w${width}${path}`;
};

export default {
  fetchTrendingMovies,
  fetchMovieDetails,
  searchMovies,
  fetchPopularMovies,
  fetchMoviesByGenre,
  getImageUrl,
};