# Vastra AI - Implementation Tasks (REVISED)

## 🎯 New Priority: Core Functionality First

**Focus**: Camera → Capture → Model Selection → AI Generation  
**Later**: Authentication, Subscriptions, Advanced Features

---

## Phase 1: Project Setup & Infrastructure (Week 1) ✅ COMPLETE

### Task 1.1: Initialize Project Structure ✅
**Status**: Complete

### Task 1.2: Set Up Development Environment ✅
**Status**: Complete

### Task 1.3: Set Up PostgreSQL Database ✅
**Status**: Complete

### Task 1.4: Set Up Redis Cache ✅
**Status**: Complete

### Task 1.5: Set Up AWS S3 Storage
**Status**: Not Started
**Priority**: High
**Estimated Time**: 3 hours

---

## Phase 2: Product Capture & Camera (Week 1-2) ✅ COMPLETE

### Task 2.1: Build Camera Module
**Status**: ✅ Complete
**Priority**: HIGH - START WITH THIS
**Estimated Time**: 6 hours

**Description**: Implement product capture with camera

**Acceptance Criteria**:
- [x] Integrate expo-camera for camera access
- [x] Create simple camera UI with capture button
- [x] Save captured image locally
- [x] Display captured image preview
- [x] Handle camera permissions
- [x] Test on iOS Simulator

**Dependencies**: Task 1.1

**Notes**: 
- Start with basic camera functionality
- No quality validation for MVP
- No background removal for MVP
- Focus on getting it working first

---

### Task 2.2: Implement Basic Image Storage
**Status**: ✅ Complete
**Priority**: High
**Estimated Time**: 3 hours

**Description**: Store captured images locally

**Acceptance Criteria**:
- [x] Save images to device storage
- [x] Create simple gallery view
- [x] Display captured images in grid
- [x] Allow image selection
- [x] Delete images

**Dependencies**: Task 2.1

---

## Phase 3: Model Selection UI (Week 2) ✅ COMPLETE

### Task 3.1: Create Model Selection Screen
**Status**: ✅ Complete
**Priority**: High
**Estimated Time**: 6 hours

**Description**: UI for selecting AI model characteristics

**Acceptance Criteria**:
- [x] Create model selection screen
- [x] Add skin tone selector (fair, wheatish, dusky, dark)
- [x] Add body type selector (slim, average, curvy, plus-size)
- [x] Add facial features selector (North, South, East, Northeast Indian)
- [x] Show selected options
- [x] Save selection

**Dependencies**: Task 2.2

---

### Task 3.2: Seed Model Database
**Status**: ✅ Complete
**Priority**: High
**Estimated Time**: 4 hours

**Description**: Add sample models to database

**Acceptance Criteria**:
- [x] Create 10-15 sample model records
- [x] Add model images (can use placeholders initially)
- [x] Cover different combinations of characteristics
- [x] Test model retrieval from database

**Dependencies**: Task 1.3

---

## Phase 4: AI Generation Integration (Week 2-3)

### Task 4.1: Set Up OOTDiffusion API
**Status**: Not Started
**Priority**: High
**Estimated Time**: 8 hours

**Description**: Integrate OOTDiffusion for clothing try-on

**Acceptance Criteria**:
- [ ] Research OOTDiffusion API options (Replicate/Hugging Face)
- [ ] Set up API credentials
- [ ] Create generation service in backend
- [ ] Test with sample images
- [ ] Handle API responses
- [ ] Store generated images

**Dependencies**: Task 1.5

---

### Task 4.2: Build Generation API Endpoint
**Status**: Not Started
**Priority**: High
**Estimated Time**: 4 hours

**Description**: Create backend endpoint for generation

**Acceptance Criteria**:
- [ ] POST /api/v1/generate - Create generation request
- [ ] Accept product image and model selection
- [ ] Call OOTDiffusion API
- [ ] Return generated image URL
- [ ] Handle errors

**Dependencies**: Task 4.1

---

### Task 4.3: Build Generation UI
**Status**: Not Started
**Priority**: High
**Estimated Time**: 6 hours

**Description**: Mobile UI for generation workflow

**Acceptance Criteria**:
- [ ] Create generation screen
- [ ] Show product image + selected model
- [ ] Add "Generate" button
- [ ] Show loading indicator
- [ ] Display generated result
- [ ] Save generated image
- [ ] Share generated image

**Dependencies**: Task 4.2, Task 3.1

---

## Phase 5: Polish & Testing (Week 3)

### Task 5.1: Add Error Handling
**Status**: Not Started
**Priority**: Medium
**Estimated Time**: 3 hours

**Acceptance Criteria**:
- [ ] Handle camera errors
- [ ] Handle API errors
- [ ] Show user-friendly error messages
- [ ] Add retry functionality

---

