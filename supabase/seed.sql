-- ============================================================
-- Saffron Kitchen — Seed Data
-- 8 categories, 36 menu items with realistic Indian dishes
-- ============================================================

-- ────────────────────────────────────────────────────────────
-- Categories
-- ────────────────────────────────────────────────────────────
INSERT INTO menu_categories (id, name, name_hindi, display_order) VALUES
  ('c0000001-0000-0000-0000-000000000001', 'Starters',        'स्टार्टर्स',         1),
  ('c0000001-0000-0000-0000-000000000002', 'Tandoor',         'तंदूर',              2),
  ('c0000001-0000-0000-0000-000000000003', 'Curries',         'करी',               3),
  ('c0000001-0000-0000-0000-000000000004', 'Biryani & Rice',  'बिरयानी और चावल',    4),
  ('c0000001-0000-0000-0000-000000000005', 'Breads',          'रोटी / नान',         5),
  ('c0000001-0000-0000-0000-000000000006', 'South Indian',    'दक्षिण भारतीय',      6),
  ('c0000001-0000-0000-0000-000000000007', 'Desserts',        'मिठाइयाँ',           7),
  ('c0000001-0000-0000-0000-000000000008', 'Beverages',       'पेय पदार्थ',         8);

-- ────────────────────────────────────────────────────────────
-- Menu Items — Starters (6)
-- ────────────────────────────────────────────────────────────
INSERT INTO menu_items (category_id, name, description, price, is_veg, is_jain, spice_level, is_bestseller, display_order) VALUES
  ('c0000001-0000-0000-0000-000000000001',
   'Paneer Tikka',
   'Marinated cottage cheese cubes grilled in the tandoor with bell peppers and onions, served with mint chutney',
   320.00, true, false, 'medium', true, 1),

  ('c0000001-0000-0000-0000-000000000001',
   'Mutton Galouti Kebab',
   'Melt-in-mouth Lucknowi kebabs made with 160 spices, served on warqi paratha',
   480.00, false, false, 'medium', true, 2),

  ('c0000001-0000-0000-0000-000000000001',
   'Samosa Chaat',
   'Crispy samosas topped with chickpea curry, yogurt, tamarind-mint chutneys and sev',
   220.00, true, false, 'mild', false, 3),

  ('c0000001-0000-0000-0000-000000000001',
   'Fish Amritsari',
   'Beer-battered fresh river fish fried golden with ajwain and chaat masala',
   420.00, false, false, 'medium', false, 4),

  ('c0000001-0000-0000-0000-000000000001',
   'Hara Bhara Kebab',
   'Spinach, pea, and potato patties with cashew stuffing, served with mint chutney',
   260.00, true, false, 'mild', false, 5),

  ('c0000001-0000-0000-0000-000000000001',
   'Chicken Seekh Kebab',
   'Minced chicken skewers with fresh herbs and aromatic spices, chargrilled on sigri',
   360.00, false, false, 'hot', false, 6);

-- ────────────────────────────────────────────────────────────
-- Menu Items — Tandoor (4)
-- ────────────────────────────────────────────────────────────
INSERT INTO menu_items (category_id, name, description, price, is_veg, is_jain, spice_level, is_bestseller, display_order) VALUES
  ('c0000001-0000-0000-0000-000000000002',
   'Tandoori Chicken (Half)',
   'Half chicken marinated overnight in yogurt and Kashmiri spices, roasted in clay oven',
   420.00, false, false, 'medium', false, 1),

  ('c0000001-0000-0000-0000-000000000002',
   'Malai Tikka',
   'Cream and cheese-marinated chicken, delicately smoked in the tandoor',
   380.00, false, false, 'mild', true, 2),

  ('c0000001-0000-0000-0000-000000000002',
   'Paneer Achari Tikka',
   'Paneer marinated in pickling spices and mustard oil, tandoor grilled',
   340.00, true, false, 'hot', false, 3),

  ('c0000001-0000-0000-0000-000000000002',
   'Lamb Chops',
   'Tender bone-in lamb chops with Kashmiri chilli, yogurt, and garam masala marinade',
   580.00, false, false, 'hot', false, 4);

