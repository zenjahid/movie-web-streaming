export interface Movie {
  id: number
  title: string
  overview: string
  poster_path: string
  release_date: string
  vote_average: number
  genre_ids: number[]
  [key: string]: unknown
}

export interface MovieUpdate {
  id: number
  update_timestamp: string
  total_movies_before: number
  total_movies_after: number
  new_movies_added: number
  updated_movies_count: number
  deleted_movies_count: number
  update_source: string
  update_status: string
  notes: string
} 