# Vastra AI Model Generator - Design Document

## Overview

Vastra AI is a mobile-first AI-powered virtual try-on platform designed specifically for the Indian fashion retail market. The system enables retailers to generate professional model photos by combining product images with AI-generated models that reflect diverse Indian demographics and traditional styling preferences.

### Key Design Principles

1. **Mobile-First Architecture**: Optimized for smartphone usage with offline-first capabilities
2. **Cultural Authenticity**: Deep support for Indian fashion traditions (saree draping, jewelry placement, skin tones)
3. **Cost Efficiency**: Minimize API costs through intelligent caching, batch processing, and compression
4. **Scalability**: Designed to handle 10,000+ concurrent users with horizontal scaling
5. **Reliability**: Offline queue management and automatic retry mechanisms for unreliable connectivity

### Technology Stack Summary

- **Mobile App**: React Native with Expo (SDK 52+)
- **Backend API**: Node.js (Express.js) with TypeScript
- **Database**: PostgreSQL (primary), Redis (caching/queues)
- **AI Services**: OOTDiffusion (clothing try-on), Flux.1 (jewelry generation), Remove.bg (background removal)
- **Storage**: AWS S3 (images), CloudFront (CDN)
- **Authentication**: Firebase Auth
- **Payments**: Razorpay (India), Stripe (international)
- **Infrastructure**: AWS (ECS Fargate for API, RDS for PostgreSQL, ElastiCache for Redis)

---

## Architecture

### System Architecture Diagram

```mermaid
graph TB
    subgraph "Mobile App (React Native + Expo)"
        UI[UI Components]
        Camera[Camera Module]
        LocalDB[SQLite Local Storage]
        Queue[Offline Queue Manager]
        UI --> Camera
        UI --> LocalDB
        UI --> Queue
    end
    
    subgraph "Backend API (Node.js)"
        API[Express API Server]
        Auth[Auth Service]
        GenService[Generation Service]
        SubService[Subscription Service]
        QueueWorker[Queue Worker]
        API --> Auth
        API --> GenService
        API --> SubService
        QueueWorker --> GenService
    end
    
    subgraph "Data Layer"
        PG[(PostgreSQL)]
        Redis[(Redis Cache/Queue)]
        S3[S3 Storage]
    end
    
    subgraph "AI Services"
        OOTD[OOTDiffusion API]
        Flux[Flux.1 API]
        RemoveBG[Remove.bg API]
    end
    
    subgraph "External Services"
        Firebase[Firebase Auth]
        Razorpay[Razorpay]
        WhatsApp[WhatsApp API]
    end
    
    UI -->|HTTPS/REST| API
    Queue -->|Sync when online| API
    
    API --> PG
    API --> Redis
    API --> S3
    
    GenService --> OOTD
    GenService --> Flux
    GenService --> RemoveBG
    
    Auth --> Firebase
    SubService --> Razorpay
    API --> WhatsApp
    
    S3 --> CDN[CloudFront CDN]
    CDN --> UI
```

### Architecture Layers

#### 1. Presentation Layer (Mobile App)

**Technology**: React Native with Expo SDK 52+

**Key Components**:
- **Camera Module**: Uses `expo-camera` for product capture with real-time quality validation
- **Image Processing**: Local compression and preprocessing using `expo-image-manipulator`
- **Offline Storage**: SQLite database via `expo-sqlite` for local data persistence
- **Queue Manager**: Custom offline queue for generation requests with automatic sync
- **State Management**: Zustand for global state, React Query for server state
- **Navigation**: Expo Router (file-based routing)

**Offline-First Strategy**:
- All captured product images stored locally immediately
- Generation requests queued in SQLite when offline
- Background sync service monitors connectivity and processes queue
- Local cache of previously generated images (LRU eviction after 100 images)

#### 2. Application Layer (Backend API)

**Technology**: Node.js 20+ with Express.js and TypeScript

**Services Architecture**:

```typescript
// Service Layer Structure
services/
├── auth.service.ts          // User authentication and authorization
├── generation.service.ts    // AI generation orchestration
├── product.service.ts       // Product image management
├── model.service.ts         // AI model selection and management
├── subscription.service.ts  // Subscription and billing
├── queue.service.ts         // Job queue management (Bull)
└── storage.service.ts       // S3 upload/download operations
```

**API Design Pattern**: RESTful with resource-based endpoints

**Key Features**:
- JWT-based authentication with refresh tokens
- Rate limiting per subscription tier
- Request validation using Zod schemas
- Structured error handling with error codes
- Comprehensive logging (Winston) with request tracing

#### 3. Data Layer

**Primary Database**: PostgreSQL 15+
- ACID compliance for transactional data
- Full-text search for product metadata
- JSONB columns for flexible metadata storage

**Cache Layer**: Redis 7+
- Session storage (JWT blacklist, user sessions)
- API response caching (model library, user preferences)
- Job queue (Bull queue for async generation tasks)
- Rate limiting counters

**Object Storage**: AWS S3
- Product images (original and processed)
- Generated model images
- User profile images
- Lifecycle policies: Archive to Glacier after 90 days

#### 4. AI Services Integration Layer

**OOTDiffusion Integration** (Clothing Try-On):
- Self-hosted or API endpoint (Replicate/Hugging Face)
- Input: Product image (PNG, transparent background) + Model image + Pose parameters
- Output: Generated image (1024x1024 or 1536x1536)
- Processing time: 30-60 seconds
- Cost optimization: Batch similar requests, cache common model poses

