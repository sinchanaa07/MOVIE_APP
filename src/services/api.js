

const API_KEY = "605ad83f"; // replace with your valid key
const BASE_URL = "https://www.omdbapi.com/";

export const searchMovies = async (query) => {
  const res = await fetch(`${BASE_URL}?s=${encodeURIComponent(query)}&apikey=${API_KEY}`);
  return res.json();
};

export const getMovieDetails = async (id) => {
  const res = await fetch(`${BASE_URL}?i=${id}&apikey=${API_KEY}`);
  return res.json();
};