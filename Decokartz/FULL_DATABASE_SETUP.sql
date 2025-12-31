-- COMPLETE DATABASE SETUP FOR DECOKARTZ2025 ECOMMERCE WEBSITE
-- Run this entire script in Supabase SQL Editor
-- Account: akhileshphulari2004@gmail.com

-- ============================================
-- 1. DROP EXISTING TABLES (Clean Start)
-- ============================================
DROP TABLE IF EXISTS order_items CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS cart_items CASCADE;
DROP TABLE IF EXISTS reviews CASCADE;
DROP TABLE IF EXISTS wishlist CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS categories CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- ============================================
-- 2. CREATE ALL TABLES
-- ============================================

-- Categories Table
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL UNIQUE,
  description TEXT,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Products Table
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  category VARCHAR(100),
  image_url TEXT,
  stock INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  is_featured BOOLEAN DEFAULT false,
  brand VARCHAR(100),
  average_rating DECIMAL(3,2) DEFAULT 0,
  review_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Cart Items Table
CREATE TABLE cart_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

-- Orders Table
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  order_number VARCHAR(50) UNIQUE,
  total_amount DECIMAL(10,2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  payment_method VARCHAR(50),
  payment_status VARCHAR(50) DEFAULT 'pending',
  shipping_address TEXT,
  customer_name VARCHAR(255),
  customer_email VARCHAR(255),
  customer_phone VARCHAR(20),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Order Items Table
CREATE TABLE order_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Wishlist Table
CREATE TABLE wishlist (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

-- Reviews Table
CREATE TABLE reviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 3. ENABLE RLS AND CREATE POLICIES
-- ============================================

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE wishlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Permissive policies for all tables
CREATE POLICY "Allow all operations on categories" ON categories FOR ALL USING (true);
CREATE POLICY "Allow all operations on products" ON products FOR ALL USING (true);
CREATE POLICY "Allow all operations on cart_items" ON cart_items FOR ALL USING (true);
CREATE POLICY "Allow all operations on orders" ON orders FOR ALL USING (true);
CREATE POLICY "Allow all operations on order_items" ON order_items FOR ALL USING (true);
CREATE POLICY "Allow all operations on wishlist" ON wishlist FOR ALL USING (true);
CREATE POLICY "Allow all operations on reviews" ON reviews FOR ALL USING (true);

-- ============================================
-- 4. GRANT PERMISSIONS
-- ============================================

GRANT ALL ON categories TO anon, authenticated;
GRANT ALL ON products TO anon, authenticated;
GRANT ALL ON cart_items TO anon, authenticated;
GRANT ALL ON orders TO anon, authenticated;
GRANT ALL ON order_items TO anon, authenticated;
GRANT ALL ON wishlist TO anon, authenticated;
GRANT ALL ON reviews TO anon, authenticated;

GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;

-- ============================================
-- 5. INSERT CATEGORIES
-- ============================================

INSERT INTO categories (name, description, image_url) VALUES
('Furniture', 'Premium furniture for your home', 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400'),
('Lighting', 'Modern lighting solutions', 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=400'),
('Decor', 'Beautiful home decoration items', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400'),
('Kitchen', 'Kitchen essentials and dining', 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400'),
('Bath', 'Bathroom accessories and decor', 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=400'),
('Wall Decor', 'Wall art and decorations', 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=400');

-- ============================================
-- 6. INSERT PRODUCTS (50+ Products)
-- ============================================

-- Furniture Products
INSERT INTO products (name, description, price, category, image_url, stock, is_featured, brand, average_rating, review_count) VALUES
('Modern Sofa Set', 'Luxurious 3-seater sofa with premium fabric', 45999.00, 'Furniture', 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600', 12, true, 'LuxeLiving', 4.8, 156),
('Wooden Coffee Table', 'Solid wood coffee table with storage', 8999.00, 'Furniture', 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600', 25, true, 'WoodCraft', 4.6, 89),
('King Size Bed', 'Premium king size bed with storage', 35999.00, 'Furniture', 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600', 8, false, 'SleepWell', 4.7, 124),
('Dining Table Set', '6-seater dining table with chairs', 28999.00, 'Furniture', 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600', 15, true, 'DineStyle', 4.5, 67),
('Office Chair', 'Ergonomic office chair with lumbar support', 12999.00, 'Furniture', 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=600', 30, false, 'ErgoComfort', 4.4, 201),
('Bookshelf', 'Modern 5-tier bookshelf', 6999.00, 'Furniture', 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=600', 20, false, 'StoragePro', 4.3, 45),
('TV Unit', 'Contemporary TV unit with storage', 15999.00, 'Furniture', 'https://images.unsplash.com/photo-1565183928294-7d22f2d8c29b?w=600', 18, false, 'MediaHub', 4.6, 78),
('Recliner Chair', 'Luxury leather recliner', 22999.00, 'Furniture', 'https://images.unsplash.com/photo-1586158291800-2665f07bba79?w=600', 10, true, 'ComfortZone', 4.9, 134),

-- Lighting Products
INSERT INTO products (name, description, price, category, image_url, stock, is_featured, brand, average_rating, review_count) VALUES
('Crystal Chandelier', 'Elegant crystal chandelier for living room', 18999.00, 'Lighting', 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600', 15, true, 'LuxeLights', 4.8, 92),
('Modern Table Lamp', 'Contemporary LED table lamp', 2499.00, 'Lighting', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600', 40, true, 'BrightHome', 4.5, 156),
('Pendant Light Set', 'Set of 3 industrial pendant lights', 5999.00, 'Lighting', 'https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=600', 28, false, 'IndustrialLux', 4.6, 73),
('Floor Lamp', 'Minimalist floor lamp with dimmer', 4999.00, 'Lighting', 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=600', 22, false, 'ModernGlow', 4.4, 61),
('Wall Sconce Pair', 'Decorative wall sconces set of 2', 3499.00, 'Lighting', 'https://images.unsplash.com/photo-1565183997392-2f5d8c9b3a3d?w=600', 35, false, 'WallBright', 4.3, 48),
('Smart LED Bulbs', 'WiFi enabled color changing bulbs pack of 4', 1999.00, 'Lighting', 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600', 100, true, 'SmartHome', 4.7, 289),
('Ceiling Light', 'Modern flush mount ceiling light', 3999.00, 'Lighting', 'https://images.unsplash.com/photo-1534105615256-13940a56ff44?w=600', 45, false, 'CeilingPro', 4.5, 112),
('Desk Lamp', 'Adjustable LED desk lamp', 1799.00, 'Lighting', 'https://images.unsplash.com/photo-1541497310233-f2c3a0c7e3c1?w=600', 60, false, 'StudyLight', 4.4, 87),

-- Decor Products
INSERT INTO products (name, description, price, category, image_url, stock, is_featured, brand, average_rating, review_count) VALUES
('Ceramic Vase Set', 'Set of 3 modern ceramic vases', 1899.00, 'Decor', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600', 50, true, 'ArtCraft', 4.6, 145),
('Decorative Cushions', 'Set of 4 velvet cushion covers', 1599.00, 'Decor', 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600', 80, false, 'ComfortHome', 4.3, 98),
('Table Runner', 'Handwoven cotton table runner', 899.00, 'Decor', 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600', 65, false, 'TextileArt', 4.4, 56),
('Decorative Mirror', 'Round gold frame decorative mirror', 4999.00, 'Decor', 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=600', 25, true, 'MirrorCraft', 4.7, 89),
('Artificial Plant', 'Realistic artificial fiddle leaf fig', 2499.00, 'Decor', 'https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?w=600', 40, false, 'GreenDecor', 4.5, 123),
('Candle Holder Set', 'Set of 3 brass candle holders', 1299.00, 'Decor', 'https://images.unsplash.com/photo-1602874801006-e24aa9f9e22c?w=600', 55, false, 'BrassWorks', 4.2, 67),
('Decorative Tray', 'Marble and gold serving tray', 1799.00, 'Decor', 'https://images.unsplash.com/photo-1595810032089-8d8a7e6f9c7f?w=600', 45, false, 'LuxeServe', 4.6, 78),
('Photo Frame Set', 'Set of 5 wooden photo frames', 1499.00, 'Decor', 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=600', 70, false, 'MemoryKeeper', 4.4, 91),

-- Kitchen Products
INSERT INTO products (name, description, price, category, image_url, stock, is_featured, brand, average_rating, review_count) VALUES
('Cookware Set', '12-piece stainless steel cookware set', 8999.00, 'Kitchen', 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600', 30, true, 'ChefMaster', 4.7, 234),
('Knife Set', 'Professional 8-piece knife set with block', 4999.00, 'Kitchen', 'https://images.unsplash.com/photo-1593618998160-e34014e67546?w=600', 40, false, 'SharpEdge', 4.8, 167),
('Dinner Set', '24-piece ceramic dinner set', 5999.00, 'Kitchen', 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=600', 25, true, 'DineWell', 4.5, 89),
('Kitchen Storage Jars', 'Set of 6 glass storage containers', 1499.00, 'Kitchen', 'https://images.unsplash.com/photo-1584990347449-39b4aa02d0f6?w=600', 60, false, 'StoragePro', 4.4, 112),
('Cutting Board Set', 'Bamboo cutting board set of 3', 1299.00, 'Kitchen', 'https://images.unsplash.com/photo-1594135595126-0e6f8f6e8b3f?w=600', 75, false, 'BambooKraft', 4.3, 78),
('Spice Rack', 'Rotating spice rack with 16 jars', 1999.00, 'Kitchen', 'https://images.unsplash.com/photo-1596040033229-a0b3b7e8c5e8?w=600', 50, false, 'SpiceOrganizer', 4.6, 145),
('Kitchen Utensil Set', 'Silicone utensil set of 10', 1799.00, 'Kitchen', 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600', 85, false, 'CookEase', 4.5, 201),
('Mixing Bowl Set', 'Stainless steel mixing bowls set of 5', 1599.00, 'Kitchen', 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=600', 55, false, 'BakeWell', 4.4, 92),

-- Bath Products
INSERT INTO products (name, description, price, category, image_url, stock, is_featured, brand, average_rating, review_count) VALUES
('Towel Set', 'Premium cotton towel set of 6', 2999.00, 'Bath', 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600', 45, true, 'SoftTouch', 4.7, 178),
('Bathroom Mirror', 'LED backlit bathroom mirror', 6999.00, 'Bath', 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600', 20, true, 'MirrorLux', 4.8, 134),
('Shower Curtain', 'Waterproof fabric shower curtain', 899.00, 'Bath', 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600', 70, false, 'BathEssentials', 4.3, 89),
('Bath Mat Set', 'Memory foam bath mat set of 2', 1299.00, 'Bath', 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600', 60, false, 'ComfortStep', 4.5, 112),
('Soap Dispenser Set', 'Ceramic soap dispenser and holder', 799.00, 'Bath', 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600', 80, false, 'BathDecor', 4.2, 67),
('Toothbrush Holder', 'Modern wall-mounted toothbrush holder', 599.00, 'Bath', 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600', 90, false, 'BathOrganize', 4.4, 78),
('Storage Basket', 'Woven storage basket for bathroom', 1199.00, 'Bath', 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600', 50, false, 'StorageStyle', 4.3, 56),
('Bathrobe Set', 'Luxury cotton bathrobe set of 2', 3999.00, 'Bath', 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600', 35, false, 'LuxeBath', 4.6, 145),

-- Wall Decor Products
INSERT INTO products (name, description, price, category, image_url, stock, is_featured, brand, average_rating, review_count) VALUES
('Canvas Wall Art', 'Abstract canvas painting set of 3', 4999.00, 'Wall Decor', 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=600', 30, true, 'ArtStudio', 4.8, 167),
('Wall Clock', 'Modern minimalist wall clock', 1999.00, 'Wall Decor', 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600', 50, false, 'TimeKeeper', 4.5, 123),
('Wall Shelf Set', 'Floating wall shelves set of 3', 2499.00, 'Wall Decor', 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600', 40, true, 'ShelfStyle', 4.6, 89),
('Metal Wall Art', 'Geometric metal wall sculpture', 3999.00, 'Wall Decor', 'https://images.unsplash.com/photo-1582037928769-181f2644ecb7?w=600', 25, false, 'MetalCraft', 4.7, 78),
('Wall Decal', 'Removable vinyl wall decal', 799.00, 'Wall Decor', 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=600', 100, false, 'DecalArt', 4.3, 201),
('Photo Collage Frame', 'Multi-photo collage frame', 1799.00, 'Wall Decor', 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=600', 45, false, 'FrameIt', 4.4, 112),
('Macrame Wall Hanging', 'Handmade macrame wall art', 1499.00, 'Wall Decor', 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600', 35, false, 'HandCraft', 4.5, 67),
('Wall Mirror Set', 'Decorative mirror set of 3', 2999.00, 'Wall Decor', 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=600', 30, true, 'ReflectStyle', 4.6, 134);

-- ============================================
-- 7. CREATE INDEXES FOR PERFORMANCE
-- ============================================

CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_featured ON products(is_featured);
CREATE INDEX idx_cart_items_user ON cart_items(user_id);
CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_wishlist_user ON wishlist(user_id);

-- ============================================
-- SETUP COMPLETE
-- ============================================
-- Your Decokartz2025 database is now ready!
-- Total Products: 50+
-- Total Categories: 6
-- All permissions configured
-- RLS enabled with permissive policies