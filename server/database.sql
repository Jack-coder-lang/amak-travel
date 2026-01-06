-- Script de création de la base de données pour l'application Travel Agency

-- Création de la table des utilisateurs
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    role VARCHAR(20) DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Création de la table des réservations
CREATE TABLE IF NOT EXISTS bookings (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    booking_number VARCHAR(50) UNIQUE NOT NULL,
    flight_number VARCHAR(20) NOT NULL,
    departure_city VARCHAR(100) NOT NULL,
    arrival_city VARCHAR(100) NOT NULL,
    departure_date DATE NOT NULL,
    return_date DATE,
    passenger_first_name VARCHAR(100) NOT NULL,
    passenger_last_name VARCHAR(100) NOT NULL,
    passenger_email VARCHAR(255) NOT NULL,
    passenger_phone VARCHAR(20),
    price DECIMAL(10, 2) NOT NULL,
    status VARCHAR(20) DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'cancelled', 'completed')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Création de la table des destinations (pour la page découvertes)
CREATE TABLE IF NOT EXISTS destinations (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    country VARCHAR(100) NOT NULL,
    description TEXT,
    image_url TEXT,
    popular_season VARCHAR(50),
    average_price DECIMAL(10, 2),
    rating DECIMAL(3, 2) DEFAULT 0.00,
    featured BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Création de la table des offres spéciales
CREATE TABLE IF NOT EXISTS special_offers (
    id SERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    destination VARCHAR(100) NOT NULL,
    discount_percentage INTEGER,
    original_price DECIMAL(10, 2),
    discounted_price DECIMAL(10, 2),
    valid_from DATE NOT NULL,
    valid_until DATE NOT NULL,
    active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insertion de données de test pour l'administrateur
INSERT INTO users (email, password, first_name, last_name, role)
VALUES ('admin@travelagency.com', '$2a$10$qKgH9v0J0x0X0x0x0x0x0eZqD8N7J7J7J7J7J7J7J7J7J7J7J7J7J', 'Admin', 'Travel Agency', 'admin')
ON CONFLICT (email) DO NOTHING;

-- Insertion de quelques destinations populaires
INSERT INTO destinations (name, country, description, popular_season, average_price, rating, featured) VALUES
('Paris', 'France', 'La ville de l''amour avec la Tour Eiffel et le Louvre', 'Printemps', 450.00, 4.8, true),
('Tokyo', 'Japon', 'Mélange fascinant de tradition et de modernité', 'Automne', 850.00, 4.9, true),
('New York', 'États-Unis', 'La ville qui ne dort jamais', 'Toute l''année', 650.00, 4.7, true),
('Bali', 'Indonésie', 'Paradis tropical avec plages et temples', 'Été', 550.00, 4.8, true),
('Rome', 'Italie', 'Histoire antique et cuisine exceptionnelle', 'Printemps', 420.00, 4.7, false),
('Dubaï', 'Émirats Arabes Unis', 'Luxe moderne et désert', 'Hiver', 780.00, 4.6, true),
('Londres', 'Royaume-Uni', 'Culture britannique et monuments historiques', 'Été', 480.00, 4.6, false),
('Barcelone', 'Espagne', 'Architecture de Gaudí et plages méditerranéennes', 'Printemps', 390.00, 4.8, false)
ON CONFLICT DO NOTHING;

-- Index pour améliorer les performances
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_bookings_user_id ON bookings(user_id);
CREATE INDEX IF NOT EXISTS idx_bookings_booking_number ON bookings(booking_number);
CREATE INDEX IF NOT EXISTS idx_destinations_featured ON destinations(featured);
CREATE INDEX IF NOT EXISTS idx_special_offers_active ON special_offers(active);