**Flux.1 Integration** (Jewelry Generation):
- API: fal.ai or Replicate
- Model: Flux.1 [dev] with LoRA for jewelry placement
- Input: Product image + Model image + Placement prompt
- Output: Generated image with jewelry composited
- Processing time: 20-40 seconds

**Remove.bg Integration** (Background Removal):
- API: remove.bg or self-hosted rembg
- Input: Product photo with background
- Output: PNG with transparent background
- Processing time: 2-5 seconds
- Fallback: Local U2Net model for offline processing

---

## Components and Interfaces

### Mobile App Component Structure

```
app/
├── (auth)/
│   ├── login.tsx
│   ├── signup.tsx
│   └── onboarding.tsx
├── (tabs)/
│   ├── _layout.tsx
│   ├── home.tsx              // Dashboard
│   ├── capture.tsx           // Product capture
│   ├── generate.tsx          // Generation interface
│   ├── gallery.tsx           // Image gallery
│   └── profile.tsx           // Settings & subscription
├── generation/
│   ├── [id].tsx              // Generation detail view
│   ├── model-selection.tsx   // Model customization
│   └── draping-style.tsx     // Saree draping selection
└── _layout.tsx               // Root layout

components/
├── camera/
│   ├── ProductCamera.tsx     // Camera with quality validation
│   ├── QualityIndicator.tsx  // Real-time quality feedback
│   └── CaptureGuide.tsx      // Overlay guides for product types
├── generation/
│   ├── ModelSelector.tsx     // Model characteristic selection
│   ├── DrapingStylePicker.tsx
│   ├── GenerationProgress.tsx
│   └── BatchProcessor.tsx
├── gallery/
│   ├── ImageGrid.tsx
│   ├── ImageDetail.tsx
│   └── FilterBar.tsx
└── shared/
    ├── OfflineIndicator.tsx
    ├── SubscriptionBanner.tsx
    └── LanguageSelector.tsx
```

### Backend API Endpoints

#### Authentication Endpoints

```typescript
POST   /api/v1/auth/register
POST   /api/v1/auth/login
POST   /api/v1/auth/refresh
POST   /api/v1/auth/logout
POST   /api/v1/auth/verify-email
POST   /api/v1/auth/reset-password
```

#### Product Management Endpoints

```typescript
POST   /api/v1/products                    // Upload product image
GET    /api/v1/products                    // List user's products
GET    /api/v1/products/:id                // Get product details
PUT    /api/v1/products/:id                // Update product metadata
DELETE /api/v1/products/:id                // Delete product
POST   /api/v1/products/:id/remove-bg      // Remove background
```

#### Generation Endpoints

```typescript
POST   /api/v1/generations                 // Create generation request
GET    /api/v1/generations                 // List generations
GET    /api/v1/generations/:id             // Get generation status/result
POST   /api/v1/generations/batch           // Batch generation
DELETE /api/v1/generations/:id             // Delete generation
POST   /api/v1/generations/:id/regenerate  // Regenerate with new settings
```

#### Model Library Endpoints

```typescript
GET    /api/v1/models                      // List available models
GET    /api/v1/models/search               // Search models by characteristics
GET    /api/v1/models/:id                  // Get model details
```

#### Subscription Endpoints

```typescript
GET    /api/v1/subscriptions/plans         // List subscription plans
POST   /api/v1/subscriptions/subscribe     // Create subscription
GET    /api/v1/subscriptions/current       // Get current subscription
POST   /api/v1/subscriptions/cancel        // Cancel subscription
GET    /api/v1/subscriptions/usage         // Get usage statistics
```

#### Sharing Endpoints

```typescript
POST   /api/v1/share/whatsapp              // Share to WhatsApp
POST   /api/v1/share/generate-link         // Generate shareable link
```

### API Request/Response Schemas

#### Generation Request Schema

```typescript
interface GenerationRequest {
  productId: string;                    // UUID of uploaded product
  productType: 'saree' | 'dress' | 'jewelry';
  modelCharacteristics: {
    skinTone: 'fair' | 'wheatish' | 'dusky' | 'dark';
    facialFeatures: 'north_indian' | 'south_indian' | 'east_indian' | 'northeast_indian';
    bodyType: 'slim' | 'average' | 'curvy' | 'plus_size';
  };
  modelId?: string;                     // Optional: specific model selection
  drapingStyle?: 'nivi' | 'bengali' | 'gujarati' | 'maharashtrian' | 'butterfly' | 'lehenga';
  jewelryPlacement?: Array<'necklace' | 'earrings' | 'bangles' | 'rings' | 'maang_tikka' | 'nose_ring'>;
  outputResolution?: '1024x1024' | '1536x1536';
  priority?: 'normal' | 'high';         // High priority for paid tiers
}

interface GenerationResponse {
  id: string;                           // Generation UUID
  status: 'queued' | 'processing' | 'completed' | 'failed';
  estimatedCompletionTime?: number;     // Seconds
  queuePosition?: number;
  resultUrl?: string;                   // S3 URL when completed
  thumbnailUrl?: string;
  error?: {
    code: string;
    message: string;
    retryable: boolean;
  };
  metadata: {
    processingTime?: number;
    modelUsed: string;
    creditsUsed: number;
  };
  createdAt: string;
  completedAt?: string;
}
```

#### Batch Generation Request Schema