### Task 5.2: Basic Testing
**Status**: Not Started
**Priority**: Medium
**Estimated Time**: 4 hours

**Acceptance Criteria**:
- [ ] Test camera capture flow
- [ ] Test model selection
- [ ] Test generation with real API
- [ ] Test on iOS device
- [ ] Fix critical bugs

---

## DEFERRED: Authentication & Advanced Features

These tasks are moved to later phases:

### Deferred to Phase 6:
- Authentication (Firebase/JWT)
- User registration and login
- Email verification
- Password reset

### Deferred to Phase 7:
- Subscription management
- Payment integration (Razorpay)
- Quota tracking

### Deferred to Phase 8:
- Batch processing
- WhatsApp sharing
- Advanced gallery features
- Offline mode

### Deferred to Phase 9:
- Multi-language support
- Onboarding flow
- Advanced error handling

---

## Current Focus - Next 3 Tasks

1. **Task 4.1**: Set Up OOTDiffusion API (NEXT)
2. **Task 4.2**: Build Generation API Endpoint
3. **Task 4.3**: Build Generation UI

---

## Quick Start Commands

```bash
# Backend
cd backend
npm run dev

# Mobile
cd mobile
rm -rf node_modules
npm install --legacy-peer-deps
npx expo start
# Press 'i' for iOS
```

---

## Success Criteria for MVP

✅ User can capture product photo  
✅ User can select model characteristics  
⬜ User can generate AI model image  
⬜ User can view generated result  
⬜ User can save/share generated image  

**Phase 3 Complete! Model selection UI working perfectly.**

**What We Built:**
- ✅ Backend API with Express + TypeScript + PostgreSQL + Redis
- ✅ Mobile app with Expo SDK 54 + React Native 0.81.5
- ✅ Docker setup for databases (PostgreSQL + Redis)
- ✅ Database migrations and seed data (10 AI models + test user)
- ✅ Working on iOS Simulator and physical devices

**Key Technical Decisions:**
- **Expo SDK 54.0.33** with React Native 0.81.5 (stable, works with Expo Go SDK 54)
- **Simple App.js structure** without expo-router (will add routing in Phase 2)
- **No babel.config.js** - Expo handles Babel configuration automatically
- **Use `--legacy-peer-deps`** when installing mobile dependencies
- **iOS Simulator recommended** for development (faster, no compatibility issues)

**Installation Commands:**
```bash
# Root
npm install

# Backend
cd backend
npm run migrate
npm run seed

# Mobile (important!)
cd mobile
npm install --legacy-peer-deps
npx expo start
# Press 'i' for iOS Simulator
```

---

## Phase 1: Project Setup & Infrastructure (Week 1)

### Task 1.1: Initialize Project Structure
**Status**: ✅ Complete
**Priority**: High
**Estimated Time**: 4 hours

**Description**: Set up the monorepo structure with mobile app and backend API

**Acceptance Criteria**:
- [x] Create root directory structure with `/mobile` and `/backend` folders
- [x] Initialize React Native project with Expo SDK 54
- [x] Initialize Node.js backend with TypeScript and Express
- [x] Set up package.json with scripts for both projects
- [x] Configure ESLint and Prettier for code formatting
- [x] Create .gitignore files for both projects

**Dependencies**: None

**Notes**: 
- Using Expo SDK 54.0.33 with React Native 0.81.5
- No babel.config.js needed (Expo handles it automatically)
- Simple App.js structure without expo-router for MVP

---

### Task 1.2: Set Up Development Environment
**Status**: ✅ Complete
**Priority**: High
**Estimated Time**: 3 hours

**Description**: Configure development tools and environment variables

**Acceptance Criteria**:
- [x] Create .env.example files for mobile and backend
- [x] Set up environment variable management (dotenv)
- [x] Configure TypeScript for backend (mobile uses JavaScript for simplicity)
- [x] Set up hot reload for development
- [x] Create README.md with setup instructions
- [x] Document required API keys and services

**Dependencies**: Task 1.1

**Notes**:
- Mobile app uses simple JavaScript (App.js) without TypeScript for MVP
- Use `npm install --legacy-peer-deps` for mobile dependencies
- iOS Simulator recommended for development (no Expo Go compatibility issues)

---

### Task 1.3: Set Up PostgreSQL Database
**Status**: ✅ Complete
**Priority**: High
**Estimated Time**: 4 hours

**Description**: Create database schema and migrations

**Acceptance Criteria**:
- [x] Install PostgreSQL locally or set up Docker container
- [x] Set up database migration tool (node-pg-migrate or Prisma)
- [x] Create users table with schema from design doc
- [x] Create products table
- [x] Create models table
- [x] Create generations table
- [x] Create subscriptions table
- [x] Create payments table
- [x] Create usage_analytics table
- [x] Add indexes as specified in design doc
- [x] Create seed data for testing

**Dependencies**: Task 1.1

