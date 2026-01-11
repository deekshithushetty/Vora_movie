const TOKEN = import.meta.env.VITE_TMDB_TOKEN
const BASE_URL = 'https://api.themoviedb.org/3'

const options = {
  headers: {
    Authorization: `Bearer ${TOKEN}`,
    'Content-Type': 'application/json'
  }
}

export const getPopularMovies = async (page = 1) => {
  const res = await fetch(
    `${BASE_URL}/movie/popular?page=${page}`,
    options
  )
  const data = await res.json()
  return data
}

export const getTrendingMovies = async (page = 1) => {
  const res = await fetch(
    `${BASE_URL}/trending/movie/week?page=${page}`,
    options
  )
  const data = await res.json()
  return data
}

export const getLatestMovies = async (page = 1) => {
  const res = await fetch(
    `${BASE_URL}/movie/now_playing?page=${page}`,
    options
  )
  const data = await res.json()
  return data
}

export const getMovieDetails = async (movieId) => {
  const res = await fetch(
    `${BASE_URL}/movie/${movieId}`,
    options
  )
  const data = await res.json()
  return data
}

export const searchMoviesTMDB = async (query, page = 1) => {
  const res = await fetch(
    `${BASE_URL}/search/movie?query=${query}&page=${page}`,
    options
  )
  const data = await res.json()
  return data
}

export const getMovieCredits = async (id) => {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${id}/credits`,
    {
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
      },
    }
  );

  return res.json();
};


