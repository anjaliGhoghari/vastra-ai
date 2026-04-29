# Vastra AI - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Database (Docker - Easiest)

```bash
# Start PostgreSQL and Redis
docker-compose up -d

# Run migrations
cd backend
npm run migrate

# Seed database with test data
npm run seed
cd ..
```

**Test User Created:**
- Email: `test@vastraai.com`
- Password: `test123`
- Plan: Free (5 credits/month)

### 3. Start Backend

**Terminal 1 - Backend:**
```bash
npm run backend
```

Visit http://localhost:3000/health to verify it's running.

### 4. Start Mobile App

**Terminal 2 - Mobile:**
```bash
cd mobile
npm install --legacy-peer-deps  # First time only
npx expo start
```

### 5. Open the App

**Option A: iOS Simulator (Recommended for Development)**
- Press `i` when Expo starts
- Simulator opens automatically
- ✅ No compatibility issues!

**Option B: Your Phone (Expo Go)**
1. Install **Expo Go** app from App Store/Play Store
2. Make sure your phone and computer are on the **same WiFi**
3. Scan the QR code from the terminal
4. App should load! 🎉

---

## 🐛 Troubleshooting

### Mobile app won't install dependencies

```bash
cd mobile
rm -rf node_modules package-lock.json .expo
npm install --legacy-peer-deps
npx expo start -c
```

### Backend won't start

```bash
# Check if databases are running
docker ps

# Restart databases
docker-compose restart

# Check backend logs
cd backend && npm run dev
```

### Mobile app won't connect to backend

1. Make sure backend is running: `curl http://localhost:3000/health`
2. Update `mobile/.env` with your IP if using physical phone
3. Restart mobile app: `npx expo start -c`

### Database errors

```bash
# Reset database (WARNING: deletes all data)
docker-compose down -v
docker-compose up -d
cd backend
npm run migrate
npm run seed
```

---

## 📚 Project Structure

```
vastra-ai/
├── backend/           # Node.js API (Express + TypeScript)
├── mobile/            # React Native app (Expo SDK 54)
├── docker-compose.yml # PostgreSQL + Redis
└── README.md          # Full documentation
```

---

## 🛠️ Useful Commands

```bash
# Start everything
docker-compose up -d        # Databases
npm run backend             # API server (from root)
cd mobile && npx expo start # Mobile app

# Database
cd backend
npm run migrate             # Run migrations
npm run seed                # Seed test data

# Testing
curl http://localhost:3000/health  # Test backend

# Cleanup
docker-compose down         # Stop databases
docker-compose down -v      # Stop and delete data
```

---

## 📖 Documentation

- **README.md** - Full project documentation
- **vastra-ai-model-generator/requirements.md** - Feature requirements
- **vastra-ai-model-generator/design.md** - Architecture design
- **vastra-ai-model-generator/tasks.md** - Implementation roadmap

---

## ✅ What's Built (Phase 1 Complete!)

- ✅ Backend API with Express + TypeScript
- ✅ Mobile app with React Native + Expo SDK 54
- ✅ PostgreSQL database (7 tables)
- ✅ Redis cache
- ✅ 10 AI models seeded
- ✅ Test user account
- ✅ Docker setup
- ✅ Working on iOS Simulator & Physical Devices

---

## 🎯 Next Steps

**Phase 2: Authentication & User Management**
- Firebase Authentication
- User registration/login
- JWT tokens
- Mobile auth screens

See `vastra-ai-model-generator/tasks.md` for full roadmap.

---

## 💡 Tips

- **Use iOS Simulator for development** (faster, no compatibility issues)
- Use Docker for databases (easier setup)
- Keep backend and mobile running in separate terminals
- Use `--legacy-peer-deps` when installing mobile dependencies
- Your phone and computer must be on same WiFi (for Expo Go)

---

**Need help?** Check README.md or the task list in `vastra-ai-model-generator/tasks.md`