```typescript
interface BatchGenerationRequest {
  products: Array<{
    productId: string;
    productType: 'saree' | 'dress' | 'jewelry';
  }>;
  sharedSettings: {
    modelCharacteristics: ModelCharacteristics;
    modelId?: string;
    drapingStyle?: DrapingStyle;
    outputResolution?: Resolution;
  };
  priority?: 'normal' | 'high';
}

interface BatchGenerationResponse {
  batchId: string;
  totalItems: number;
  status: 'queued' | 'processing' | 'completed' | 'partial_failure';
  progress: {
    completed: number;
    failed: number;
    remaining: number;
  };
  generations: GenerationResponse[];
  estimatedCompletionTime?: number;
}
```

---

## Data Models

### Database Schema

#### Users Table

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20) UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(255),
  business_name VARCHAR(255),
  language VARCHAR(10) DEFAULT 'en',
  email_verified BOOLEAN DEFAULT FALSE,
  phone_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  last_login_at TIMESTAMP,
  deleted_at TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_phone ON users(phone);
```

#### Products Table

```sql
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product_type VARCHAR(50) NOT NULL CHECK (product_type IN ('saree', 'dress', 'jewelry')),
  original_image_url VARCHAR(500) NOT NULL,
  processed_image_url VARCHAR(500),        -- Background removed
  thumbnail_url VARCHAR(500),
  metadata JSONB DEFAULT '{}',             -- Product name, description, price, etc.
  image_hash VARCHAR(64),                  -- For duplicate detection
  quality_score DECIMAL(3,2),              -- 0.00 to 1.00
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'processing', 'failed', 'deleted')),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_products_user_id ON products(user_id);
CREATE INDEX idx_products_type ON products(product_type);
CREATE INDEX idx_products_created_at ON products(created_at DESC);
CREATE INDEX idx_products_image_hash ON products(image_hash);
```

#### Models Table (AI Model Library)

```sql
CREATE TABLE models (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  model_name VARCHAR(255) NOT NULL,
  model_image_url VARCHAR(500) NOT NULL,
  thumbnail_url VARCHAR(500),
  skin_tone VARCHAR(20) NOT NULL,
  facial_features VARCHAR(50) NOT NULL,
  body_type VARCHAR(20) NOT NULL,
  gender VARCHAR(20) DEFAULT 'female',
  age_range VARCHAR(20),                   -- '20-30', '30-40', etc.
  pose_type VARCHAR(50),                   -- 'standing', 'sitting', 'walking'
  tags TEXT[],                             -- Searchable tags
  popularity_score INTEGER DEFAULT 0,      -- For ranking
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_models_characteristics ON models(skin_tone, facial_features, body_type);
CREATE INDEX idx_models_popularity ON models(popularity_score DESC);
```

#### Generations Table

```sql
CREATE TABLE generations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  model_id UUID NOT NULL REFERENCES models(id),
  batch_id UUID,                           -- For batch processing
  status VARCHAR(20) NOT NULL DEFAULT 'queued' 
    CHECK (status IN ('queued', 'processing', 'completed', 'failed', 'cancelled')),
  product_type VARCHAR(50) NOT NULL,
  draping_style VARCHAR(50),
  jewelry_placement TEXT[],
  output_resolution VARCHAR(20) DEFAULT '1024x1024',
  result_image_url VARCHAR(500),
  thumbnail_url VARCHAR(500),
  error_message TEXT,
  error_code VARCHAR(50),
  retryable BOOLEAN DEFAULT TRUE,
  retry_count INTEGER DEFAULT 0,
  processing_time_seconds INTEGER,
  ai_service_used VARCHAR(50),             -- 'ootdiffusion', 'flux1'
  credits_used INTEGER DEFAULT 1,
  queue_position INTEGER,
  priority VARCHAR(20) DEFAULT 'normal',
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW(),
  started_at TIMESTAMP,
  completed_at TIMESTAMP
);

CREATE INDEX idx_generations_user_id ON generations(user_id);
CREATE INDEX idx_generations_status ON generations(status);
CREATE INDEX idx_generations_batch_id ON generations(batch_id);
CREATE INDEX idx_generations_created_at ON generations(created_at DESC);
```

#### Subscriptions Table

```sql
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  plan_type VARCHAR(50) NOT NULL CHECK (plan_type IN ('free_trial', 'basic', 'pro', 'enterprise')),
  status VARCHAR(20) NOT NULL DEFAULT 'active' 
    CHECK (status IN ('active', 'cancelled', 'expired', 'suspended')),
  generation_quota INTEGER NOT NULL,       -- Monthly quota
  generations_used INTEGER DEFAULT 0,
  price_inr DECIMAL(10,2),
  billing_cycle VARCHAR(20),               -- 'monthly', 'yearly'
  payment_gateway VARCHAR(50),             -- 'razorpay', 'stripe'
  payment_gateway_subscription_id VARCHAR(255),
  current_period_start TIMESTAMP NOT NULL,
  current_period_end TIMESTAMP NOT NULL,
  cancelled_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_subscriptions_user_id ON subscriptions(user_id);
CREATE INDEX idx_subscriptions_status ON subscriptions(status);
CREATE UNIQUE INDEX idx_subscriptions_active_user ON subscriptions(user_id) 
  WHERE status = 'active';
```

#### Payments Table

```sql
CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id),
  subscription_id UUID REFERENCES subscriptions(id),
  amount_inr DECIMAL(10,2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'INR',
  payment_gateway VARCHAR(50) NOT NULL,
  payment_gateway_transaction_id VARCHAR(255),
  payment_method VARCHAR(50),              -- 'upi', 'card', 'netbanking'
  status VARCHAR(20) NOT NULL DEFAULT 'pending' 
    CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW(),
  completed_at TIMESTAMP
);

