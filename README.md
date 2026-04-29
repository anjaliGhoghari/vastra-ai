# Vastra AI - Fashion Model Generator

AI-powered virtual try-on for Indian fashion retailers.

## Quick Start

### Backend
```bash
cd backend
npm run dev
```

### Mobile
```bash
cd mobile
npm install --legacy-peer-deps
npx expo start
# Press 'i' for iOS Simulator
```

## Current Status

✅ **Phase 1**: Infrastructure setup complete  
🚧 **Phase 2**: Building camera module (next)

## Project Structure

```
vastra-ai/
├── backend/          # Node.js + Express API
├── mobile/           # React Native + Expo app
└── vastra-ai-model-generator/
    └── tasks.md      # Implementation tasks
```

## Next Task

**Task 2.1**: Build Camera Module - See `vastra-ai-model-generator/tasks.md`

## Tech Stack

- **Backend**: Node.js, Express, PostgreSQL, Redis
- **Mobile**: React Native, Expo
- **AI**: OOTDiffusion (clothing), Flux.1 (jewelry)

## Documentation

- **Tasks**: `vastra-ai-model-generator/tasks.md`
- **New Approach**: `README_NEW_APPROACH.md`
- **Quick Start**: `START_SIMPLE.md`
