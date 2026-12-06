-- ==========================================================
-- Food2Go Seed Data
-- ==========================================================

INSERT INTO categories (name, slug, image_url, description) VALUES
('Biryani', 'biryani', 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500', 'Fragrant spiced rice layered with meat or fresh vegetables'),
('Pizza', 'pizza', 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500', 'Wood-fired crusts, fresh mozzarella, and gourmet toppings'),
('Burgers', 'burgers', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500', 'Juicy grilled patties, toasted brioche buns, and melted cheese'),
('North Indian', 'north-indian', 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500', 'Rich gravies, tandoori breads, paneer, and aromatic curries'),
('Chinese', 'chinese', 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=500', 'Wok-tossed noodles, dumplings, fried rice, and savory bowls'),
('Desserts', 'desserts', 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=500', 'Decadent cakes, traditional sweets, ice creams, and brownies')
ON CONFLICT DO NOTHING;

INSERT INTO users (name, email, password_hash, phone, role) VALUES
('Demo User', 'user@food2go.com', '$2a$10$wE99J9wT6n9p0o1v3.o/4.xLg74bZ.b0YkXh1ZJ2B4Z.b0YkXh1ZJ', '+91 9876543210', 'customer'),
('Admin Partner', 'admin@food2go.com', '$2a$10$wE99J9wT6n9p0o1v3.o/4.xLg74bZ.b0YkXh1ZJ2B4Z.b0YkXh1ZJ', '+91 9123456780', 'admin')
ON CONFLICT DO NOTHING;

INSERT INTO restaurants (name, description, rating, rating_count, delivery_time_min, price_for_two, address, latitude, longitude, image_url, is_pure_veg) VALUES
('The Biryani House', 'Authentic Dum Biryani, Kebabs & Mughal Delicacies', 4.7, 1240, 25, 450, 'Sector 18, Central Square', 28.5700, 77.3200, 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800', FALSE),
('Crust & Craft Pizza', 'Artisan hand-tossed sourdough pizza and garlic breads', 4.6, 980, 30, 600, 'Connaught Place, Block B', 28.6315, 77.2167, 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800', FALSE),
('Punjab Grill & Curries', 'Creamy Dal Makhani, Paneer Tikka & Butter Naan', 4.8, 2100, 35, 550, 'Cyber Hub, DLF Phase 2', 28.4986, 77.0898, 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800', TRUE),
('Golden Dragon Wok', 'Authentic dim sum, Hakka noodles & Manchurian', 4.4, 750, 28, 400, 'Indiranagar 100ft Road', 12.9784, 77.6408, 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=800', FALSE),
('Burger Forge', 'Smash beef & crispy paneer burgers with loaded fries', 4.5, 1420, 20, 350, 'Koramangala 5th Block', 12.9352, 77.6245, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800', FALSE),
('Sweet Nirvana Bakery', 'Fresh artisanal cheesecakes, donuts & Belgian waffles', 4.9, 3100, 22, 300, 'Bandra West, Hill Road', 19.0596, 72.8295, 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800', TRUE)
ON CONFLICT DO NOTHING;

INSERT INTO foods (restaurant_id, category_id, name, description, price, is_veg, image_url, rating) VALUES
(1, 1, 'Hyderabadi Dum Chicken Biryani', 'Slow-cooked spiced chicken layered with saffron basmati rice', 349.00, FALSE, 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600', 4.8),
(1, 1, 'Royal Paneer Biryani', 'Fragrant basmati rice cooked with marinated paneer cubes and whole spices', 299.00, TRUE, 'https://images.unsplash.com/photo-1642821373181-696a54913e93?w=600', 4.6),
(1, 1, 'Galouti Kebab Platter', 'Melt-in-mouth spiced minced kebabs served with mint chutney', 279.00, FALSE, 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600', 4.7),
(2, 2, 'Margherita Supreme', 'San Marzano tomato sauce, fresh buffalo mozzarella, fresh basil & extra virgin olive oil', 399.00, TRUE, 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=600', 4.7),
(2, 2, 'Pepperoni Feast', 'Double cured beef/chicken pepperoni, aged mozzarella and hot honey drizzle', 549.00, FALSE, 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600', 4.9),
(3, 4, 'Dal Makhani Signature', 'Black lentils slow cooked overnight on clay oven with butter and cream', 289.00, TRUE, 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600', 4.9),
(3, 4, 'Paneer Butter Masala', 'Charcoal grilled cottage cheese cubes in rich cashew tomato butter gravy', 329.00, TRUE, 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600', 4.8),
(3, 4, 'Garlic Butter Naan', 'Crispy, chewy clay tandoor bread brushed with fresh garlic butter', 65.00, TRUE, 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600', 4.8),
(5, 3, 'The Boss Smash Burger', 'Double crispy patty, cheddar cheese, secret sauce, caramelized onions', 299.00, FALSE, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600', 4.6),
(6, 6, 'Nutella Lava Waffle', 'Warm Belgian waffle filled with molten Nutella and chocolate pearls', 199.00, TRUE, 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=600', 4.9)
ON CONFLICT DO NOTHING;