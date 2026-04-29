-- Create models table (AI model library)
CREATE TABLE IF NOT EXISTS models (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  model_name VARCHAR(255) NOT NULL,
  model_image_url VARCHAR(500) NOT NULL,
  thumbnail_url VARCHAR(500),
  skin_tone VARCHAR(20) NOT NULL CHECK (skin_tone IN ('fair', 'wheatish', 'dusky', 'dark')),
  facial_features VARCHAR(50) NOT NULL CHECK (facial_features IN ('north_indian', 'south_indian', 'east_indian', 'northeast_indian')),
  body_type VARCHAR(20) NOT NULL CHECK (body_type IN ('slim', 'average', 'curvy', 'plus_size')),
  gender VARCHAR(20) DEFAULT 'female' CHECK (gender IN ('female', 'male')),
  age_range VARCHAR(20),
  pose_type VARCHAR(50),
  tags TEXT[],
  popularity_score INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_models_characteristics ON models(skin_tone, facial_features, body_type);
CREATE INDEX idx_models_popularity ON models(popularity_score DESC);
CREATE INDEX idx_models_active ON models(is_active);
CREATE INDEX idx_models_tags ON models USING GIN(tags);