CREATE INDEX idx_payments_user_id ON payments(user_id);
CREATE INDEX idx_payments_subscription_id ON payments(subscription_id);
CREATE INDEX idx_payments_status ON payments(status);
```

#### Usage Analytics Table

```sql
CREATE TABLE usage_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id),
  event_type VARCHAR(50) NOT NULL,         -- 'generation_created', 'image_shared', etc.
  event_data JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_analytics_user_id ON usage_analytics(user_id);
CREATE INDEX idx_analytics_event_type ON usage_analytics(event_type);
CREATE INDEX idx_analytics_created_at ON usage_analytics(created_at DESC);
```

### Mobile App Local Database Schema (SQLite)

```sql
-- Offline queue for generation requests
CREATE TABLE offline_queue (
  id TEXT PRIMARY KEY,
  request_type TEXT NOT NULL,              -- 'generation', 'product_upload'
  request_payload TEXT NOT NULL,           -- JSON string
  local_image_path TEXT,
  retry_count INTEGER DEFAULT 0,
  status TEXT DEFAULT 'pending',           -- 'pending', 'syncing', 'synced', 'failed'
  created_at INTEGER NOT NULL,
  synced_at INTEGER
);

-- Local cache of generated images
CREATE TABLE image_cache (
  id TEXT PRIMARY KEY,
  generation_id TEXT UNIQUE,
  image_path TEXT NOT NULL,
  thumbnail_path TEXT,
  metadata TEXT,                           -- JSON string
  last_accessed INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);