---

### Task 1.4: Set Up Redis Cache
**Status**: ✅ Complete
**Priority**: Medium
**Estimated Time**: 2 hours

**Description**: Configure Redis for caching and job queue

**Acceptance Criteria**:
- [x] Install Redis locally or set up Docker container
- [x] Configure Redis connection in backend
- [x] Set up Bull queue for job processing
- [x] Create queue for generation requests
- [x] Test Redis connection and basic operations

**Dependencies**: Task 1.1

---

### Task 1.5: Set Up AWS S3 Storage
**Status**: Not Started
**Priority**: High
**Estimated Time**: 3 hours

**Description**: Configure S3 bucket for image storage

**Acceptance Criteria**:
- [ ] Create AWS account and S3 bucket
- [ ] Configure bucket policies for public read access
- [ ] Set up IAM user with S3 access permissions
- [ ] Configure CORS for mobile app access
- [ ] Implement S3 upload/download utilities in backend
- [ ] Set up lifecycle policies for cost optimization
- [ ] Test image upload and retrieval

**Dependencies**: Task 1.1

---

## Phase 2: Authentication & User Management (Week 1-2)

### Task 2.1: Implement Firebase Authentication
**Status**: Not Started
**Priority**: High
**Estimated Time**: 6 hours

**Description**: Set up Firebase Auth for user authentication

**Acceptance Criteria**:
- [ ] Create Firebase project
- [ ] Configure Firebase in mobile app
- [ ] Implement email/password registration
- [ ] Implement email/password login
- [ ] Implement email verification flow
- [ ] Implement password reset flow
- [ ] Add Firebase Auth to backend for token verification
- [ ] Create JWT token generation for API access

**Dependencies**: Task 1.1, Task 1.3

---

### Task 2.2: Build Authentication API Endpoints
**Status**: Not Started
**Priority**: High
**Estimated Time**: 5 hours

**Description**: Create backend API endpoints for authentication

**Acceptance Criteria**:
- [ ] POST /api/v1/auth/register - User registration
- [ ] POST /api/v1/auth/login - User login
- [ ] POST /api/v1/auth/refresh - Refresh JWT token
- [ ] POST /api/v1/auth/logout - User logout
- [ ] POST /api/v1/auth/verify-email - Email verification
- [ ] POST /api/v1/auth/reset-password - Password reset
- [ ] Implement JWT middleware for protected routes
- [ ] Add request validation using Zod
- [ ] Write unit tests for auth endpoints

**Dependencies**: Task 2.1

---

### Task 2.3: Build Mobile Authentication Screens
**Status**: Not Started
**Priority**: High
**Estimated Time**: 8 hours

**Description**: Create mobile app authentication UI

**Acceptance Criteria**:
- [ ] Create login screen with email/password inputs
- [ ] Create signup screen with form validation
- [ ] Create email verification screen
- [ ] Create password reset screen
- [ ] Implement form validation and error handling
- [ ] Add loading states and error messages
- [ ] Implement secure token storage (SecureStore)
- [ ] Add navigation between auth screens
- [ ] Test authentication flow end-to-end

**Dependencies**: Task 2.2

---

### Task 2.4: Build Onboarding Flow
**Status**: Not Started
**Priority**: Medium
**Estimated Time**: 6 hours

**Description**: Create interactive tutorial for first-time users

**Acceptance Criteria**:
- [ ] Create onboarding screen with swipeable slides
- [ ] Add tutorial content for product capture
- [ ] Add tutorial content for model customization
- [ ] Add tutorial content for generation process
- [ ] Show sample generated images
- [ ] Implement skip and replay functionality
- [ ] Store onboarding completion status
- [ ] Add multi-language support for onboarding

**Dependencies**: Task 2.3

---

## Phase 3: Product Capture & Management (Week 2-3)

### Task 3.1: Build Camera Module
**Status**: Not Started
**Priority**: High
**Estimated Time**: 8 hours

**Description**: Implement product capture with quality validation

**Acceptance Criteria**:
- [ ] Integrate expo-camera for camera access
- [ ] Create camera UI with capture button
- [ ] Add product framing guides overlay
- [ ] Implement real-time quality validation (resolution, lighting)
- [ ] Show quality indicators to user
- [ ] Support multiple product angles capture
- [ ] Add flash and camera flip controls
- [ ] Handle camera permissions
- [ ] Test on iOS and Android devices

**Dependencies**: Task 2.3

---

### Task 3.2: Implement Image Processing
**Status**: Not Started
**Priority**: High
**Estimated Time**: 6 hours

**Description**: Process captured images before upload

**Acceptance Criteria**:
- [ ] Implement image compression using expo-image-manipulator
- [ ] Resize images to optimal dimensions (1024x1024 minimum)
- [ ] Generate thumbnail images
- [ ] Calculate image hash for duplicate detection
- [ ] Validate image quality score
- [ ] Store images locally in SQLite
- [ ] Implement image preview screen

