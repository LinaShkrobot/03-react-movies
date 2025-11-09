import axios from "axios";
import type { Movie } from "../types/movie";

interface MovieResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

interface FetchMoviesParams {
  query: string;
  page?: number;
}

const BASE_URL = import.meta.env.VITE_TMDB_URL;

const TOKEN = import.meta.env.VITE_TMDB_TOKEN;

export async function fetchMovies({
  query,
  page = 1,
}: FetchMoviesParams): Promise<Movie[]> {
  const config = {
    params: {
      query,
      page,
    },
    headers: {
      Authorization: `Bearer ${TOKEN}`,
    },
  };

  const response = await axios.get<MovieResponse>(
    `${BASE_URL}/3/search/movie`,
    config
  );

  return response.data.results;
}
