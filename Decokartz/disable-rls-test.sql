-- Temporarily disable RLS to test if products show up
-- Run this in Supabase SQL Editor

ALTER TABLE products DISABLE ROW LEVEL SECURITY;
ALTER TABLE categories DISABLE ROW LEVEL SECURITY;

-- Grant public access
GRANT ALL ON products TO anon, authenticated;
GRANT ALL ON categories TO anon, authenticated;