**Dependencies**: Task 3.1

---

### Task 3.3: Build Product Upload API
**Status**: Not Started
**Priority**: High
**Estimated Time**: 5 hours

**Description**: Create backend endpoints for product management

**Acceptance Criteria**:
- [ ] POST /api/v1/products - Upload product image
- [ ] GET /api/v1/products - List user's products
- [ ] GET /api/v1/products/:id - Get product details
- [ ] PUT /api/v1/products/:id - Update product metadata
- [ ] DELETE /api/v1/products/:id - Delete product
- [ ] Implement S3 upload in product creation
- [ ] Add product type auto-detection (placeholder for MVP)
- [ ] Write unit tests for product endpoints

**Dependencies**: Task 1.5, Task 2.2

---

### Task 3.4: Implement Background Removal
**Status**: Not Started
**Priority**: Medium
**Estimated Time**: 6 hours

**Description**: Integrate background removal service

**Acceptance Criteria**:
- [ ] Set up self-hosted rembg (U2Net model) or Remove.bg API
- [ ] Create POST /api/v1/products/:id/remove-bg endpoint
- [ ] Implement background removal processing
- [ ] Store processed image with transparent background
- [ ] Add retry logic for failed removals
- [ ] Show processing status to user
- [ ] Test with various product types

**Dependencies**: Task 3.3

---

### Task 3.5: Build Product Gallery UI
**Status**: Not Started
**Priority**: Medium
**Estimated Time**: 6 hours

**Description**: Create mobile UI for viewing and managing products

**Acceptance Criteria**:
- [ ] Create product gallery screen with grid layout
- [ ] Display product thumbnails
- [ ] Implement pull-to-refresh
- [ ] Add product detail view
- [ ] Implement product deletion with confirmation
- [ ] Add filter by product type
- [ ] Add search functionality
- [ ] Show upload progress for new products

**Dependencies**: Task 3.3

---

## Phase 4: AI Model Library & Selection (Week 3-4)

### Task 4.1: Create Model Database & Seed Data
**Status**: Not Started
**Priority**: High
**Estimated Time**: 8 hours

**Description**: Populate model library with diverse Indian models

**Acceptance Criteria**:
- [ ] Create seed script for models table
- [ ] Generate or source 20+ model images covering:
  - Skin tones: fair, wheatish, dusky, dark
  - Facial features: North, South, East, Northeast Indian
  - Body types: slim, average, curvy, plus-size
  - Age ranges: 20-30, 30-40, 40-50
- [ ] Upload model images to S3
- [ ] Add model metadata and tags
- [ ] Create model thumbnails
- [ ] Test model retrieval queries

**Dependencies**: Task 1.3, Task 1.5

---

### Task 4.2: Build Model Library API
**Status**: Not Started
**Priority**: High
**Estimated Time**: 4 hours

**Description**: Create endpoints for model selection

**Acceptance Criteria**:
- [ ] GET /api/v1/models - List available models
- [ ] GET /api/v1/models/search - Search by characteristics
- [ ] GET /api/v1/models/:id - Get model details
- [ ] Implement filtering by skin tone, features, body type
- [ ] Add pagination for model lists
- [ ] Cache model library in Redis
- [ ] Write unit tests

**Dependencies**: Task 4.1

---

### Task 4.3: Build Model Selection UI
**Status**: Not Started
**Priority**: High
**Estimated Time**: 8 hours

**Description**: Create mobile interface for model customization

**Acceptance Criteria**:
- [ ] Create model selection screen
- [ ] Add skin tone selector with visual previews
- [ ] Add facial features selector
- [ ] Add body type selector
- [ ] Add age range selector
- [ ] Show filtered model previews
- [ ] Save user preferences as defaults
- [ ] Add "Random" option for variety
- [ ] Implement smooth animations and transitions

**Dependencies**: Task 4.2

---

### Task 4.4: Build Draping Style Selector
**Status**: Not Started
**Priority**: Medium
**Estimated Time**: 5 hours

**Description**: Create UI for saree draping style selection

**Acceptance Criteria**:
- [ ] Create draping style selection screen
- [ ] Add visual examples for each style (Nivi, Bengali, Gujarati, Maharashtrian)
- [ ] Show draping style only when product type is saree
- [ ] Allow multiple style selection for batch processing
- [ ] Add descriptions for each draping style
- [ ] Implement style preview images

**Dependencies**: Task 4.3

---

## Phase 5: AI Generation Engine (Week 4-6)

### Task 5.1: Integrate OOTDiffusion for Clothing
**Status**: Not Started
**Priority**: High
**Estimated Time**: 12 hours

**Description**: Set up OOTDiffusion API for clothing try-on

