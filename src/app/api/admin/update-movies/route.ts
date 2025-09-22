import { NextRequest, NextResponse } from 'next/server'
import { isUserAdmin } from '@/lib/auth-server'
import { insertMovieUpdateRecord } from '@/lib/database/movie-updates'

export async function POST(request: NextRequest) {
  try {
    // Check if user is admin
    const isAdmin = await isUserAdmin()
    
    if (!isAdmin) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      )
    }

    // Record the start of the update process
    const { data: updateRecord, error: insertError } = await insertMovieUpdateRecord({
      update_status: 'in_progress',
      update_source: 'admin_manual_update',
      notes: 'Started manual movie update process'
    })

    if (insertError) {
      console.error('Error creating update record:', insertError)
    }

    // Create AbortController for timeout (2 minutes)
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 120000)

    try {
      // Call external API
      const response = await fetch('https://recommend-movie-content-based.onrender.com/update-movies', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        signal: controller.signal,
      })

      clearTimeout(timeoutId)

      if (!response.ok) {
        // Record the failure
        if (updateRecord?.id) {
          await insertMovieUpdateRecord({
            id: updateRecord.id,
            update_status: 'failed',
            notes: `External API error: ${response.status} ${response.statusText}`
          })
        }
        
        throw new Error(`External API error: ${response.status} ${response.statusText}`)
      }

      // Get response data
      const data = await response.text()
      
      // Try to parse the response to get movie counts
      let movieData
      try {
        movieData = typeof data === 'string' ? JSON.parse(data) : data
      } catch (parseError) {
        console.error('Error parsing response data:', parseError)
        movieData = {}
      }
      
      // Extract movie counts if available
      const functionResponse = movieData.function_response || {}
      const newMoviesAdded = functionResponse.newMoviesAdded || 0
      const totalMovies = movieData.total_movies || 0
      
      // Record the successful completion
      if (updateRecord?.id) {
        await insertMovieUpdateRecord({
          id: updateRecord.id,
          update_status: 'completed',
          new_movies_added: newMoviesAdded,
          total_movies_after: totalMovies,
          notes: `Successfully updated movies. Added ${newMoviesAdded} new movies.`
        })
      }
      
      return NextResponse.json({ 
        success: true, 
        message: 'Movies updated successfully',
        data: data 
      })
    } catch (fetchError) {
      clearTimeout(timeoutId)
      
      // Record the failure
      if (updateRecord?.id) {
        const errorMessage = fetchError instanceof Error ? fetchError.message : 'Unknown error'
        await insertMovieUpdateRecord({
          id: updateRecord.id,
          update_status: 'failed',
          notes: `Update failed: ${errorMessage}`
        })
      }
      
      if (fetchError instanceof Error && fetchError.name === 'AbortError') {
        return NextResponse.json(
          { 
            error: 'Request timeout',
            details: 'External service took too long to respond'
          },
          { status: 408 }
        )
      }
      
      throw fetchError
    }

  } catch (error) {
    console.error('Error updating movies:', error)
    return NextResponse.json(
      { 
        error: 'Failed to update movies',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
