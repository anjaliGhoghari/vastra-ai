-- Create generations table
CREATE TABLE IF NOT EXISTS generations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  model_id UUID NOT NULL REFERENCES models(id),
  batch_id UUID,
  status VARCHAR(20) NOT NULL DEFAULT 'queued' CHECK (status IN ('queued', 'processing', 'completed', 'failed', 'cancelled')),
  product_type VARCHAR(50) NOT NULL,
  draping_style VARCHAR(50),
  jewelry_placement TEXT[],
  background_type VARCHAR(50),
  output_resolution VARCHAR(20) DEFAULT '1024x1024',
  result_image_url VARCHAR(500),
  thumbnail_url VARCHAR(500),
  error_message TEXT,
  error_code VARCHAR(50),
  retryable BOOLEAN DEFAULT TRUE,
  retry_count INTEGER DEFAULT 0,
  processing_time_seconds INTEGER,
  ai_service_used VARCHAR(50),
  credits_used INTEGER DEFAULT 1,
  queue_position INTEGER,
  priority VARCHAR(20) DEFAULT 'normal' CHECK (priority IN ('normal', 'high')),
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW(),
  started_at TIMESTAMP,
  completed_at TIMESTAMP
);

-- Create indexes
CREATE INDEX idx_generations_user_id ON generations(user_id);
CREATE INDEX idx_generations_product_id ON generations(product_id);
CREATE INDEX idx_generations_model_id ON generations(model_id);
CREATE INDEX idx_generations_status ON generations(status);
CREATE INDEX idx_generations_batch_id ON generations(batch_id);
CREATE INDEX idx_generations_created_at ON generations(created_at DESC);
CREATE INDEX idx_generations_priority ON generations(priority, created_at);