**Acceptance Criteria**:
- [ ] Research OOTDiffusion deployment options (Replicate, Hugging Face, self-hosted)
- [ ] Set up API endpoint or self-hosted instance
- [ ] Create generation service wrapper
- [ ] Implement request formatting for OOTDiffusion
- [ ] Handle response parsing and image retrieval
- [ ] Add timeout handling (120 seconds)
- [ ] Implement retry logic with exponential backoff
- [ ] Test with sample saree and dress images
- [ ] Measure generation time and cost

**Dependencies**: Task 1.4, Task 3.3

---

### Task 5.2: Integrate Flux.1 for Jewelry
**Status**: Not Started
**Priority**: High
**Estimated Time**: 10 hours

**Description**: Set up Flux.1 API for jewelry generation

**Acceptance Criteria**:
- [ ] Set up fal.ai or Replicate account for Flux.1
- [ ] Create generation service for jewelry
- [ ] Implement prompt engineering for jewelry placement
- [ ] Handle multiple jewelry items (necklace, earrings, bangles)
- [ ] Test jewelry compositing quality
- [ ] Optimize for cost (use Flux.1 schnell)
- [ ] Add error handling and retries
- [ ] Test with various jewelry types

**Dependencies**: Task 1.4, Task 3.3

---

### Task 5.3: Build Generation Queue System
**Status**: Not Started
**Priority**: High
**Estimated Time**: 8 hours

**Description**: Implement job queue for async generation processing

**Acceptance Criteria**:
- [ ] Set up Bull queue with Redis
- [ ] Create queue worker for generation jobs
- [ ] Implement job priority (normal vs high for paid tiers)
- [ ] Add job status tracking (queued, processing, completed, failed)
- [ ] Implement queue position calculation
- [ ] Add estimated completion time
- [ ] Handle job failures and retries
- [ ] Log processing metrics
- [ ] Test queue under load

**Dependencies**: Task 1.4, Task 5.1, Task 5.2

---

### Task 5.4: Build Generation API Endpoints
**Status**: Not Started
**Priority**: High
**Estimated Time**: 6 hours

**Description**: Create API for generation requests

**Acceptance Criteria**:
- [ ] POST /api/v1/generations - Create generation request
- [ ] GET /api/v1/generations - List user's generations
- [ ] GET /api/v1/generations/:id - Get generation status/result
- [ ] POST /api/v1/generations/batch - Batch generation
- [ ] DELETE /api/v1/generations/:id - Delete generation
- [ ] POST /api/v1/generations/:id/regenerate - Regenerate
- [ ] Validate generation requests with Zod
- [ ] Check user quota before processing
- [ ] Write unit tests

**Dependencies**: Task 5.3

---

### Task 5.5: Build Generation UI
**Status**: Not Started
**Priority**: High
**Estimated Time**: 10 hours

**Description**: Create mobile interface for generation workflow

**Acceptance Criteria**:
- [ ] Create generation request screen
- [ ] Show product preview with selected model
- [ ] Display generation progress with queue position
- [ ] Show estimated completion time
- [ ] Implement real-time status updates (polling or WebSocket)
- [ ] Display generated image when complete
- [ ] Add error handling with retry option
- [ ] Show generation history
- [ ] Add loading animations

**Dependencies**: Task 5.4

---

### Task 5.6: Implement Batch Processing
**Status**: Not Started
**Priority**: Medium
**Estimated Time**: 6 hours

**Description**: Enable batch generation for multiple products

**Acceptance Criteria**:
- [ ] Create batch selection UI
- [ ] Allow selecting multiple products (up to 20)
- [ ] Apply same settings to all items
- [ ] Show batch progress (X of Y completed)
- [ ] Display estimated total time
- [ ] Allow pausing and resuming batch
- [ ] Send notification when batch completes
- [ ] Handle partial failures gracefully

**Dependencies**: Task 5.5

---

## Phase 6: Subscription & Billing (Week 6-7)

### Task 6.1: Integrate Razorpay Payment Gateway
**Status**: Not Started
**Priority**: High
**Estimated Time**: 8 hours

**Description**: Set up Razorpay for Indian payments

**Acceptance Criteria**:
- [ ] Create Razorpay account and get API keys
- [ ] Integrate Razorpay SDK in backend
- [ ] Create subscription plans in Razorpay
- [ ] Implement payment order creation
- [ ] Handle payment verification
- [ ] Implement webhook for payment events
- [ ] Test with Razorpay test mode
- [ ] Support UPI, cards, and net banking

**Dependencies**: Task 1.3

---

### Task 6.2: Build Subscription API
**Status**: Not Started
**Priority**: High
**Estimated Time**: 6 hours

**Description**: Create subscription management endpoints