-- ────────────────────────────────────────────────────────────
-- Menu Items — Curries (7)
-- ────────────────────────────────────────────────────────────
INSERT INTO menu_items (category_id, name, description, price, is_veg, is_jain, spice_level, is_bestseller, display_order) VALUES
  ('c0000001-0000-0000-0000-000000000003',
   'Butter Chicken',
   'Tender chicken tikka simmered in rich, velvety tomato-cream gravy with kasuri methi',
   450.00, false, false, 'mild', true, 1),

  ('c0000001-0000-0000-0000-000000000003',
   'Dal Makhani',
   'Slow-cooked black lentils simmered for 24 hours with butter, cream, and whole spices',
   320.00, true, false, 'mild', true, 2),

  ('c0000001-0000-0000-0000-000000000003',
   'Rogan Josh',
   'Kashmiri-style lamb curry braised with fennel, dry ginger, and whole spices',
   520.00, false, false, 'hot', false, 3),

  ('c0000001-0000-0000-0000-000000000003',
   'Paneer Butter Masala',
   'Soft cottage cheese cubes in velvety tomato-cashew gravy with a hint of fenugreek',
   380.00, true, true, 'mild', false, 4),

  ('c0000001-0000-0000-0000-000000000003',
   'Palak Paneer',
   'Fresh spinach puree with soft paneer cubes, tempered with garlic and cumin',
   340.00, true, false, 'mild', false, 5),

  ('c0000001-0000-0000-0000-000000000003',
   'Prawn Masala',
   'Juicy tiger prawns in a coastal-style coconut and roasted spice curry',
   550.00, false, false, 'hot', false, 6),

  ('c0000001-0000-0000-0000-000000000003',
   'Chicken Chettinad',
   'South Indian pepper-forward chicken curry with roasted spice paste and curry leaves',
   450.00, false, false, 'extra_hot', false, 7);

-- ────────────────────────────────────────────────────────────
-- Menu Items — Biryani & Rice (4)
-- ────────────────────────────────────────────────────────────
INSERT INTO menu_items (category_id, name, description, price, is_veg, is_jain, spice_level, is_bestseller, display_order) VALUES
  ('c0000001-0000-0000-0000-000000000004',
   'Hyderabadi Chicken Biryani',
   'Dum-cooked aged basmati layered with saffron-infused chicken and whole spices, served with raita',
   480.00, false, false, 'medium', true, 1),

  ('c0000001-0000-0000-0000-000000000004',
   'Mutton Biryani',
   'Slow-cooked goat meat layered with fragrant rice, fried onions, and saffron',
   560.00, false, false, 'medium', false, 2),

  ('c0000001-0000-0000-0000-000000000004',
   'Veg Dum Biryani',
   'Seasonal vegetables and paneer with basmati rice, saffron, and fresh mint',
   380.00, true, false, 'mild', false, 3),

  ('c0000001-0000-0000-0000-000000000004',
   'Jeera Rice',
   'Fragrant basmati rice tempered with cumin seeds and ghee',
   180.00, true, true, 'mild', false, 4);

-- ────────────────────────────────────────────────────────────
-- Menu Items — Breads (5)
-- ────────────────────────────────────────────────────────────
INSERT INTO menu_items (category_id, name, description, price, is_veg, is_jain, spice_level, is_bestseller, display_order) VALUES
  ('c0000001-0000-0000-0000-000000000005',
   'Butter Naan',
   'Soft leavened bread baked in tandoor and brushed with creamy butter',
   60.00, true, true, 'mild', false, 1),

  ('c0000001-0000-0000-0000-000000000005',
   'Garlic Naan',
   'Tandoor-baked naan topped with roasted garlic, coriander, and butter',
   80.00, true, true, 'mild', true, 2),

  ('c0000001-0000-0000-0000-000000000005',
   'Laccha Paratha',
   'Multi-layered whole-wheat flatbread with ghee, flaky and crisp',
   70.00, true, true, 'mild', false, 3),

  ('c0000001-0000-0000-0000-000000000005',
   'Cheese Kulcha',
   'Stuffed bread with melted cheese, green chilli, and fresh herbs',
   120.00, true, true, 'mild', false, 4),

  ('c0000001-0000-0000-0000-000000000005',
   'Missi Roti',
   'Gram flour and wheat flatbread with onion and spices, cooked on tawa',
   70.00, true, true, 'mild', false, 5);

