-- Migration pour créer la table des avis clients

CREATE TABLE IF NOT EXISTS reviews (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    booking_id INTEGER REFERENCES bookings(id) ON DELETE SET NULL,
    destination VARCHAR(255),
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    title VARCHAR(255) NOT NULL,
    comment TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'pending', -- pending, approved, rejected
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    approved_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    approved_at TIMESTAMP,

    -- Index pour améliorer les performances
    CONSTRAINT reviews_rating_check CHECK (rating BETWEEN 1 AND 5),
    CONSTRAINT reviews_status_check CHECK (status IN ('pending', 'approved', 'rejected'))
);

-- Index pour accélérer les recherches
CREATE INDEX idx_reviews_user_id ON reviews(user_id);
CREATE INDEX idx_reviews_status ON reviews(status);
CREATE INDEX idx_reviews_rating ON reviews(rating);
CREATE INDEX idx_reviews_created_at ON reviews(created_at DESC);

-- Fonction pour mettre à jour updated_at automatiquement
CREATE OR REPLACE FUNCTION update_reviews_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger pour mettre à jour updated_at
CREATE TRIGGER reviews_updated_at_trigger
    BEFORE UPDATE ON reviews
    FOR EACH ROW
    EXECUTE FUNCTION update_reviews_updated_at();

-- Insérer quelques avis de test
INSERT INTO reviews (user_id, destination, rating, title, comment, status, approved_at) VALUES
(1, 'Bali, Indonésie', 5, 'Voyage extraordinaire !', 'Un voyage extraordinaire à Bali! Le service était impeccable du début à la fin. Je recommande vivement cette agence pour vos prochaines aventures.', 'approved', CURRENT_TIMESTAMP),
(1, 'Tokyo, Japon', 5, 'Excellente expérience', 'Excellente expérience! Prix compétitifs et service client réactif. Mon voyage au Japon s''est déroulé sans aucun problème.', 'approved', CURRENT_TIMESTAMP),
(1, 'Maldives', 5, 'Vacances de rêve', 'Je voyage régulièrement et c''est la première fois que je trouve une agence aussi professionnelle. Merci pour ces vacances de rêve aux Maldives!', 'approved', CURRENT_TIMESTAMP);

COMMENT ON TABLE reviews IS 'Table des avis clients sur leurs voyages';
COMMENT ON COLUMN reviews.status IS 'Statut de l''avis: pending (en attente), approved (approuvé), rejected (rejeté)';
COMMENT ON COLUMN reviews.rating IS 'Note de 1 à 5 étoiles';