**Acceptance Criteria**:
- [ ] GET /api/v1/subscriptions/plans - List plans
- [ ] POST /api/v1/subscriptions/subscribe - Create subscription
- [ ] GET /api/v1/subscriptions/current - Get current subscription
- [ ] POST /api/v1/subscriptions/cancel - Cancel subscription
- [ ] GET /api/v1/subscriptions/usage - Get usage stats
- [ ] Implement quota tracking and enforcement
- [ ] Handle subscription renewal
- [ ] Write unit tests

**Dependencies**: Task 6.1

---

### Task 6.3: Build Subscription UI
**Status**: Not Started
**Priority**: High
**Estimated Time**: 8 hours

**Description**: Create subscription and billing screens

**Acceptance Criteria**:
- [ ] Create subscription plans screen with pricing
- [ ] Display plan features comparison
- [ ] Implement payment flow with Razorpay
- [ ] Show current subscription status
- [ ] Display remaining credits prominently
- [ ] Add usage history view
- [ ] Implement upgrade/downgrade flow
- [ ] Show payment history
- [ ] Add cancellation flow with confirmation

**Dependencies**: Task 6.2

---

### Task 6.4: Implement Quota Management
**Status**: Not Started
**Priority**: High
**Estimated Time**: 4 hours

**Description**: Enforce generation limits based on subscription

**Acceptance Criteria**:
- [ ] Check quota before allowing generation
- [ ] Decrement quota on successful generation
- [ ] Show warning at 80% quota usage
- [ ] Block generation when quota exhausted
- [ ] Reset quota on subscription renewal
- [ ] Handle unlimited quota for enterprise plans
- [ ] Add quota override for admin/testing

**Dependencies**: Task 6.2, Task 5.4

---

## Phase 7: Image Gallery & Sharing (Week 7-8)

### Task 7.1: Build Image Gallery
**Status**: Not Started
**Priority**: High
**Estimated Time**: 8 hours

**Description**: Create gallery for viewing generated images

**Acceptance Criteria**:
- [ ] Create gallery screen with grid layout
- [ ] Display generation thumbnails
- [ ] Implement image detail view with full resolution
- [ ] Add filter by product type and date
- [ ] Implement search by product name
- [ ] Add favorite/star functionality
- [ ] Show generation metadata (model, settings, date)
- [ ] Implement pull-to-refresh
- [ ] Add delete with confirmation

**Dependencies**: Task 5.5

---

### Task 7.2: Implement WhatsApp Sharing
**Status**: Not Started
**Priority**: High
**Estimated Time**: 5 hours

**Description**: Enable direct sharing to WhatsApp

**Acceptance Criteria**:
- [ ] Integrate React Native Share API
- [ ] Implement share to WhatsApp contacts
- [ ] Implement share to WhatsApp Business
- [ ] Optimize image size for mobile data
- [ ] Allow adding custom caption
- [ ] Support sharing multiple images
- [ ] Test on iOS and Android
- [ ] Handle WhatsApp not installed scenario

**Dependencies**: Task 7.1

---

### Task 7.3: Implement Social Media Sharing
**Status**: Not Started
**Priority**: Medium
**Estimated Time**: 4 hours

**Description**: Enable sharing to Instagram, Facebook, etc.

**Acceptance Criteria**:
- [ ] Implement share to Instagram Stories
- [ ] Implement share to Facebook
- [ ] Add "Copy to Clipboard" option
- [ ] Generate shareable links
- [ ] Add watermark option (optional)
- [ ] Track sharing analytics
- [ ] Test on both platforms

**Dependencies**: Task 7.2

---

## Phase 8: Offline Mode & Sync (Week 8)

### Task 8.1: Set Up Local SQLite Database
**Status**: Not Started
**Priority**: High
**Estimated Time**: 5 hours

**Description**: Create local database for offline storage

**Acceptance Criteria**:
- [ ] Integrate expo-sqlite
- [ ] Create offline_queue table
- [ ] Create image_cache table
- [ ] Create user_preferences table
- [ ] Implement database initialization
- [ ] Add migration support
- [ ] Test database operations

**Dependencies**: Task 1.1

---

### Task 8.2: Implement Offline Queue
**Status**: Not Started
**Priority**: High
**Estimated Time**: 8 hours

**Description**: Queue generation requests when offline

**Acceptance Criteria**:
- [ ] Detect network connectivity status
- [ ] Queue generation requests in SQLite when offline
- [ ] Store product images locally
- [ ] Show offline indicator in UI
- [ ] Display queued items to user
- [ ] Implement background sync when online
- [ ] Handle sync conflicts
- [ ] Show sync progress
- [ ] Test offline-to-online transition

**Dependencies**: Task 8.1, Task 5.5

---

### Task 8.3: Implement Image Caching
**Status**: Not Started
**Priority**: Medium
**Estimated Time**: 4 hours

**Description**: Cache generated images locally

