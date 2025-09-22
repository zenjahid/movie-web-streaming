-- Create a table to track movie updates
CREATE TABLE IF NOT EXISTS movie_updates (
  id SERIAL PRIMARY KEY,
  update_timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  total_movies_before INTEGER DEFAULT 0,
  total_movies_after INTEGER DEFAULT 0,
  new_movies_added INTEGER DEFAULT 0,
  updated_movies_count INTEGER DEFAULT 0,
  deleted_movies_count INTEGER DEFAULT 0,
  update_source TEXT,
  update_status TEXT DEFAULT 'completed',
  notes TEXT
);

-- Add indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_movie_updates_timestamp ON movie_updates(update_timestamp);
CREATE INDEX IF NOT EXISTS idx_movie_updates_status ON movie_updates(update_status);

-- Enable RLS (Row Level Security)
ALTER TABLE movie_updates ENABLE ROW LEVEL SECURITY;

-- Create policy to allow admin users to read and write
CREATE POLICY "Admins can manage movie updates" ON movie_updates
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE profiles.id = auth.uid() 
      AND profiles.role = 'admin'
    )
  );

-- Grant permissions
GRANT ALL ON TABLE movie_updates TO authenticated;
GRANT ALL ON SEQUENCE movie_updates_id_seq TO authenticated;