-- User preferences
CREATE TABLE user_preferences (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);
```

### TypeScript Interfaces

```typescript
// Domain Models
interface User {
  id: string;
  email: string;
  phone?: string;
  fullName?: string;
  businessName?: string;
  language: string;
  emailVerified: boolean;
  phoneVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

interface Product {
  id: string;
  userId: string;
  productType: 'saree' | 'dress' | 'jewelry';
  originalImageUrl: string;
  processedImageUrl?: string;
  thumbnailUrl?: string;
  metadata: {
    name?: string;
    description?: string;
    price?: number;
    sku?: string;
    [key: string]: any;
  };
  imageHash?: string;
  qualityScore?: number;
  status: 'active' | 'processing' | 'failed' | 'deleted';
  createdAt: Date;
  updatedAt: Date;
}

interface Model {
  id: string;
  modelName: string;
  modelImageUrl: string;
  thumbnailUrl?: string;
  skinTone: 'fair' | 'wheatish' | 'dusky' | 'dark';
  facialFeatures: 'north_indian' | 'south_indian' | 'east_indian' | 'northeast_indian';
  bodyType: 'slim' | 'average' | 'curvy' | 'plus_size';
  gender: 'female' | 'male';
  ageRange?: string;
  poseType?: string;
  tags: string[];
  popularityScore: number;
  isActive: boolean;
  createdAt: Date;
}

interface Generation {
  id: string;
  userId: string;
  productId: string;
  modelId: string;
  batchId?: string;
  status: 'queued' | 'processing' | 'completed' | 'failed' | 'cancelled';
  productType: 'saree' | 'dress' | 'jewelry';
  drapingStyle?: string;
  jewelryPlacement?: string[];
  outputResolution: '1024x1024' | '1536x1536';
  resultImageUrl?: string;
  thumbnailUrl?: string;
  errorMessage?: string;
  errorCode?: string;
  retryable: boolean;
  retryCount: number;
  processingTimeSeconds?: number;
  aiServiceUsed?: string;
  creditsUsed: number;
  queuePosition?: number;
  priority: 'normal' | 'high';
  metadata: Record<string, any>;
  createdAt: Date;
  startedAt?: Date;
  completedAt?: Date;
}

interface Subscription {
  id: string;
  userId: string;
  planType: 'free_trial' | 'basic' | 'pro' | 'enterprise';
  status: 'active' | 'cancelled' | 'expired' | 'suspended';
  generationQuota: number;
  generationsUsed: number;
  priceInr?: number;
  billingCycle?: 'monthly' | 'yearly';
  paymentGateway?: string;
  paymentGatewaySubscriptionId?: string;
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  cancelledAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
```

---


## Error Handling

### Error Classification

Errors in the Vastra AI system are classified into the following categories:

#### 1. Client Errors (4xx)

**Validation Errors** (400 Bad Request):
- Invalid product image format or size
- Missing required fields in generation request
- Invalid model characteristics combination
- Quota exceeded for subscription tier

**Authentication Errors** (401 Unauthorized):
- Invalid or expired JWT token
- Email/phone not verified
- Account suspended or deleted

**Authorization Errors** (403 Forbidden):
- Insufficient subscription tier for requested feature
- Attempting to access another user's resources
- Feature not available in current region

**Resource Not Found** (404 Not Found):
- Product ID does not exist
- Generation ID not found
- Model ID invalid

**Rate Limiting** (429 Too Many Requests):
- API rate limit exceeded for subscription tier
- Too many concurrent generation requests

#### 2. Server Errors (5xx)

**Internal Server Errors** (500):
- Unhandled exceptions in application code
- Database connection failures
- Unexpected AI service responses

**Service Unavailable** (503):
- AI service (OOTDiffusion/Flux.1) temporarily down
- Database maintenance mode
- Queue system overloaded

**Gateway Timeout** (504):
- AI generation exceeded timeout threshold (120 seconds)
- External API (Remove.bg, payment gateway) timeout

### Error Response Format

All API errors follow a consistent structure:

```typescript
interface ErrorResponse {
  error: {
    code: string;                    // Machine-readable error code
    message: string;                 // Human-readable error message
    details?: Record<string, any>;   // Additional context
    retryable: boolean;              // Whether client should retry
    retryAfter?: number;             // Seconds to wait before retry
    documentationUrl?: string;       // Link to error documentation
  };
  requestId: string;                 // For support/debugging
  timestamp: string;                 // ISO 8601 timestamp
}
```

**Example Error Responses**:

```json
{
  "error": {
    "code": "QUOTA_EXCEEDED",
    "message": "Monthly generation quota exhausted. Upgrade your plan or wait for renewal.",
    "details": {
      "quotaLimit": 100,
      "quotaUsed": 100,
      "renewalDate": "2025-02-01T00:00:00Z"
    },
    "retryable": false,
    "documentationUrl": "https://docs.vastraai.com/errors/quota-exceeded"
  },
  "requestId": "req_abc123xyz",
  "timestamp": "2025-01-15T10:30:00Z"
}
```

```json
{
  "error": {
    "code": "AI_SERVICE_TIMEOUT",
    "message": "Image generation took longer than expected. Your request has been queued and will complete shortly.",
    "details": {
      "generationId": "gen_xyz789",
      "estimatedCompletionTime": 120
    },
    "retryable": true,
    "retryAfter": 60
  },
  "requestId": "req_def456uvw",
  "timestamp": "2025-01-15T10:35:00Z"
}
```

### Error Handling Strategies

#### Mobile App Error Handling

**Network Errors**:
- Detect offline state immediately
- Queue requests locally in SQLite
- Display offline indicator in UI
- Auto-retry when connectivity restored
- Show sync progress to user

**Validation Errors**:
- Validate inputs client-side before API call
- Display inline error messages near form fields
- Provide specific guidance (e.g., "Image must be at least 1024x1024")
- Allow user to correct and resubmit

**Quota Errors**:
- Display remaining credits prominently in UI
- Show upgrade prompt when quota low (< 10 credits)
- Block generation UI when quota exhausted
- Provide clear path to upgrade subscription

**Generation Failures**:
- Automatically retry up to 3 times with exponential backoff
- Display specific error message to user
- Offer manual retry button
- Suggest alternative settings if applicable (e.g., different model, lower resolution)

#### Backend API Error Handling

**AI Service Failures**:
```typescript
async function generateWithRetry(request: GenerationRequest, maxRetries = 3): Promise<GenerationResult> {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const result = await aiService.generate(request);
      return result;
    } catch (error) {
      if (attempt === maxRetries || !isRetryableError(error)) {
        await markGenerationFailed(request.id, error);
        throw error;
      }
      
      const backoffMs = Math.min(1000 * Math.pow(2, attempt), 30000);
      await sleep(backoffMs);
    }
  }
}
```

**Database Transaction Failures**:
- Wrap critical operations in transactions
- Implement automatic rollback on failure
- Use optimistic locking for concurrent updates
- Log all transaction failures for monitoring

**Payment Gateway Failures**:
- Implement idempotency keys for payment requests
- Store payment attempts for reconciliation
- Provide webhook handlers for async payment confirmations
- Send email notifications for failed payments

### Logging and Monitoring

**Structured Logging**:
```typescript
logger.error('Generation failed', {
  generationId: generation.id,
  userId: user.id,
  productType: generation.productType,
  aiService: 'ootdiffusion',
  errorCode: 'AI_SERVICE_TIMEOUT',
  errorMessage: error.message,
  retryCount: generation.retryCount,
  processingTime: Date.now() - generation.startedAt,
  requestId: req.id
});
```

**Monitoring Metrics**:
- Generation success rate (target: > 95%)
- Average generation time (target: < 60 seconds)
- API error rate by endpoint (target: < 1%)
- Queue depth and processing lag
- AI service availability (target: > 99%)
- Database query performance
- Cache hit rate (target: > 80%)

**Alerting Thresholds**:
- Generation failure rate > 10% in 5 minutes
- API error rate > 5% in 5 minutes
- Queue depth > 1000 items
- AI service response time > 90 seconds (p95)
- Database connection pool exhaustion

---

## Testing Strategy

### Testing Approach

Vastra AI requires a comprehensive testing strategy that balances speed, coverage, and cost. Property-based testing is **not applicable** for this feature because it primarily involves:
- UI rendering and user interactions
- External API integrations (testing third-party service behavior)
- Infrastructure orchestration
- Side-effect heavy operations (file uploads, database writes)

Instead, we employ a multi-layered testing approach:

### 1. Unit Tests

**Scope**: Individual functions, utilities, and business logic

**Framework**: Jest (backend), Jest + React Native Testing Library (mobile)

**Coverage Target**: 80% code coverage

**Key Areas**:
- Input validation functions
- Data transformation utilities
- Business logic (quota calculation, pricing logic)
- Error handling utilities
- Image processing helpers

**Example Unit Tests**:

```typescript
// Backend: Quota validation
describe('SubscriptionService.checkQuota', () => {
  it('should return true when user has remaining quota', () => {
    const subscription = { generationQuota: 100, generationsUsed: 50 };
    expect(checkQuota(subscription)).toBe(true);
  });

  it('should return false when quota exhausted', () => {
    const subscription = { generationQuota: 100, generationsUsed: 100 };
    expect(checkQuota(subscription)).toBe(false);
  });

  it('should handle unlimited quota for enterprise plans', () => {
    const subscription = { planType: 'enterprise', generationQuota: -1, generationsUsed: 1000 };
    expect(checkQuota(subscription)).toBe(true);
  });
});

