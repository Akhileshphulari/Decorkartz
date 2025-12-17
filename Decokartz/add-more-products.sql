-- Add more products with variety
INSERT INTO products (name, description, price, category, image_url, stock, brand, is_featured, is_active) VALUES
  -- Decor items
  ('Crystal Table Lamp', 'Elegant crystal base table lamp with silk shade', 3499.00, 'decor', '/placeholder.svg', 18, 'LuxeHome', true, true),
  ('Marble Bookends', 'Premium white marble bookends set of 2', 1899.00, 'decor', '/placeholder.svg', 35, 'DecoArt', false, true),
  ('Brass Candle Holders', 'Vintage brass candle holders set of 3', 2299.00, 'decor', '/placeholder.svg', 28, 'Heritage', true, true),
  ('Decorative Mirror', 'Round gold-framed decorative wall mirror', 4599.00, 'decor', '/placeholder.svg', 15, 'ReflectArt', false, true),
  ('Ceramic Planter Set', 'Modern geometric ceramic planters set of 4', 1599.00, 'decor', '/placeholder.svg', 42, 'GreenSpace', true, true),
  
  -- Furniture items
  ('Velvet Armchair', 'Luxurious velvet armchair with wooden legs', 18999.00, 'furniture', '/placeholder.svg', 8, 'ComfortZone', true, true),
  ('Bookshelf Unit', '5-tier wooden bookshelf with modern design', 12499.00, 'furniture', '/placeholder.svg', 12, 'WoodCraft', false, true),
  ('Console Table', 'Slim console table perfect for entryways', 8999.00, 'furniture', '/placeholder.svg', 14, 'ModernLiving', true, true),
  ('Ottoman Storage', 'Foldable storage ottoman with cushioned top', 3999.00, 'furniture', '/placeholder.svg', 22, 'SpaceSaver', false, true),
  ('Dining Chair Set', 'Set of 4 ergonomic dining chairs', 16999.00, 'furniture', '/placeholder.svg', 6, 'DineWell', true, true),
  
  -- Lighting items
  ('Floor Lamp', 'Modern arc floor lamp with marble base', 6999.00, 'lighting', '/placeholder.svg', 11, 'BrightHome', true, true),
  ('Chandelier', 'Crystal chandelier with 6 lights', 24999.00, 'lighting', '/placeholder.svg', 5, 'LuxLight', true, true),
  ('Wall Sconce Pair', 'Industrial wall sconces set of 2', 3299.00, 'lighting', '/placeholder.svg', 19, 'UrbanLight', false, true),
  ('Desk Lamp', 'Adjustable LED desk lamp with USB port', 2499.00, 'lighting', '/placeholder.svg', 31, 'StudyBright', false, true),
  ('String Lights', 'Warm white LED string lights 10m', 899.00, 'lighting', '/placeholder.svg', 55, 'GlowDecor', true, true),
  
  -- Kitchen items
  ('Knife Set', 'Professional 8-piece knife set with block', 5999.00, 'kitchen', '/placeholder.svg', 17, 'ChefPro', true, true),
  ('Mixing Bowl Set', 'Stainless steel mixing bowls set of 5', 2199.00, 'kitchen', '/placeholder.svg', 28, 'KitchenEssentials', false, true),
  ('Spice Rack', 'Rotating bamboo spice rack with 16 jars', 1799.00, 'kitchen', '/placeholder.svg', 24, 'OrganizeIt', false, true),
  ('Coffee Maker', 'Automatic drip coffee maker 12-cup', 4499.00, 'kitchen', '/placeholder.svg', 13, 'BrewMaster', true, true),
  ('Cutting Board Set', 'Bamboo cutting boards set of 3 sizes', 1299.00, 'kitchen', '/placeholder.svg', 38, 'EcoKitchen', false, true),
  
  -- Bath items
  ('Towel Set', 'Premium cotton towel set 6-piece', 2999.00, 'bath', '/placeholder.svg', 26, 'SoftTouch', true, true),
  ('Shower Caddy', 'Rust-proof shower organizer caddy', 1499.00, 'bath', '/placeholder.svg', 33, 'BathOrganize', false, true),
  ('Bath Robe', 'Luxury cotton bath robe unisex', 3499.00, 'bath', '/placeholder.svg', 19, 'ComfortWear', true, true),
  ('Soap Dispenser Set', 'Ceramic soap dispenser and holder set', 899.00, 'bath', '/placeholder.svg', 41, 'BathEssentials', false, true),
  ('Bath Mat Set', 'Memory foam bath mat set of 2', 1899.00, 'bath', '/placeholder.svg', 29, 'SoftStep', false, true),
  
  -- Wall Decor items
  ('Canvas Print Set', 'Modern abstract canvas prints set of 3', 4999.00, 'wall-decor', '/placeholder.svg', 16, 'ArtGallery', true, true),
  ('Metal Wall Art', 'Geometric metal wall sculpture', 6499.00, 'wall-decor', '/placeholder.svg', 9, 'MetalCraft', true, true),
  ('Photo Frame Set', 'Wooden photo frames set of 7', 2499.00, 'wall-decor', '/placeholder.svg', 27, 'MemoryKeeper', false, true),
  ('Wall Clock', 'Large decorative wall clock 24 inch', 3299.00, 'wall-decor', '/placeholder.svg', 21, 'TimeArt', true, true),
  ('Floating Shelves', 'Rustic wooden floating shelves set of 3', 2799.00, 'wall-decor', '/placeholder.svg', 23, 'WallSpace', false, true)
ON CONFLICT DO NOTHING;
