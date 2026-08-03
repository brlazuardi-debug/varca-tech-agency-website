-- Migration: Add skills and timestamps to team_members
-- Run this on your Neon database

-- Add skills column (text array)
ALTER TABLE team_members ADD COLUMN IF NOT EXISTS skills TEXT[] DEFAULT '{}';

-- Add updated_at column if not exists
ALTER TABLE team_members ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT NOW();

-- Add created_at column if not exists (some tables might already have it)
-- ALTER TABLE team_members ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT NOW();

-- Grant permissions if needed (for Neon)
-- GRANT ALL PRIVILEGES ON TABLE team_members TO your_user;

SELECT 'Migration completed successfully' as status;