// Mobile: Image quality validation
describe('validateImageQuality', () => {
  it('should reject images below minimum resolution', () => {
    const result = validateImageQuality({ width: 800, height: 600 });
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Image must be at least 1024x1024 pixels');
  });

  it('should accept images meeting minimum requirements', () => {
    const result = validateImageQuality({ width: 1024, height: 1024 });
    expect(result.valid).toBe(true);
  });
});
```

### 2. Integration Tests

**Scope**: API endpoints, database operations, external service integrations

**Framework**: Jest + Supertest (API), Detox (mobile E2E)

**Coverage Target**: All critical user flows

**Key Areas**:
- API endpoint request/response cycles
- Database CRUD operations
- Authentication and authorization flows
- File upload and storage
- Payment gateway integration (using test mode)
- AI service integration (using mocks or test endpoints)

**Example Integration Tests**:

```typescript
// API Integration Test
describe('POST /api/v1/generations', () => {
  it('should create generation request and return queued status', async () => {
    const token = await getAuthToken(testUser);
    const product = await createTestProduct(testUser.id);
    
    const response = await request(app)
      .post('/api/v1/generations')
      .set('Authorization', `Bearer ${token}`)
      .send({
        productId: product.id,
        productType: 'saree',
        modelCharacteristics: {
          skinTone: 'wheatish',
          facialFeatures: 'north_indian',
          bodyType: 'average'
        },
        drapingStyle: 'nivi'
      });
    
    expect(response.status).toBe(201);
    expect(response.body.status).toBe('queued');
    expect(response.body.id).toBeDefined();
    
    // Verify database record created
    const generation = await db.generations.findById(response.body.id);
    expect(generation).toBeDefined();
    expect(generation.status).toBe('queued');
  });

  it('should reject request when quota exhausted', async () => {
    const token = await getAuthToken(testUserWithNoQuota);
    
    const response = await request(app)
      .post('/api/v1/generations')
      .set('Authorization', `Bearer ${token}`)
      .send(validGenerationRequest);
    
    expect(response.status).toBe(403);
    expect(response.body.error.code).toBe('QUOTA_EXCEEDED');
  });
});
```

### 3. End-to-End Tests (Mobile)

**Scope**: Complete user workflows from UI to backend

**Framework**: Detox (React Native E2E testing)

**Coverage Target**: Critical user journeys

**Key Flows**:
1. User registration and onboarding
2. Product capture and upload
3. Model selection and generation request
4. View generated image and share to WhatsApp
5. Subscription upgrade flow
6. Offline mode: capture product, queue generation, sync when online

**Example E2E Test**:

```typescript
describe('Generation Flow', () => {
  beforeAll(async () => {
    await device.launchApp({ newInstance: true });
    await loginAsTestUser();
  });

  it('should complete full generation workflow', async () => {
    // Navigate to capture screen
    await element(by.id('tab-capture')).tap();
    
    // Capture product image
    await element(by.id('camera-capture-button')).tap();
    await waitFor(element(by.id('product-preview'))).toBeVisible().withTimeout(5000);
    
    // Confirm product
    await element(by.id('confirm-product-button')).tap();
    
    // Select model characteristics
    await element(by.id('skin-tone-wheatish')).tap();
    await element(by.id('body-type-average')).tap();
    await element(by.id('continue-button')).tap();
    
    // Select draping style
    await element(by.id('draping-style-nivi')).tap();
    await element(by.id('generate-button')).tap();
    
    // Wait for generation to complete
    await waitFor(element(by.id('generation-result')))
      .toBeVisible()
      .withTimeout(90000);
    
    // Verify result displayed
    await expect(element(by.id('generated-image'))).toBeVisible();
    await expect(element(by.id('share-button'))).toBeVisible();
  });
});
```

### 4. AI Service Mock Testing

**Scope**: Test application behavior without calling real AI services

**Strategy**: Create mock responses for OOTDiffusion and Flux.1 APIs

**Benefits**:
- Fast test execution
- No API costs during testing
- Predictable test results
- Test error scenarios (timeouts, failures)

**Mock Implementation**:

```typescript
// Mock AI Service for Testing
class MockOOTDiffusionService implements AIService {
  async generate(request: GenerationRequest): Promise<GenerationResult> {
    // Simulate processing delay
    await sleep(2000);
    
    // Return mock result
    return {
      imageUrl: 'https://mock-cdn.com/generated-image.png',
      processingTime: 2,
      modelUsed: 'ootdiffusion-v1'
    };
  }
  