-- ────────────────────────────────────────────────────────────
-- Menu Items — South Indian (4)
-- ────────────────────────────────────────────────────────────
INSERT INTO menu_items (category_id, name, description, price, is_veg, is_jain, spice_level, is_bestseller, display_order) VALUES
  ('c0000001-0000-0000-0000-000000000006',
   'Masala Dosa',
   'Crispy golden rice-lentil crepe filled with spiced potato masala, served with sambar and chutneys',
   280.00, true, false, 'medium', true, 1),

  ('c0000001-0000-0000-0000-000000000006',
   'Idli Sambar',
   'Steamed rice cakes (3 pcs) with lentil sambar and fresh coconut-coriander chutney',
   200.00, true, false, 'mild', false, 2),

  ('c0000001-0000-0000-0000-000000000006',
   'Medu Vada',
   'Crispy urad dal fritters served with sambar and coconut chutney',
   180.00, true, false, 'mild', false, 3),

  ('c0000001-0000-0000-0000-000000000006',
   'Uttapam',
   'Thick rice-lentil pancake topped with onions, tomatoes, and green chillies',
   240.00, true, false, 'medium', false, 4);

-- ────────────────────────────────────────────────────────────
-- Menu Items — Desserts (4)
-- ────────────────────────────────────────────────────────────
INSERT INTO menu_items (category_id, name, description, price, is_veg, is_jain, spice_level, is_bestseller, display_order) VALUES
  ('c0000001-0000-0000-0000-000000000007',
   'Gulab Jamun',
   'Soft milk-solid dumplings soaked in warm rose and cardamom syrup (2 pcs)',
   180.00, true, true, 'mild', true, 1),

  ('c0000001-0000-0000-0000-000000000007',
   'Rasmalai',
   'Delicate cottage cheese patties floating in chilled saffron-pistachio milk',
   220.00, true, true, 'mild', false, 2),

  ('c0000001-0000-0000-0000-000000000007',
   'Kulfi Falooda',
   'Traditional Indian ice cream with rose vermicelli, basil seeds, and rose syrup',
   250.00, true, true, 'mild', false, 3),

  ('c0000001-0000-0000-0000-000000000007',
   'Gajar Ka Halwa',
   'Warm grated carrot pudding slow-cooked in ghee with milk, cardamom, and nuts',
   200.00, true, true, 'mild', false, 4);

-- ────────────────────────────────────────────────────────────
-- Menu Items — Beverages (4)
-- ────────────────────────────────────────────────────────────
INSERT INTO menu_items (category_id, name, description, price, is_veg, is_jain, spice_level, is_bestseller, display_order) VALUES
  ('c0000001-0000-0000-0000-000000000008',
   'Masala Chai',
   'Traditional spiced tea brewed with ginger, cardamom, cloves, and fresh milk',
   80.00, true, true, 'mild', false, 1),

  ('c0000001-0000-0000-0000-000000000008',
   'Mango Lassi',
   'Creamy yogurt drink blended with Alphonso mango pulp and a touch of cardamom',
   160.00, true, true, 'mild', true, 2),

  ('c0000001-0000-0000-0000-000000000008',
   'Fresh Lime Soda',
   'Sparkling lime with fresh mint leaves — sweet or salted',
   120.00, true, true, 'mild', false, 3),

  ('c0000001-0000-0000-0000-000000000008',
   'Thandai',
   'Chilled spiced milk with crushed almonds, fennel seeds, saffron, and rose petals',
   180.00, true, true, 'mild', false, 4);

-- ────────────────────────────────────────────────────────────
-- Sample Offers
-- ────────────────────────────────────────────────────────────
INSERT INTO offers (title, description, valid_from, valid_to, is_active) VALUES
  ('Weekday Lunch Special',
   'Flat 20% off on all thali combos, Monday to Friday, 12 PM – 3 PM.',
   now(), now() + INTERVAL '90 days', true),

  ('Family Biryani Feast',
   'Order any 2 biryanis and get a Gulab Jamun platter free! Valid on weekends.',
   now(), now() + INTERVAL '60 days', true),

  ('First Order Discount',
   'New to Saffron Kitchen? Enjoy 15% off on your first online order. Use code NAMASTE15.',
   now(), now() + INTERVAL '180 days', true);
