-- Cafe Journey - Supabase Database Schema
-- Jalankan di Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- TABLE: cafes
-- ============================================
CREATE TABLE IF NOT EXISTS cafes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  location VARCHAR(100) NOT NULL,
  address TEXT NOT NULL,
  opening_hours VARCHAR(100) NOT NULL,
  rating DECIMAL(2,1) NOT NULL CHECK (rating >= 0 AND rating <= 5),
  category TEXT[] NOT NULL DEFAULT '{}',
  image_url TEXT,
  avg_budget INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- TABLE: desserts
-- ============================================
CREATE TABLE IF NOT EXISTS desserts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  cafe_id UUID NOT NULL REFERENCES cafes(id) ON DELETE CASCADE,
  dessert_name VARCHAR(255) NOT NULL,
  category VARCHAR(50) NOT NULL,
  price INTEGER NOT NULL,
  rating DECIMAL(2,1) NOT NULL CHECK (rating >= 0 AND rating <= 5),
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- TABLE: reviews
-- ============================================
CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  cafe_id UUID NOT NULL REFERENCES cafes(id) ON DELETE CASCADE,
  review_text TEXT NOT NULL,
  pros TEXT NOT NULL,
  cons TEXT NOT NULL,
  visit_date DATE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- TABLE: menus (menu yang pernah dicoba)
-- ============================================
CREATE TABLE IF NOT EXISTS menus (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  cafe_id UUID NOT NULL REFERENCES cafes(id) ON DELETE CASCADE,
  menu_name VARCHAR(255) NOT NULL,
  price INTEGER NOT NULL,
  category VARCHAR(50) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- TABLE: cafe_gallery
-- ============================================
CREATE TABLE IF NOT EXISTS cafe_gallery (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  cafe_id UUID NOT NULL REFERENCES cafes(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  type VARCHAR(20) NOT NULL CHECK (type IN ('cafe', 'food')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- INDEXES
-- ============================================
CREATE INDEX IF NOT EXISTS idx_cafes_location ON cafes(location);
CREATE INDEX IF NOT EXISTS idx_cafes_rating ON cafes(rating);
CREATE INDEX IF NOT EXISTS idx_desserts_cafe_id ON desserts(cafe_id);
CREATE INDEX IF NOT EXISTS idx_desserts_category ON desserts(category);
CREATE INDEX IF NOT EXISTS idx_reviews_cafe_id ON reviews(cafe_id);
CREATE INDEX IF NOT EXISTS idx_menus_cafe_id ON menus(cafe_id);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================
ALTER TABLE cafes ENABLE ROW LEVEL SECURITY;
ALTER TABLE desserts ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE menus ENABLE ROW LEVEL SECURITY;
ALTER TABLE cafe_gallery ENABLE ROW LEVEL SECURITY;

-- Public read access (DROP IF EXISTS agar schema bisa dijalankan ulang)
DROP POLICY IF EXISTS "Public can read cafes" ON cafes;
DROP POLICY IF EXISTS "Public can read desserts" ON desserts;
DROP POLICY IF EXISTS "Public can read reviews" ON reviews;
DROP POLICY IF EXISTS "Public can read menus" ON menus;
DROP POLICY IF EXISTS "Public can read gallery" ON cafe_gallery;

CREATE POLICY "Public can read cafes" ON cafes FOR SELECT USING (true);
CREATE POLICY "Public can read desserts" ON desserts FOR SELECT USING (true);
CREATE POLICY "Public can read reviews" ON reviews FOR SELECT USING (true);
CREATE POLICY "Public can read menus" ON menus FOR SELECT USING (true);
CREATE POLICY "Public can read gallery" ON cafe_gallery FOR SELECT USING (true);

-- Service role handles writes via backend API
