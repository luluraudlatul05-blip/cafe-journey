-- Cafe Journey - Seed Data (15 cafes, 30 desserts, 15 reviews)
-- Jalankan SETELAH schema.sql

-- Clear existing data (optional, untuk re-seed)
TRUNCATE cafe_gallery, menus, reviews, desserts, cafes CASCADE;

-- ============================================
-- 15 CAFES DI YOGYAKARTA
-- ============================================
INSERT INTO cafes (id, name, location, address, opening_hours, rating, category, image_url, avg_budget) VALUES
('11111111-1111-1111-1111-111111111101', 'Kopi Keliling Malioboro', 'Malioboro', 'Jl. Malioboro No. 52, Yogyakarta', '08:00 - 22:00', 4.5, ARRAY['Nongkrong', 'Hidden gem'], 'https://images.unsplash.com/photo-1554118811-1e0d58220f8d?w=600', 35000),
('11111111-1111-1111-1111-111111111102', 'Roastery Prawirotaman', 'Prawirotaman', 'Jl. Prawirotaman No. 12, Yogyakarta', '09:00 - 21:00', 4.7, ARRAY['Nongkrong', 'Date spot'], 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600', 45000),
('11111111-1111-1111-1111-111111111103', 'Study Brew Kotagede', 'Kotagede', 'Jl. Kemasan No. 8, Kotagede, Yogyakarta', '07:00 - 20:00', 4.3, ARRAY['Tempat nugas', 'Nongkrong'], 'https://images.unsplash.com/photo-1501339847302-ac716a8b11de?w=600', 30000),
('11111111-1111-1111-1111-111111111104', 'Sweet Tooth Cokelat', 'Sagan', 'Jl. Sagan Kidul No. 3, Yogyakarta', '10:00 - 21:00', 4.8, ARRAY['Dessert', 'Date spot'], 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600', 55000),
('11111111-1111-1111-1111-111111111105', 'Corner Latte UGM', 'Sleman', 'Jl. Kaliurang Km 5.5, Sleman', '08:00 - 23:00', 4.4, ARRAY['Tempat nugas', 'Nongkrong'], 'https://images.unsplash.com/photo-1453614512568-c1504d81ace9?w=600', 40000),
('11111111-1111-1111-1111-111111111106', 'Hidden Garden Cafe', 'Kotabaru', 'Jl. Prof. Dr. Sardjito No. 15, Yogyakarta', '11:00 - 20:00', 4.6, ARRAY['Hidden gem', 'Date spot', 'Dessert'], 'https://images.unsplash.com/photo-1445116105922-473c4edc81a9?w=600', 50000),
('11111111-1111-1111-1111-111111111107', 'Espresso Lab Tugu', 'Tugu', 'Jl. Pangeran Diponegoro No. 64, Yogyakarta', '07:30 - 22:30', 4.2, ARRAY['Tempat nugas', 'Nongkrong'], 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600', 35000),
('11111111-1111-1111-1111-111111111108', 'Dessert Lab Gejayan', 'Gejayan', 'Jl. Affandi No. 28, Yogyakarta', '10:00 - 22:00', 4.9, ARRAY['Dessert', 'Date spot'], 'https://images.unsplash.com/photo-1563729787504-d2f5d525c93f?w=600', 60000),
('11111111-1111-1111-1111-111111111109', 'Nongkrong Klitikan', 'Klitikan', 'Jl. Klitikan No. 7, Yogyakarta', '14:00 - 23:00', 4.1, ARRAY['Nongkrong', 'Hidden gem'], 'https://images.unsplash.com/photo-1511924848332-ef8910d1e48f?w=600', 25000),
('11111111-1111-1111-1111-111111111110', 'Bean & Bloom Seturan', 'Seturan', 'Jl. Seturan Raya No. 2, Sleman', '08:00 - 21:00', 4.5, ARRAY['Tempat nugas', 'Dessert'], 'https://images.unsplash.com/photo-1498804103079-a6281b84a934?w=600', 42000),
('11111111-1111-1111-1111-111111111111', 'Pastry House Tamansari', 'Tamansari', 'Jl. Taman Siswa No. 45, Yogyakarta', '09:00 - 20:00', 4.6, ARRAY['Dessert', 'Date spot'], 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600', 48000),
('11111111-1111-1111-1111-111111111112', 'Cafe Senja Bintaran', 'Bintaran', 'Jl. Bintaran Kidul No. 19, Yogyakarta', '15:00 - 23:00', 4.4, ARRAY['Nongkrong', 'Date spot', 'Hidden gem'], 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=600', 38000),
('11111111-1111-1111-1111-111111111113', 'Work Space Coffee', 'Condongcatur', 'Jl. Magelang Km 6, Sleman', '07:00 - 22:00', 4.3, ARRAY['Tempat nugas'], 'https://images.unsplash.com/photo-1521013572957-8b8c4ef1b07f?w=600', 32000),
('11111111-1111-1111-1111-111111111114', 'Gelato Garden', 'Malioboro', 'Jl. Malioboro No. 88, Yogyakarta', '11:00 - 21:00', 4.7, ARRAY['Dessert', 'Nongkrong'], 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600', 45000),
('11111111-1111-1111-1111-111111111115', 'Sunrise Brunch Kotabaru', 'Kotabaru', 'Jl. Sudirman No. 10, Yogyakarta', '07:00 - 14:00', 4.5, ARRAY['Date spot', 'Dessert', 'Nongkrong'], 'https://images.unsplash.com/photo-1559492332-11d46722885a?w=600', 52000);

-- ============================================
-- 30 DESSERTS
-- ============================================
INSERT INTO desserts (cafe_id, dessert_name, category, price, rating, image_url) VALUES
('11111111-1111-1111-1111-111111111104', 'New York Cheesecake', 'Cheesecake', 45000, 4.9, 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400'),
('11111111-1111-1111-1111-111111111108', 'Basque Burnt Cheesecake', 'Cheesecake', 52000, 5.0, 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400'),
('11111111-1111-1111-1111-111111111111', 'Strawberry Cheesecake', 'Cheesecake', 48000, 4.7, 'https://images.unsplash.com/photo-1524351190008-0614a204e6a5?w=400'),
('11111111-1111-1111-1111-111111111106', 'Matcha Cheesecake', 'Cheesecake', 42000, 4.5, 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400'),
('11111111-1111-1111-1111-111111111108', 'Glazed Donut Box', 'Donut', 35000, 4.8, 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400'),
('11111111-1111-1111-1111-111111111111', 'Cinnamon Donut', 'Donut', 28000, 4.6, 'https://images.unsplash.com/photo-1514517522583-d0e833914c02?w=400'),
('11111111-1111-1111-1111-111111111104', 'Choco Donut', 'Donut', 30000, 4.4, 'https://images.unsplash.com/photo-1587241329711-e5143ff58b31?w=400'),
('11111111-1111-1111-1111-111111111110', 'Almond Croissant', 'Croissant', 38000, 4.7, 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400'),
('11111111-1111-1111-1111-111111111111', 'Butter Croissant', 'Croissant', 32000, 4.5, 'https://images.unsplash.com/photo-1623334044303-2410214ee1c5?w=400'),
('11111111-1111-1111-1111-111111111115', 'Pain au Chocolat', 'Croissant', 40000, 4.8, 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=400'),
('11111111-1111-1111-1111-111111111111', 'Danish Pastry', 'Pastry', 35000, 4.6, 'https://images.unsplash.com/photo-1509368261979-7c472c469f29?w=400'),
('11111111-1111-1111-1111-111111111108', 'Apple Turnover', 'Pastry', 38000, 4.5, 'https://images.unsplash.com/photo-1621303833534-6c2ffe6d1b44?w=400'),
('11111111-1111-1111-1111-111111111106', 'Berry Danish', 'Pastry', 36000, 4.4, 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=400'),
('11111111-1111-1111-1111-111111111114', 'Vanilla Bean Ice Cream', 'Ice Cream', 28000, 4.7, 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400'),
('11111111-1111-1111-1111-111111111114', 'Mango Sorbet', 'Ice Cream', 30000, 4.6, 'https://images.unsplash.com/photo-1497034825421-85dc75268396?w=400'),
('11111111-1111-1111-1111-111111111108', 'Salted Caramel Gelato', 'Gelato', 35000, 4.9, 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400'),
('11111111-1111-1111-1111-111111111114', 'Pistachio Gelato', 'Gelato', 38000, 4.8, 'https://images.unsplash.com/photo-1615485500704-8e2a4a0a0b0e?w=400'),
('11111111-1111-1111-1111-111111111106', 'Dark Choco Gelato', 'Gelato', 36000, 4.7, 'https://images.unsplash.com/photo-1580915418354-f3d85c21e3fb?w=400'),
('11111111-1111-1111-1111-111111111104', 'Choco Chip Cookies', 'Cookies', 25000, 4.5, 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400'),
('11111111-1111-1111-1111-111111111110', 'Oatmeal Raisin Cookies', 'Cookies', 22000, 4.3, 'https://images.unsplash.com/photo-1558961363-fa8fdf64db35?w=400'),
('11111111-1111-1111-1111-111111111108', 'Red Velvet Cookies', 'Cookies', 28000, 4.6, 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=400'),
('11111111-1111-1111-1111-111111111115', 'Tiramisu', 'Pastry', 55000, 4.8, 'https://images.unsplash.com/photo-1571877227209-a0c98b81b199?w=400'),
('11111111-1111-1111-1111-111111111102', 'Affogato', 'Ice Cream', 42000, 4.5, 'https://images.unsplash.com/photo-1563729787504-d2f5d525c93f?w=400'),
('11111111-1111-1111-1111-111111111106', 'Lemon Tart', 'Pastry', 40000, 4.6, 'https://images.unsplash.com/photo-1519915028121-7d3447d3b354?w=400'),
('11111111-1111-1111-1111-111111111112', 'Banoffee Pie', 'Pastry', 48000, 4.7, 'https://images.unsplash.com/photo-1621293955855-57a5a7383e8b?w=400'),
('11111111-1111-1111-1111-111111111101', 'Es Kopi Susu Gula Aren', 'Ice Cream', 18000, 4.2, 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400'),
('11111111-1111-1111-1111-111111111110', 'Matcha Latte Cake', 'Cheesecake', 44000, 4.5, 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400'),
('11111111-1111-1111-1111-111111111109', 'Klepon Cake', 'Pastry', 32000, 4.3, 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=400'),
('11111111-1111-1111-1111-111111111113', 'Brownie Fudge', 'Cookies', 30000, 4.4, 'https://images.unsplash.com/photo-1607924934294-bd7e57ef367a?w=400'),
('11111111-1111-1111-1111-111111111107', 'Caramel Macchiato Cake', 'Cheesecake', 46000, 4.6, 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=400');

-- ============================================
-- 15 REVIEWS
-- ============================================
INSERT INTO reviews (cafe_id, review_text, pros, cons, visit_date) VALUES
('11111111-1111-1111-1111-111111111104', 'Pengalaman dessert terbaik di Jogja! Cheesecake-nya creamy dan tidak terlalu manis. Suasana cafe sangat cozy dengan playlist yang enak.', 'Cheesecake terbaik, Suasana nyaman, Pelayanan ramah', 'Parkir terbatas, Kadang ramai di weekend', '2025-03-15'),
('11111111-1111-1111-1111-111111111108', 'Surga dessert lovers! Setiap menu dessert di sini selalu konsisten enak. Basque cheesecake wajib dicoba.', 'Variasi dessert lengkap, Rasa konsisten, Estetik untuk foto', 'Harga agak premium, Antrian panjang saat peak hour', '2025-04-02'),
('11111111-1111-1111-1111-111111111103', 'Tempat favorit untuk nugas! WiFi kencang, colokan banyak, dan kopi murah. Cocok untuk mahasiswa.', 'WiFi kencang, Banyak colokan, Harga terjangkau', 'AC kurang dingin di lantai 2, Menu dessert terbatas', '2025-02-20'),
('11111111-1111-1111-1111-111111111105', 'Cafe dekat kampus UGM yang perfect untuk belajar kelompok. Ruangannya luas dan menu kopi variatif.', 'Dekat kampus, Ruang luas, Menu kopi lengkap', 'Parkir motor sempit, Suara agak berisik saat jam makan', '2025-01-10'),
('11111111-1111-1111-1111-111111111106', 'Hidden gem yang nggak banyak orang tahu! Taman belakangnya cantik banget, perfect untuk date spot.', 'Taman cantik, Hidden gem, Cocok untuk foto', 'Lokasi agak tersembunyi, Menu terbatas', '2025-05-01'),
('11111111-1111-1111-1111-111111111102', 'Roastery dengan biji kopi berkualitas. Latte art-nya cantik dan rasanya balanced. Recommended!', 'Kopi berkualitas, Latte art cantik, Interior aesthetic', 'Harga di atas rata-rata, Meja outdoor panas siang hari', '2025-03-28'),
('11111111-1111-1111-1111-111111111114', 'Gelato terenak di area Malioboro! Pistachio gelato-nya authentic. Perfect setelah jalan-jalan.', 'Gelato enak, Lokasi strategis, Porsi besar', 'Tempat duduk terbatas, Hanya dessert tanpa makanan berat', '2025-04-18'),
('11111111-1111-1111-1111-111111111110', 'Kombinasi perfect antara tempat nugas dan dessert spot. Croissant dan matcha cake-nya juara.', 'Croissant enak, Cocok nugas, Parkir luas', 'Agak jauh dari pusat kota, WiFi kadang lambat', '2025-02-05'),
('11111111-1111-1111-1111-111111111111', 'Pastry house dengan kualitas premium. Setiap kunjungan selalu coba pastry baru dan tidak pernah kecewa.', 'Pastry premium, Roti fresh, Packaging cantik', 'Harga premium, Tutup lebih awal di weekday', '2025-05-10'),
('11111111-1111-1111-1111-111111111112', 'Cafe dengan vibes senja yang magical. Perfect untuk nongkrong sore bareng teman atau pasangan.', 'Vibes senja cantik, Cocok nongkrong, Menu kopi enak', 'Tidak cocok untuk nugas, Tempat agak kecil', '2025-04-25'),
('11111111-1111-1111-1111-111111111113', 'Workspace coffee yang serious untuk produktivitas. Meja individual, headphone zone, dan kopi refill.', 'Fokus nugas, Meja individual, Kopi refill', 'Tidak ada dessert, Suasana terlalu serious', '2025-01-22'),
('11111111-1111-1111-1111-111111111107', 'Espresso terbaik di area Tugu! Barista-nya knowledgeable dan bisa rekomendasikan beans sesuai selera.', 'Espresso terbaik, Barista expert, Buka dari pagi', 'Tempat kecil, Tidak ada dessert menu', '2025-03-08'),
('11111111-1111-1111-1111-111111111109', 'Nongkrong santai dengan harga mahasiswa. Es kopi susu gula arennya juara dan murah.', 'Harga murah, Es kopi enak, Santai', 'Tidak ada AC, Dessert terbatas', '2025-02-14'),
('11111111-1111-1111-1111-111111111115', 'Brunch spot terbaik untuk weekend! Menu brunch dan dessert-nya selalu fresh dan instagramable.', 'Brunch enak, Weekend vibes, Foto-worthy', 'Hanya buka pagi-siang, Antrian panjang weekend', '2025-05-05'),
('11111111-1111-1111-1111-111111111101', 'Cafe pertama yang dikunjungi di Malioboro. Suasana vintage dan kopi tradisionalnya authentic.', 'Suasana vintage, Kopi tradisional, Lokasi Malioboro', 'Ramai turis, Dessert standar', '2025-01-05');

-- ============================================
-- MENUS (sample per cafe)
-- ============================================
INSERT INTO menus (cafe_id, menu_name, price, category) VALUES
('11111111-1111-1111-1111-111111111104', 'New York Cheesecake', 45000, 'Dessert'),
('11111111-1111-1111-1111-111111111104', 'Cappuccino', 28000, 'Kopi'),
('11111111-1111-1111-1111-111111111104', 'Iced Latte', 30000, 'Kopi'),
('11111111-1111-1111-1111-111111111108', 'Basque Burnt Cheesecake', 52000, 'Dessert'),
('11111111-1111-1111-1111-111111111108', 'Glazed Donut Box', 35000, 'Dessert'),
('11111111-1111-1111-1111-111111111103', 'Americano', 18000, 'Kopi'),
('11111111-1111-1111-1111-111111111103', 'Nasi Goreng', 25000, 'Makanan'),
('11111111-1111-1111-1111-111111111105', 'V60 Pour Over', 35000, 'Kopi'),
('11111111-1111-1111-1111-111111111105', 'Croissant', 28000, 'Dessert'),
('11111111-1111-1111-1111-111111111106', 'Matcha Cheesecake', 42000, 'Dessert'),
('11111111-1111-1111-1111-111111111106', 'Lemon Tea', 22000, 'Minuman'),
('11111111-1111-1111-1111-111111111102', 'Flat White', 38000, 'Kopi'),
('11111111-1111-1111-1111-111111111102', 'Affogato', 42000, 'Dessert'),
('11111111-1111-1111-1111-111111111114', 'Pistachio Gelato', 38000, 'Dessert'),
('11111111-1111-1111-1111-111111111114', 'Vanilla Bean Ice Cream', 28000, 'Dessert');

-- ============================================
-- GALLERY
-- ============================================
INSERT INTO cafe_gallery (cafe_id, image_url, type) VALUES
('11111111-1111-1111-1111-111111111104', 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600', 'cafe'),
('11111111-1111-1111-1111-111111111104', 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600', 'food'),
('11111111-1111-1111-1111-111111111108', 'https://images.unsplash.com/photo-1563729787504-d2f5d525c93f?w=600', 'cafe'),
('11111111-1111-1111-1111-111111111108', 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600', 'food'),
('11111111-1111-1111-1111-111111111106', 'https://images.unsplash.com/photo-1445116105922-473c4edc81a9?w=600', 'cafe'),
('11111111-1111-1111-1111-111111111106', 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600', 'food'),
('11111111-1111-1111-1111-111111111102', 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600', 'cafe'),
('11111111-1111-1111-1111-111111111102', 'https://images.unsplash.com/photo-1563729787504-d2f5d525c93f?w=600', 'food'),
('11111111-1111-1111-1111-111111111103', 'https://images.unsplash.com/photo-1501339847302-ac716a8b11de?w=600', 'cafe'),
('11111111-1111-1111-1111-111111111114', 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600', 'cafe'),
('11111111-1111-1111-1111-111111111114', 'https://images.unsplash.com/photo-1615485500704-8e2a4a0a0b0e?w=600', 'food'),
('11111111-1111-1111-1111-111111111111', 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600', 'cafe'),
('11111111-1111-1111-1111-111111111111', 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600', 'food'),
('11111111-1111-1111-1111-111111111112', 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=600', 'cafe'),
('11111111-1111-1111-1111-111111111115', 'https://images.unsplash.com/photo-1559492332-11d46722885a?w=600', 'cafe');