  async generateWithError(errorType: string): Promise<GenerationResult> {
    if (errorType === 'timeout') {
      await sleep(120000);
      throw new Error('Generation timeout');
    }
    throw new Error(`Mock error: ${errorType}`);
  }
}
```

### 5. Performance Testing

**Scope**: Load testing, stress testing, scalability validation

**Tools**: k6 (load testing), Artillery (API testing)

**Key Scenarios**:
- 100 concurrent users creating generations
- 1000 requests per minute to API endpoints
- Batch processing of 50 products simultaneously
- Database query performance under load

**Performance Targets**:
- API response time: p95 < 500ms (excluding AI generation)
- Generation completion time: p95 < 90 seconds
- Database query time: p95 < 100ms
- Concurrent users supported: 10,000+

### 6. Security Testing

**Scope**: Authentication, authorization, data protection

**Key Areas**:
- JWT token validation and expiration
- SQL injection prevention (parameterized queries)
- XSS prevention (input sanitization)
- CSRF protection
- Rate limiting effectiveness
- File upload security (type validation, size limits)
- Sensitive data encryption (passwords, payment info)

**Tools**: OWASP ZAP, Burp Suite, npm audit

### 7. Accessibility Testing

**Scope**: Mobile app accessibility for users with disabilities

**Standards**: WCAG 2.1 Level AA compliance

**Key Areas**:
- Screen reader compatibility (iOS VoiceOver, Android TalkBack)
- Sufficient color contrast ratios (4.5:1 for text)
- Touch target sizes (minimum 44x44 points)
- Keyboard navigation support
- Alternative text for images

**Note**: Full WCAG validation requires manual testing with assistive technologies and expert accessibility review.

### Test Execution Strategy

**Development Phase**:
- Run unit tests on every commit (pre-commit hook)
- Run integration tests on pull requests (CI pipeline)
- Run E2E tests nightly (automated)

**Pre-Release**:
- Full test suite execution
- Performance testing with production-like load
- Security audit
- Manual accessibility testing

**Production Monitoring**:
- Synthetic monitoring (health checks every 5 minutes)
- Real user monitoring (RUM) for mobile app performance
- Error tracking (Sentry)
- Usage analytics

---

## Cost Optimization Strategies for MVP

### 1. AI Service Cost Optimization

**OOTDiffusion**:
- **Self-Hosting Option**: Deploy OOTDiffusion on AWS EC2 GPU instances (g4dn.xlarge: ~$0.50/hour)
  - Cost per generation: ~$0.01 (assuming 60 seconds processing time)
  - Break-even point: ~50 generations per hour vs. API pricing
- **API Option**: Use Replicate or Hugging Face Inference API
  - Cost: ~$0.05-0.10 per generation
  - No infrastructure management overhead
- **Recommendation for MVP**: Start with API, migrate to self-hosted after 1000+ generations/day

**Flux.1**:
- Use fal.ai Flux.1 [schnell] for faster, cheaper generation
  - Cost: ~$0.025 per image (vs. $0.05 for [dev])
  - Processing time: 1-4 steps (5-10 seconds)
- Implement LoRA caching to reuse trained models

**Remove.bg**:
- Free tier: 50 API calls/month
- Paid tier: $0.20 per image
- **Alternative**: Self-host rembg (U2Net model)
  - One-time setup cost
  - $0.001 per image (compute only)
- **Recommendation**: Self-host rembg for MVP to minimize costs

**Estimated AI Costs (MVP - 1000 generations/month)**:
- OOTDiffusion (API): $50-100
- Flux.1 (jewelry): $25
- Background removal (self-hosted): $1
- **Total**: ~$75-125/month

### 2. Infrastructure Cost Optimization

**Compute**:
- Use AWS ECS Fargate Spot instances (70% cost savings)
- Auto-scaling based on queue depth (scale down during low usage)
- Estimated cost: $50-100/month for MVP

**Database**:
- Start with AWS RDS PostgreSQL t3.micro ($15/month)
- Enable automated backups (7-day retention)
- Upgrade to t3.small when > 1000 active users

**Storage**:
- S3 Standard for recent images (30 days)
- S3 Intelligent-Tiering for older images (automatic cost optimization)
- CloudFront CDN with caching (reduce S3 GET requests)
- Estimated cost: $20-30/month for 10,000 images

**Redis**:
- AWS ElastiCache t3.micro ($15/month)
- Use for session storage and job queue only

**Total Infrastructure Cost (MVP)**: ~$100-150/month

### 3. Development Cost Optimization

**Use Managed Services**:
- Firebase Auth (free tier: 10,000 MAU)
- Expo EAS Build (free tier: 30 builds/month)
- Sentry error tracking (free tier: 5,000 events/month)

**Open Source Tools**:
- React Native + Expo (free)
- PostgreSQL (free)
- Redis (free)
- OOTDiffusion model (open source)

**Avoid Premium Services for MVP**:
- Skip Twilio SMS (use email verification only)
- Skip advanced analytics (use Google Analytics free tier)
- Skip CDN for API (only for images)

### 4. Operational Cost Optimization

**Monitoring**:
- Use AWS CloudWatch free tier (10 custom metrics, 1M API requests)
- Sentry free tier for error tracking
- Google Analytics for mobile app analytics

**CI/CD**:
- GitHub Actions free tier (2,000 minutes/month)
- Expo EAS Build free tier

**Total Operational Cost (MVP)**: $0-20/month

### MVP Total Cost Estimate

| Category | Monthly Cost |
|----------|--------------|
| AI Services | $75-125 |
| Infrastructure | $100-150 |
| Development Tools | $0-20 |
| **Total** | **$175-295** |

**Revenue Target for Break-Even** (assuming $10/month subscription):
- 18-30 paying subscribers

### Scaling Cost Projections

**At 100 Paying Users** (10,000 generations/month):
- AI Services: $750-1,250
- Infrastructure: $300-400
- Total: ~$1,050-1,650/month
- Revenue: $1,000/month
- **Margin**: -5% to +40% (depending on optimization)

**At 500 Paying Users** (50,000 generations/month):
- AI Services: $3,750-6,250 (self-hosted OOTDiffusion recommended)
- Infrastructure: $800-1,200
- Total: ~$4,550-7,450/month
- Revenue: $5,000/month
- **Margin**: -33% to +10%

**Cost Optimization at Scale**:
- Migrate to self-hosted OOTDiffusion (reduces AI costs by 80%)
- Implement aggressive caching (reduce duplicate generations)
- Negotiate volume discounts with AI service providers
- Use reserved instances for predictable workloads

---

## Deployment Architecture

### MVP Deployment (Single Region)

```mermaid
graph TB
    subgraph "AWS Region: ap-south-1 (Mumbai)"
        subgraph "Public Subnet"
            ALB[Application Load Balancer]
            NAT[NAT Gateway]
        end
        
        subgraph "Private Subnet"
            ECS[ECS Fargate Tasks<br/>API Servers]
            Worker[ECS Fargate Tasks<br/>Queue Workers]
        end
        
        subgraph "Data Layer"
            RDS[(RDS PostgreSQL<br/>t3.micro)]
            Redis[(ElastiCache Redis<br/>t3.micro)]
        end
        
        subgraph "Storage"
            S3[S3 Bucket<br/>Images]
        end
    end
    
    CDN[CloudFront CDN]
    Mobile[Mobile Apps]
    
    Mobile -->|HTTPS| CDN
    CDN -->|Cache Miss| ALB
    ALB --> ECS
    ECS --> RDS
    ECS --> Redis
    ECS --> S3
    Worker --> Redis
    Worker --> RDS
    Worker --> S3
    
    S3 --> CDN
