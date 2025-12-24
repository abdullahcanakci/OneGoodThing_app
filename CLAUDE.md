# One Good Thing - React Native App

A simple journaling app for tracking one good thing each day, built with React Native, Expo, and WatermelonDB.

## 🗺️ Key Documentation References

- **App Architecture**: `/docs/APP_ARCHITECTURE.md` 📱
- **Database Setup & Patterns**: `/docs/DATABASE_ARCHITECTURE.md` 🗄️
- **State Management (Zustand)**: `/docs/STATE_MANAGEMENT.md` 📊
- **Development Workflow**: `/docs/DEVELOPMENT_WORKFLOW.md` ⚡
- **Component Patterns**: `/docs/COMPONENT_PATTERNS.md` 🧩
- **Routing & Navigation**: `/docs/NAVIGATION_ARCHITECTURE.md` 🧭

## 📚 CRITICAL DOCUMENTATION PATTERN

**ALWAYS ADD IMPORTANT DOCS HERE!** When you create or discover:
- Architecture diagrams → Add reference path here
- Database schemas → Add reference path here  
- Problem solutions → Add reference path here
- Setup guides → Add reference path here
- Component patterns → Add reference path here
- Bug fixes & solutions → Add reference path here

This prevents context loss! Update this file IMMEDIATELY when creating important docs.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npx expo start

# Run on specific platforms
npx expo run:ios
npx expo run:android
```

## 🏗️ Tech Stack

- **Framework**: React Native + Expo (~54.0)
- **Database**: WatermelonDB + SQLite
- **State Management**: Zustand
- **Routing**: Expo Router (file-based)
- **Styling**: NativeWind (Tailwind CSS)
- **Internationalization**: i18next
- **Fonts**: Poppins

## 🎯 Core Features

### ✅ Implemented Features
- **Daily "one good thing" journaling** - Complete with 160 char limit, validation
- **Local SQLite storage with WatermelonDB** - Full CRUD operations
- **Feature flags system** - For onboarding state management  
- **Onboarding flow** - Single screen with exact copy from README
- **Multi-language support** - i18next setup with English translations
- **Theme system** - Complete warm clay design implementation
- **Navigation flow** - Expo Router based with proper screen transitions
- **History screen** - Pull-down gesture access, infinite scroll
- **Streak visualization** - Organic dot cluster (no numbers/labels)
- **Character limit enforcement** - 160 chars max with visual feedback
- **Paywall integration** - Triggers after 15 entries, skippable

### ⚠️ Partially Implemented
- **Subscription IAP** - UI complete, needs actual IAP integration
- **Backend sync** - API designed, needs implementation
- **Notifications** - Service framework built, needs expo-notifications

### 🔄 In Development  
- **Backend implementation** - Go server with Echo + PostgreSQL
- **IAP receipt verification** - iOS App Store integration
- **Anonymous account system** - JWT token based auth

## 📱 App Structure

```
app/
├── (screens)           # File-based routing
├── components/         # Reusable UI components  
├── constants/          # Theme, colors, etc.
├── hooks/             # Custom React hooks
├── i18n/              # Internationalization
├── model/             # WatermelonDB models & migrations
├── services/          # Business logic
└── stores/            # Zustand state stores
```

## 🔧 Key Commands

```bash
npm run lint           # ESLint
npx expo start         # Development server
npx expo run:ios       # iOS simulator
npx expo run:android   # Android emulator
```

## 🚨 Important Notes

- Uses WatermelonDB for offline-first local storage
- Feature flags stored in database (see `flagStore.ts`)
- File-based routing with Expo Router
- NativeWind for Tailwind-style React Native styling
- All strings should be internationalized via i18next

## 📋 Implementation Status

### ✅ Core App (95% Complete)
All main screens and functionality implemented according to README specs:
- Onboarding → Landing → Write → Close flow
- History with pull-down gesture
- Streak visualization (dot cluster)
- Theme colors and typography (Poppins + warm clay)
- Character limits and validation
- Paywall trigger logic

### 🔧 Remaining Tasks

**High Priority:**
1. **Add expo-notifications dependency** - `expo install expo-notifications`
2. **Add expo-store-review** - For IAP functionality  
3. **Implement IAP integration** - iOS App Store Connect
4. **Complete backend implementation** - Database + authentication

**Medium Priority:**
1. **Add subscription state management** - Track active/lapsed subscriptions
2. **Implement sync service** - Background sync with conflict resolution
3. **Add notification scheduling** - Respectful timing per README spec
4. **Edge case handling** - Date rollover, app reinstall, etc.

**Testing & Polish:**
1. **End-to-end testing** - Full user flows
2. **Gesture polish** - Pull-down sensitivity tuning
3. **Animation timing** - Dot cluster and screen transitions
4. **Error handling** - Network failures, storage errors

---

📝 **Last Updated**: 2025-12-19
🎯 **Status**: Core functionality complete, IAP + backend implementation needed