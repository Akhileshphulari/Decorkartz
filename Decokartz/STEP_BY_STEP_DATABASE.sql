-- STEP 1: Create products table
CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  category TEXT NOT NULL,
  image_url TEXT,
  stock INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- STEP 2: Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  description TEXT,
  image_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- STEP 3: Disable RLS for development
ALTER TABLE products DISABLE ROW LEVEL SECURITY;
ALTER TABLE categories DISABLE ROW LEVEL SECURITY;

-- STEP 4: Grant permissions
GRANT ALL ON products TO anon, authenticated;
GRANT ALL ON categories TO anon, authenticated;

-- STEP 5: Insert sample categories
INSERT INTO categories (name, description, image_url) VALUES
  ('decor', 'Beautiful decorative items', '/placeholder.svg'),
  ('furniture', 'Stylish furniture pieces', '/placeholder.svg'),
  ('lighting', 'Elegant lighting solutions', '/placeholder.svg'),
  ('kitchen', 'Kitchen essentials', '/placeholder.svg'),
  ('bath', 'Bathroom accessories', '/placeholder.svg'),
  ('wall-decor', 'Wall art and decorations', '/placeholder.svg')
ON CONFLICT (name) DO NOTHING;

-- STEP 6: Insert sample products
INSERT INTO products (name, description, price, category, image_url, stock, is_active) VALUES
  ('Modern Ceramic Vase', 'Elegant ceramic vase perfect for any room', 2499.00, 'decor', 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=400', 25, true),
  ('Wooden Coffee Table', 'Handcrafted wooden coffee table', 15999.00, 'furniture', 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=400', 10, true),
  ('LED Pendant Light', 'Modern LED pendant light', 4999.00, 'lighting', 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=400', 15, true),
  ('Ceramic Dinner Set', '24-piece ceramic dinner set', 3999.00, 'kitchen', 'https://images.unsplash.com/photo-1584990347449-39b4aa02d0f6?w=400', 20, true),
  ('Bamboo Bath Mat', 'Eco-friendly bamboo bath mat', 1299.00, 'bath', 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=400', 30, true),
  ('Abstract Wall Art', 'Modern abstract canvas painting', 5999.00, 'wall-decor', 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=400', 12, true)
ON CONFLICT DO NOTHING;