```

### Production Deployment (Multi-Region)

For future scaling beyond MVP, implement multi-region deployment:
- Primary region: ap-south-1 (Mumbai, India)
- Secondary region: ap-southeast-1 (Singapore)
- Database replication: RDS read replicas in secondary region
- CDN: CloudFront with global edge locations
- Failover: Route53 health checks with automatic failover

---

## Security Considerations

### Data Protection

**Encryption at Rest**:
- Database: AWS RDS encryption enabled (AES-256)
- S3: Server-side encryption (SSE-S3)
- Redis: Encryption enabled for ElastiCache

**Encryption in Transit**:
- All API communication over HTTPS (TLS 1.3)
- Certificate management via AWS Certificate Manager
- Mobile app enforces HTTPS only (no HTTP fallback)

**Sensitive Data Handling**:
- Passwords: bcrypt hashing (cost factor: 12)
- JWT tokens: RS256 signing with key rotation every 90 days
- Payment information: Never stored (tokenized via Razorpay/Stripe)
- PII: Encrypted in database, access logged

### Authentication & Authorization

**Multi-Factor Authentication**:
- Email verification required for signup
- Optional phone verification for high-value accounts
- OTP for password reset

**Session Management**:
- JWT access tokens (15-minute expiry)
- Refresh tokens (30-day expiry, stored in Redis)
- Token blacklist for logout
- Automatic session termination after 30 days of inactivity

**Role-Based Access Control**:
- User roles: free_user, basic_user, pro_user, enterprise_user, admin
- Resource-level permissions (users can only access their own data)
- Admin panel with audit logging

### API Security

**Rate Limiting**:
- Free tier: 10 requests/minute
- Basic tier: 30 requests/minute
- Pro tier: 100 requests/minute
- Enterprise tier: 500 requests/minute

**Input Validation**:
- Zod schema validation for all API inputs
- File upload validation (type, size, content)
- SQL injection prevention (parameterized queries)
- XSS prevention (input sanitization)

**CORS Configuration**:
- Whitelist mobile app origins only
- No wildcard (*) origins in production

### Compliance

**GDPR Compliance**:
- User data export functionality
- Right to deletion (30-day grace period)
- Privacy policy and terms of service
- Cookie consent (web version)

**PCI DSS Compliance**:
- No credit card data stored
- Payment processing via PCI-compliant gateways (Razorpay/Stripe)

**Data Residency**:
- Indian user data stored in ap-south-1 (Mumbai) region
- Compliance with Indian data protection laws

---

## Future Enhancements (Post-MVP)

### Phase 2 Features

1. **Web Application**
   - Desktop browser support for larger screens
   - Bulk upload via drag-and-drop
   - Advanced editing tools (color correction, background replacement)

2. **E-commerce Platform Integration**
   - Shopify plugin
   - WooCommerce integration
   - Direct product listing sync

3. **Advanced AI Features**
   - Custom model training from user photos
   - Video generation (animated try-on)
   - 3D model generation for AR try-on

4. **Collaboration Features**
   - Team accounts with role-based access
   - Shared galleries and collections
   - Commenting and approval workflows

5. **Analytics Dashboard**
   - Generation performance metrics
   - Cost tracking per product
   - A/B testing for model variations

### Scalability Roadmap

**10,000 Users**:
- Migrate to self-hosted OOTDiffusion
- Implement Redis cluster for high availability
- Database read replicas for query optimization

**50,000 Users**:
- Multi-region deployment
- Microservices architecture (separate generation service)
- Kubernetes for container orchestration

**100,000+ Users**:
- Global CDN with edge caching
- Database sharding by user region
- Dedicated AI inference infrastructure

---

## Conclusion

The Vastra AI design provides a scalable, cost-effective solution for Indian fashion retailers to generate AI-powered model photos. The architecture balances MVP speed-to-market with future scalability, leveraging managed services and open-source AI models to minimize initial costs while maintaining high quality and performance.

**Key Design Decisions**:
1. **Mobile-first with offline support**: Addresses unreliable connectivity in target market
2. **Modular AI service integration**: Allows easy swapping of AI providers as technology evolves
3. **Cost-optimized infrastructure**: Keeps MVP costs under $300/month while supporting 1000+ generations
4. **Cultural authenticity**: Deep support for Indian fashion traditions differentiates from generic virtual try-on solutions
5. **Scalable architecture**: Clear path from MVP to enterprise-scale deployment

**Next Steps**:
1. Review and approve design document
2. Create detailed implementation tasks
3. Set up development environment and CI/CD pipeline
4. Begin Phase 1 implementation (core generation flow)
