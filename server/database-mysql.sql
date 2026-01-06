-- Base de données Travel Agency - MySQL
-- À importer dans phpMyAdmin

-- Créer la base de données (si elle n'existe pas déjà)
-- CREATE DATABASE IF NOT EXISTS travel_agency CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
-- USE travel_agency;

-- Table des utilisateurs
CREATE TABLE IF NOT EXISTS `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `first_name` VARCHAR(100) NOT NULL,
  `last_name` VARCHAR(100) NOT NULL,
  `phone` VARCHAR(20),
  `role` VARCHAR(20) NOT NULL DEFAULT 'user',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_users_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des réservations
CREATE TABLE IF NOT EXISTS `bookings` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT,
  `booking_number` VARCHAR(50) NOT NULL UNIQUE,
  `flight_number` VARCHAR(20) NOT NULL,
  `departure_city` VARCHAR(100) NOT NULL,
  `arrival_city` VARCHAR(100) NOT NULL,
  `departure_date` DATE NOT NULL,
  `return_date` DATE,
  `passenger_first_name` VARCHAR(100) NOT NULL,
  `passenger_last_name` VARCHAR(100) NOT NULL,
  `passenger_email` VARCHAR(255) NOT NULL,
  `passenger_phone` VARCHAR(20),
  `price` DECIMAL(10, 2) NOT NULL,
  `status` VARCHAR(20) DEFAULT 'confirmed',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  INDEX `idx_bookings_user_id` (`user_id`),
  INDEX `idx_bookings_booking_number` (`booking_number`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des destinations
CREATE TABLE IF NOT EXISTS `destinations` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `country` VARCHAR(100) NOT NULL,
  `description` TEXT,
  `image_url` VARCHAR(500),
  `popular_season` VARCHAR(50),
  `average_price` DECIMAL(10, 2),
  `rating` DECIMAL(3, 2) DEFAULT 0.00,
  `featured` BOOLEAN DEFAULT FALSE,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_destinations_featured` (`featured`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des offres spéciales
CREATE TABLE IF NOT EXISTS `special_offers` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(200) NOT NULL,
  `description` TEXT,
  `destination` VARCHAR(100) NOT NULL,
  `discount_percentage` INT,
  `original_price` DECIMAL(10, 2),
  `discounted_price` DECIMAL(10, 2),
  `valid_from` DATE NOT NULL,
  `valid_until` DATE NOT NULL,
  `active` BOOLEAN DEFAULT TRUE,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_special_offers_active` (`active`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des avis
CREATE TABLE IF NOT EXISTS `reviews` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT NOT NULL,
  `booking_id` INT,
  `destination` VARCHAR(200) NOT NULL,
  `rating` INT NOT NULL CHECK (`rating` >= 1 AND `rating` <= 5),
  `title` VARCHAR(200) NOT NULL,
  `comment` TEXT NOT NULL,
  `status` VARCHAR(20) DEFAULT 'pending',
  `approved_by` INT,
  `approved_at` TIMESTAMP NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  INDEX `idx_reviews_user_id` (`user_id`),
  INDEX `idx_reviews_status` (`status`),
  INDEX `idx_reviews_booking_id` (`booking_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Données de test pour les destinations
INSERT INTO `destinations` (`name`, `country`, `description`, `image_url`, `popular_season`, `average_price`, `rating`, `featured`) VALUES
('Marrakech', 'Maroc', 'La perle du Sud, entre tradition et modernité. Explorez les souks, le Jardin Majorelle et la place Jemaa el-Fna.', 'https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?w=800', 'Printemps/Automne', 450.00, 4.8, TRUE),
('Le Cap', 'Afrique du Sud', 'Une ville cosmopolite entre montagne et océan. Table Mountain, plages et vignobles vous attendent.', 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=800', 'Été', 750.00, 4.7, TRUE),
('Zanzibar', 'Tanzanie', 'Plages paradisiaques et culture swahilie. Parfait pour un séjour balnéaire authentique.', 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=800', 'Hiver', 650.00, 4.9, TRUE),
('Le Caire', 'Égypte', 'Découvrez les pyramides de Gizeh, le Sphinx et les trésors pharaoniques du musée égyptien.', 'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?w=800', 'Automne/Hiver', 380.00, 4.6, TRUE),
('Dakar', 'Sénégal', 'Capitale dynamique de l''Afrique de l''Ouest. Culture, musique et hospitalité sénégalaise.', 'https://images.unsplash.com/photo-1564020426549-fabfb8c467f7?w=800', 'Hiver', 420.00, 4.5, FALSE),
('Nairobi', 'Kenya', 'Porte d''entrée des safaris africains. Parcs nationaux et vie sauvage exceptionnelle.', 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=800', 'Été', 580.00, 4.7, FALSE);

-- Données de test pour les offres spéciales
INSERT INTO `special_offers` (`title`, `description`, `destination`, `discount_percentage`, `original_price`, `discounted_price`, `valid_from`, `valid_until`, `active`) VALUES
('Spécial Marrakech', 'Vol + 7 nuits en riad 4* avec petit-déjeuner inclus', 'Marrakech', 30, 850.00, 595.00, '2025-01-01', '2025-03-31', TRUE),
('Zanzibar Paradis', 'Séjour balnéaire tout compris 10 jours/9 nuits', 'Zanzibar', 25, 1200.00, 900.00, '2025-01-01', '2025-04-30', TRUE),
('Safari Kenya', 'Safari 5 jours incluant Masai Mara et Nairobi', 'Nairobi', 20, 1500.00, 1200.00, '2025-02-01', '2025-05-31', TRUE);

-- Création d'un utilisateur admin (mot de passe: Admin123!)
-- Le mot de passe est haché avec bcrypt (10 rounds)
INSERT INTO `users` (`email`, `password`, `first_name`, `last_name`, `role`) VALUES
('admin@amaktravel.com', '$2a$10$rXKH5vZ3QGYx8mQYQN5rP.VXHvzQQ5zN3KN9kJY6B5HmKyP8k8vqK', 'Admin', 'AMAK Travel', 'admin');

-- Note: Pour créer un nouvel utilisateur admin avec un mot de passe personnalisé,
-- utilisez le script: npm run create-admin
