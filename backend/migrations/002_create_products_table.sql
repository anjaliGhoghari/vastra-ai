-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product_type VARCHAR(50) NOT NULL CHECK (product_type IN ('saree', 'lehenga', 'anarkali', 'salwar_kameez', 'dress', 'necklace', 'earrings', 'bangles', 'maang_tikka', 'jewelry')),
  original_image_url VARCHAR(500) NOT NULL,
  processed_image_url VARCHAR(500),
  thumbnail_url VARCHAR(500),
  metadata JSONB DEFAULT '{}',
  image_hash VARCHAR(64),
  quality_score DECIMAL(3,2),
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'processing', 'failed', 'deleted')),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_products_user_id ON products(user_id);
CREATE INDEX idx_products_type ON products(product_type);
CREATE INDEX idx_products_created_at ON products(created_at DESC);
CREATE INDEX idx_products_image_hash ON products(image_hash);
CREATE INDEX idx_products_status ON products(status);

-- Create trigger for products table
CREATE TRIGGER update_products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