**Acceptance Criteria**:
- [ ] Download and cache generated images
- [ ] Implement LRU eviction (max 100 images)
- [ ] Show cached images when offline
- [ ] Track cache size and storage usage
- [ ] Allow manual cache clearing
- [ ] Optimize cache performance

**Dependencies**: Task 8.1, Task 7.1

---

## Phase 9: Multi-Language Support (Week 9)

### Task 9.1: Set Up i18n Framework
**Status**: Not Started
**Priority**: Medium
**Estimated Time**: 4 hours

**Description**: Configure internationalization

**Acceptance Criteria**:
- [ ] Integrate react-i18next or expo-localization
- [ ] Create translation files for 7 languages (English, Hindi, Tamil, Telugu, Bengali, Gujarati, Marathi)
- [ ] Detect device language
- [ ] Implement language switching
- [ ] Store language preference
- [ ] Test language switching

**Dependencies**: Task 1.1

---

### Task 9.2: Translate UI Content
**Status**: Not Started
**Priority**: Medium
**Estimated Time**: 8 hours

**Description**: Translate all app content

**Acceptance Criteria**:
- [ ] Translate authentication screens
- [ ] Translate onboarding content
- [ ] Translate camera and capture screens
- [ ] Translate model selection screens
- [ ] Translate generation screens
- [ ] Translate gallery and sharing screens
- [ ] Translate subscription screens
- [ ] Translate error messages
- [ ] Test all languages for layout issues

**Dependencies**: Task 9.1

---

## Phase 10: Testing & Quality Assurance (Week 9-10)

### Task 10.1: Write Unit Tests
**Status**: Not Started
**Priority**: High
**Estimated Time**: 12 hours

**Description**: Achieve 80% code coverage

**Acceptance Criteria**:
- [ ] Write unit tests for auth service
- [ ] Write unit tests for product service
- [ ] Write unit tests for generation service
- [ ] Write unit tests for subscription service
- [ ] Write unit tests for utility functions
- [ ] Achieve 80% code coverage
- [ ] Set up test coverage reporting

**Dependencies**: All backend tasks

---

### Task 10.2: Write Integration Tests
**Status**: Not Started
**Priority**: High
**Estimated Time**: 10 hours

**Description**: Test API endpoints and workflows

**Acceptance Criteria**:
- [ ] Test authentication flow
- [ ] Test product upload and management
- [ ] Test generation request flow
- [ ] Test subscription and payment flow
- [ ] Test quota enforcement
- [ ] Test error scenarios
- [ ] Set up test database

**Dependencies**: Task 10.1

---

### Task 10.3: Write E2E Tests
**Status**: Not Started
**Priority**: Medium
**Estimated Time**: 12 hours

**Description**: Test complete user workflows

**Acceptance Criteria**:
- [ ] Set up Detox for React Native
- [ ] Test registration and login flow
- [ ] Test product capture and upload
- [ ] Test generation workflow
- [ ] Test subscription upgrade
- [ ] Test offline mode
- [ ] Test on iOS and Android

**Dependencies**: All mobile tasks

---

### Task 10.4: Performance Testing
**Status**: Not Started
**Priority**: Medium
**Estimated Time**: 6 hours

**Description**: Test system under load

**Acceptance Criteria**:
- [ ] Set up k6 or Artillery
- [ ] Test API with 100 concurrent users
- [ ] Test generation queue under load
- [ ] Measure API response times
- [ ] Measure generation completion times
- [ ] Identify bottlenecks
- [ ] Optimize slow queries

**Dependencies**: Task 10.2

---

### Task 10.5: Security Testing
**Status**: Not Started
**Priority**: High
**Estimated Time**: 6 hours

**Description**: Validate security measures

**Acceptance Criteria**:
- [ ] Test JWT token validation
- [ ] Test authorization (users can't access others' data)
- [ ] Test rate limiting
- [ ] Test file upload security
- [ ] Run npm audit and fix vulnerabilities
- [ ] Test SQL injection prevention
- [ ] Test XSS prevention

**Dependencies**: All backend tasks

---

## Phase 11: Deployment & DevOps (Week 10-11)

### Task 11.1: Set Up AWS Infrastructure
**Status**: Not Started
**Priority**: High
**Estimated Time**: 8 hours

**Description**: Configure production infrastructure

**Acceptance Criteria**:
- [ ] Set up AWS RDS PostgreSQL (t3.micro)
- [ ] Set up AWS ElastiCache Redis (t3.micro)
- [ ] Configure S3 bucket with CloudFront CDN
- [ ] Set up VPC and security groups
- [ ] Configure IAM roles and policies
- [ ] Set up CloudWatch logging
- [ ] Configure automated backups

**Dependencies**: Task 1.3, Task 1.4, Task 1.5

---

### Task 11.2: Set Up ECS Fargate
**Status**: Not Started
**Priority**: High
**Estimated Time**: 8 hours

