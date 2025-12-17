-- ============================================
-- DECOKARTZ - COMPLETE DATABASE SETUP
-- Email: akhileshphulari2004@gmail.com
-- ============================================

-- 1. CREATE PROFILES TABLE
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT UNIQUE,
  full_name TEXT,
  phone TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. CREATE CATEGORIES TABLE
CREATE TABLE IF NOT EXISTS categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. CREATE PRODUCTS TABLE
CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  category TEXT NOT NULL,
  image_url TEXT,
  stock INTEGER DEFAULT 0,
  average_rating DECIMAL(3,2) DEFAULT 0,
  review_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. CREATE CART_ITEMS TABLE
CREATE TABLE IF NOT EXISTS cart_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

-- 5. CREATE WISHLIST TABLE
CREATE TABLE IF NOT EXISTS wishlist (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

-- 6. CREATE ORDERS TABLE
CREATE TABLE IF NOT EXISTS orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  order_number TEXT UNIQUE,
  total_amount DECIMAL(10,2) NOT NULL,
  subtotal DECIMAL(10,2),
  tax_amount DECIMAL(10,2),
  shipping_cost DECIMAL(10,2),
  status TEXT DEFAULT 'pending',
  payment_status TEXT DEFAULT 'pending',
  payment_method TEXT,
  shipping_address TEXT,
  billing_address TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. CREATE ORDER_ITEMS TABLE
CREATE TABLE IF NOT EXISTS order_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  product_name TEXT,
  product_image TEXT,
  quantity INTEGER NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 8. CREATE REVIEWS TABLE
CREATE TABLE IF NOT EXISTS reviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 9. CREATE NOTIFICATIONS TABLE (Optional)
CREATE TABLE IF NOT EXISTS notifications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT DEFAULT 'info',
  read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 10. CREATE PAYMENT_TRANSACTIONS TABLE (Optional)
CREATE TABLE IF NOT EXISTS payment_transactions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  transaction_id TEXT UNIQUE,
  payment_method TEXT,
  amount DECIMAL(10,2),
  status TEXT DEFAULT 'pending',
  gateway_response JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- DISABLE ROW LEVEL SECURITY (FOR DEVELOPMENT)
-- ============================================

ALTER TABLE profiles DISABLE ROW LEVEL SECURITY;
ALTER TABLE categories DISABLE ROW LEVEL SECURITY;
ALTER TABLE products DISABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items DISABLE ROW LEVEL SECURITY;
ALTER TABLE wishlist DISABLE ROW LEVEL SECURITY;
ALTER TABLE orders DISABLE ROW LEVEL SECURITY;
ALTER TABLE order_items DISABLE ROW LEVEL SECURITY;
ALTER TABLE reviews DISABLE ROW LEVEL SECURITY;
ALTER TABLE notifications DISABLE ROW LEVEL SECURITY;
ALTER TABLE payment_transactions DISABLE ROW LEVEL SECURITY;

-- ============================================
-- GRANT PERMISSIONS
-- ============================================

GRANT ALL ON profiles TO anon, authenticated;
GRANT ALL ON categories TO anon, authenticated;
GRANT ALL ON products TO anon, authenticated;
GRANT ALL ON cart_items TO anon, authenticated;
GRANT ALL ON wishlist TO anon, authenticated;
GRANT ALL ON orders TO anon, authenticated;
GRANT ALL ON order_items TO anon, authenticated;
GRANT ALL ON reviews TO anon, authenticated;
GRANT ALL ON notifications TO anon, authenticated;
GRANT ALL ON payment_transactions TO anon, authenticated;

-- ============================================
-- SKIP CATEGORIES (Already exists in your database)
-- ============================================

-- ============================================
-- CREATE INDEXES FOR PERFORMANCE
-- ============================================

CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_cart_items_user ON cart_items(user_id);
CREATE INDEX IF NOT EXISTS idx_wishlist_user ON wishlist(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_reviews_product ON reviews(product_id);

-- ============================================
-- CREATE FUNCTION TO UPDATE ORDER NUMBER
-- ============================================

CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TRIGGER AS $$
BEGIN
  NEW.order_number := 'DK' || TO_CHAR(NOW(), 'YYYYMMDD') || LPAD(NEXTVAL('order_number_seq')::TEXT, 6, '0');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create sequence for order numbers
CREATE SEQUENCE IF NOT EXISTS order_number_seq START 1;

-- Create trigger
DROP TRIGGER IF EXISTS set_order_number ON orders;
CREATE TRIGGER set_order_number
  BEFORE INSERT ON orders
  FOR EACH ROW
  WHEN (NEW.order_number IS NULL)
  EXECUTE FUNCTION generate_order_number();

-- ============================================
-- SAMPLE PRODUCTS (10 per category)
-- ============================================

-- Furniture Products
INSERT INTO products (name, description, price, category, image_url, stock) VALUES
('Modern Sofa Set', 'Comfortable 3-seater sofa with premium fabric', 45000, 'furniture', 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800', 15),
('Wooden Dining Table', '6-seater solid wood dining table', 35000, 'furniture', 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800', 12),
('King Size Bed', 'Luxury king size bed with storage', 55000, 'furniture', 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800', 8),
('Office Chair', 'Ergonomic office chair with lumbar support', 12000, 'furniture', 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800', 25),
('Bookshelf Unit', '5-tier wooden bookshelf', 18000, 'furniture', 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800', 20),
('Coffee Table', 'Glass top coffee table with wooden legs', 8500, 'furniture', 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=800', 30),
('Wardrobe Cabinet', '3-door wardrobe with mirror', 42000, 'furniture', 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800', 10),
('TV Stand', 'Modern TV unit with storage', 15000, 'furniture', 'https://images.unsplash.com/photo-1565183928294-7d22f2d8ab2d?w=800', 18),
('Recliner Chair', 'Leather recliner with footrest', 28000, 'furniture', 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800', 14),
('Study Table', 'Compact study table with drawers', 9500, 'furniture', 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800', 22)
ON CONFLICT DO NOTHING;

-- Lighting Products
INSERT INTO products (name, description, price, category, image_url, stock) VALUES
('Crystal Chandelier', 'Elegant crystal chandelier', 35000, 'lighting', 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800', 8),
('LED Ceiling Light', 'Modern LED ceiling fixture', 4500, 'lighting', 'https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=800', 45),
('Floor Lamp', 'Adjustable floor reading lamp', 6500, 'lighting', 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800', 30),
('Table Lamp', 'Bedside table lamp with shade', 3500, 'lighting', 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=800', 50),
('Pendant Light', 'Industrial pendant light', 5500, 'lighting', 'https://images.unsplash.com/photo-1565183997392-2f5d8a6e6e0a?w=800', 35),
('Wall Sconce', 'Modern wall sconce pair', 4500, 'lighting', 'https://images.unsplash.com/photo-1534105615216-e3c6bc6d2e7e?w=800', 40),
('Track Lighting', '4-light track lighting kit', 8500, 'lighting', 'https://images.unsplash.com/photo-1565183997392-2f5d8a6e6e0a?w=800', 25),
('Desk Lamp', 'LED desk lamp with USB port', 2500, 'lighting', 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=800', 60),
('String Lights', 'Decorative fairy string lights', 1500, 'lighting', 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800', 80),
('Smart Bulb Set', 'WiFi smart LED bulbs 4-pack', 3500, 'lighting', 'https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=800', 55)
ON CONFLICT DO NOTHING;

-- Decor Products
INSERT INTO products (name, description, price, category, image_url, stock) VALUES
('Decorative Vase', 'Ceramic vase with floral design', 2500, 'decor', 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800', 45),
('Wall Mirror', 'Round decorative wall mirror', 4500, 'decor', 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=800', 30),
('Throw Pillows Set', 'Set of 4 decorative cushions', 3500, 'decor', 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800', 50),
('Area Rug', 'Modern geometric area rug 5x7', 8500, 'decor', 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800', 20),
('Photo Frames Set', 'Set of 6 wooden photo frames', 2500, 'decor', 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=800', 55),
('Candle Holders', 'Set of 3 metal candle holders', 1800, 'decor', 'https://images.unsplash.com/photo-1602874801006-e24b3e2a4e8f?w=800', 60),
('Artificial Plant', 'Faux succulent in ceramic pot', 1500, 'decor', 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800', 70),
('Decorative Bowl', 'Handcrafted wooden bowl', 2200, 'decor', 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800', 40),
('Wall Clock', 'Modern minimalist wall clock', 3500, 'decor', 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=800', 35),
('Throw Blanket', 'Soft knitted throw blanket', 2800, 'decor', 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800', 45)
ON CONFLICT DO NOTHING;

-- Kitchen Products
INSERT INTO products (name, description, price, category, image_url, stock) VALUES
('Dinnerware Set', '24-piece ceramic dinnerware set', 8500, 'kitchen', 'https://images.unsplash.com/photo-1584990347449-39b4aa02d0f6?w=800', 25),
('Cookware Set', '10-piece non-stick cookware', 12000, 'kitchen', 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800', 18),
('Knife Set', 'Professional 8-piece knife set', 6500, 'kitchen', 'https://images.unsplash.com/photo-1593618998160-e34014e67546?w=800', 30),
('Glassware Set', 'Set of 12 drinking glasses', 3500, 'kitchen', 'https://images.unsplash.com/photo-1572635148818-ef6fd45eb394?w=800', 40),
('Storage Containers', '20-piece food storage set', 4500, 'kitchen', 'https://images.unsplash.com/photo-1584990347449-39b4aa02d0f6?w=800', 35),
('Cutting Board Set', 'Bamboo cutting boards 3-pack', 2500, 'kitchen', 'https://images.unsplash.com/photo-1593618998160-e34014e67546?w=800', 50),
('Utensil Set', 'Stainless steel utensil set', 3500, 'kitchen', 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800', 45),
('Spice Rack', 'Rotating spice rack with jars', 2800, 'kitchen', 'https://images.unsplash.com/photo-1584990347449-39b4aa02d0f6?w=800', 38),
('Coffee Maker', 'Programmable drip coffee maker', 8500, 'kitchen', 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=800', 22),
('Mixing Bowl Set', 'Stainless steel mixing bowls', 3200, 'kitchen', 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800', 42)
ON CONFLICT DO NOTHING;

-- Bath Products
INSERT INTO products (name, description, price, category, image_url, stock) VALUES
('Towel Set', 'Luxury cotton towel set 6-piece', 4500, 'bath', 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800', 35),
('Shower Curtain', 'Waterproof fabric shower curtain', 1800, 'bath', 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800', 50),
('Bath Mat', 'Non-slip memory foam bath mat', 1500, 'bath', 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800', 60),
('Soap Dispenser Set', '4-piece bathroom accessory set', 2500, 'bath', 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800', 45),
('Storage Basket', 'Woven storage basket set', 2200, 'bath', 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800', 40),
('Toilet Brush Set', 'Modern toilet brush holder', 1200, 'bath', 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800', 55),
('Bathroom Mirror', 'LED backlit bathroom mirror', 8500, 'bath', 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800', 15),
('Robe Hooks', 'Set of 4 wall-mounted hooks', 1500, 'bath', 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800', 65),
('Toothbrush Holder', 'Ceramic toothbrush holder', 800, 'bath', 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800', 70),
('Shower Caddy', 'Rust-proof shower organizer', 2500, 'bath', 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800', 42)
ON CONFLICT DO NOTHING;

-- Wall Decor Products
INSERT INTO products (name, description, price, category, image_url, stock) VALUES
('Canvas Wall Art', 'Abstract canvas print 3-piece', 6500, 'wall-decor', 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=800', 28),
('Metal Wall Sculpture', 'Modern metal wall art', 8500, 'wall-decor', 'https://images.unsplash.com/photo-1582037928769-181f2644ecb7?w=800', 20),
('Floating Shelves', 'Set of 3 floating wall shelves', 3500, 'wall-decor', 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800', 40),
('Wall Tapestry', 'Bohemian wall hanging tapestry', 2800, 'wall-decor', 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=800', 35),
('Framed Poster', 'Vintage travel poster framed', 3500, 'wall-decor', 'https://images.unsplash.com/photo-1582037928769-181f2644ecb7?w=800', 45),
('Wall Decals', 'Removable wall decal set', 1500, 'wall-decor', 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=800', 60),
('Macrame Wall Hanging', 'Handmade macrame art', 3200, 'wall-decor', 'https://images.unsplash.com/photo-1582037928769-181f2644ecb7?w=800', 32),
('Gallery Wall Set', '9-piece photo gallery set', 5500, 'wall-decor', 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=800', 25),
('Wooden Wall Art', 'Rustic wooden wall panel', 4500, 'wall-decor', 'https://images.unsplash.com/photo-1582037928769-181f2644ecb7?w=800', 30),
('Mirror Wall Decor', 'Decorative mirror set of 5', 4200, 'wall-decor', 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=800', 28)
ON CONFLICT DO NOTHING;

-- New Arrivals Products
INSERT INTO products (name, description, price, category, image_url, stock) VALUES
('Smart Home Hub', 'Voice-controlled smart hub', 12000, 'new-arrivals', 'https://images.unsplash.com/photo-1558089687-e1c6e5e9c10e?w=800', 20),
('Wireless Charger', 'Fast wireless charging pad', 2500, 'new-arrivals', 'https://images.unsplash.com/photo-1591290619762-c588f7e8e2f4?w=800', 50),
('Air Purifier', 'HEPA air purifier for home', 15000, 'new-arrivals', 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800', 15),
('Robot Vacuum', 'Smart robot vacuum cleaner', 25000, 'new-arrivals', 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=800', 10),
('Essential Oil Diffuser', 'Ultrasonic aroma diffuser', 3500, 'new-arrivals', 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800', 40),
('Smart Doorbell', 'Video doorbell with camera', 8500, 'new-arrivals', 'https://images.unsplash.com/photo-1558089687-e1c6e5e9c10e?w=800', 22),
('Electric Kettle', 'Temperature control kettle', 4500, 'new-arrivals', 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=800', 35),
('Massage Gun', 'Deep tissue massage device', 6500, 'new-arrivals', 'https://images.unsplash.com/photo-1591290619762-c588f7e8e2f4?w=800', 28),
('Smart Scale', 'Digital body composition scale', 3500, 'new-arrivals', 'https://images.unsplash.com/photo-1591290619762-c588f7e8e2f4?w=800', 32),
('Portable Speaker', 'Waterproof Bluetooth speaker', 5500, 'new-arrivals', 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800', 45)
ON CONFLICT DO NOTHING;

-- ============================================
-- SETUP COMPLETE!
-- ============================================
-- Run this script in Supabase SQL Editor
-- Email: akhileshphulari2004@gmail.com
-- Project: Decokartz
-- ============================================
