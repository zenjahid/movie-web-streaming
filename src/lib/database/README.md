# Database Migrations

This directory contains database migration files for the MovieApp project.

## Migration Files

1. `001_create_movie_updates_table.sql` - Creates the `movie_updates` table to track movie update operations

## Applying Migrations

To apply these migrations to your Supabase database:

1. Log in to your Supabase dashboard
2. Navigate to the SQL editor
3. Copy and paste the contents of the migration file
4. Run the SQL commands

## Movie Updates Table

The `movie_updates` table tracks information about movie update operations:

- `id`: Primary key
- `update_timestamp`: When the update occurred
- `total_movies_before`: Number of movies before the update
- `total_movies_after`: Number of movies after the update
- `new_movies_added`: Number of new movies added
- `updated_movies_count`: Number of existing movies updated
- `deleted_movies_count`: Number of movies removed
- `update_source`: Source of the update (e.g., 'admin_manual_update')
- `update_status`: Status of the update ('pending', 'in_progress', 'completed', 'failed')
- `notes`: Additional information about the update

## Usage

The movie update tracking is automatically used when admin users trigger movie updates through the admin panel.