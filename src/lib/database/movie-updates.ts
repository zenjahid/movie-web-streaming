import { createClient } from '@/lib/supabase/server'

export interface MovieUpdateRecord {
  id?: number
  total_movies_before?: number
  total_movies_after?: number
  new_movies_added?: number
  updated_movies_count?: number
  deleted_movies_count?: number
  update_source?: string
  update_status?: 'pending' | 'in_progress' | 'completed' | 'failed'
  notes?: string
}

/**
 * Insert a new movie update record
 */
export async function insertMovieUpdateRecord(record: MovieUpdateRecord) {
  const supabase = createClient()
  
  // If ID is provided, we're updating an existing record
  if (record.id) {
    const { data, error } = await supabase
      .from('movie_updates')
      .update(record)
      .eq('id', record.id)
      .select()
      .single()

    if (error) {
      console.error('Error updating movie update record:', error)
      return { data: null, error }
    }

    return { data, error: null }
  }
  
  // Otherwise, insert a new record
  const { data, error } = await supabase
    .from('movie_updates')
    .insert({
      ...record,
      update_timestamp: new Date().toISOString()
    })
    .select()
    .single()

  if (error) {
    console.error('Error inserting movie update record:', error)
    return { data: null, error }
  }

  return { data, error: null }
}

/**
 * Get the latest movie update record
 */
export async function getLatestMovieUpdate() {
  const supabase = createClient()
  
  const { data, error } = await supabase
    .from('movie_updates')
    .select('*')
    .order('update_timestamp', { ascending: false })
    .limit(1)
    .single()

  if (error) {
    console.error('Error fetching latest movie update:', error)
    return { data: null, error }
  }

  return { data, error: null }
}

/**
 * Get recent movie update records
 */
export async function getRecentMovieUpdates(limit: number = 10) {
  const supabase = createClient()
  
  const { data, error } = await supabase
    .from('movie_updates')
    .select('*')
    .order('update_timestamp', { ascending: false })
    .limit(limit)

  if (error) {
    console.error('Error fetching recent movie updates:', error)
    return { data: null, error }
  }

  return { data, error: null }
}