**Description**: Deploy backend API to ECS

**Acceptance Criteria**:
- [ ] Create Dockerfile for backend
- [ ] Set up ECR for Docker images
- [ ] Create ECS cluster
- [ ] Create task definitions for API and workers
- [ ] Set up Application Load Balancer
- [ ] Configure auto-scaling
- [ ] Set up health checks
- [ ] Test deployment

**Dependencies**: Task 11.1

---

### Task 11.3: Set Up CI/CD Pipeline
**Status**: Not Started
**Priority**: High
**Estimated Time**: 6 hours

**Description**: Automate testing and deployment

**Acceptance Criteria**:
- [ ] Set up GitHub Actions workflow
- [ ] Run tests on every PR
- [ ] Build Docker images on merge to main
- [ ] Deploy to staging environment
- [ ] Manual approval for production deploy
- [ ] Set up deployment notifications

**Dependencies**: Task 11.2

---

### Task 11.4: Configure Monitoring & Alerts
**Status**: Not Started
**Priority**: High
**Estimated Time**: 5 hours

**Description**: Set up production monitoring

**Acceptance Criteria**:
- [ ] Set up CloudWatch dashboards
- [ ] Configure alerts for error rates
- [ ] Configure alerts for queue depth
- [ ] Configure alerts for API latency
- [ ] Set up Sentry for error tracking
- [ ] Configure log aggregation
- [ ] Test alert notifications

**Dependencies**: Task 11.2

---

### Task 11.5: Deploy Mobile App
**Status**: Not Started
**Priority**: High
**Estimated Time**: 6 hours

**Description**: Build and submit mobile apps

**Acceptance Criteria**:
- [ ] Configure app.json with production settings
- [ ] Build iOS app with EAS Build
- [ ] Build Android app with EAS Build
- [ ] Test production builds
- [ ] Submit to Apple App Store
- [ ] Submit to Google Play Store
- [ ] Set up app update mechanism (OTA updates)

**Dependencies**: Task 11.3

---

## Phase 12: Launch Preparation (Week 11-12)

### Task 12.1: Create Documentation
**Status**: Not Started
**Priority**: Medium
**Estimated Time**: 6 hours

**Description**: Write user and developer documentation

**Acceptance Criteria**:
- [ ] Write user guide for mobile app
- [ ] Create video tutorials
- [ ] Write API documentation
- [ ] Create developer setup guide
- [ ] Document deployment process
- [ ] Create troubleshooting guide

**Dependencies**: All tasks

---

### Task 12.2: Beta Testing
**Status**: Not Started
**Priority**: High
**Estimated Time**: 20 hours (over 1 week)

**Description**: Conduct beta testing with real users

**Acceptance Criteria**:
- [ ] Recruit 20-30 beta testers (boutique owners)
- [ ] Distribute TestFlight (iOS) and Play Store beta (Android)
- [ ] Collect feedback via surveys
- [ ] Monitor error rates and crashes
- [ ] Fix critical bugs
- [ ] Iterate on UX based on feedback

**Dependencies**: Task 11.5

---

### Task 12.3: Marketing Materials
**Status**: Not Started
**Priority**: Medium
**Estimated Time**: 8 hours

**Description**: Create marketing content

**Acceptance Criteria**:
- [ ] Create app store screenshots
- [ ] Write app store descriptions
- [ ] Create demo video
- [ ] Design promotional graphics
- [ ] Create landing page
- [ ] Prepare social media content

**Dependencies**: Task 12.2

---

### Task 12.4: Launch Checklist
**Status**: Not Started
**Priority**: High
**Estimated Time**: 4 hours

**Description**: Final pre-launch verification

**Acceptance Criteria**:
- [ ] Verify all production environment variables
- [ ] Test payment flow with real transactions
- [ ] Verify email notifications working
- [ ] Test app store builds
- [ ] Verify analytics tracking
- [ ] Check monitoring and alerts
- [ ] Prepare rollback plan
- [ ] Schedule launch date

**Dependencies**: Task 12.2

---

## Summary

**Total Estimated Time**: ~350 hours (approximately 12 weeks with 1 developer)

**Critical Path**:
1. Project Setup → Authentication → Product Capture → AI Generation → Subscription → Testing → Deployment

**MVP Features** (Must Have):
- User authentication
- Product capture and upload
- Model selection (basic)
- AI generation (clothing with OOTDiffusion)
- Subscription and quota management
- Image gallery
- WhatsApp sharing

**Post-MVP Features** (Nice to Have):
- Jewelry generation with Flux.1
- Advanced draping styles
- Batch processing
- Offline mode
- Multi-language support
- Social media sharing

**Cost Estimate**: $175-295/month for MVP infrastructure

**Next Steps**:
1. Review and approve task list
2. Set up development environment (Phase 1)
3. Begin implementation starting with authentication (Phase 2)
