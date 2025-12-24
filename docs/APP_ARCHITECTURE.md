# App Architecture - One Good Thing

## 📱 Overview

A React Native journaling app built with Expo for cross-platform deployment, focusing on daily reflection by capturing "one good thing" each day.

## 🏗️ Technology Stack

### Core Framework
- **React Native 0.81.5** - Cross-platform mobile development
- **Expo ~54.0** - Development toolchain and runtime
- **TypeScript** - Type safety and developer experience

### Navigation & Routing
- **Expo Router ~6.0** - File-based routing system
- **React Navigation** - Navigation primitives
- Located in `app/` directory using file-based routing conventions

### Styling & UI
- **NativeWind 5.0** - Tailwind CSS for React Native
- **TailwindCSS 4.1** - Utility-first CSS framework
- **Expo Symbols** - System icons
- **@expo/vector-icons** - Icon library
- **Poppins Font** - Typography

### Database & Storage
- **WatermelonDB 0.28** - Reactive database
- **expo-sqlite** - SQLite driver for iOS/Android
- **Local-first architecture** - Offline data persistence

### State Management
- **Zustand 5.0** - Lightweight state management
- **Feature flags** - Database-driven configuration

## 📁 Project Structure

```
app/
├── app/                    # 🧭 File-based routing (Expo Router)
│   ├── _layout.tsx         # Root layout component
│   ├── index.tsx          # Home/main screen  
│   ├── landing.tsx        # Landing page
│   ├── onboarding.tsx     # Onboarding flow
│   ├── write.tsx          # Writing/journaling screen
│   └── close.tsx          # Close/exit screen
├── components/            # 🧩 Reusable UI components
│   └── SafeAreaView.tsx   # Safe area wrapper
├── constants/             # 📋 App constants
│   └── theme.ts           # Theme configuration
├── hooks/                 # 🪝 Custom React hooks
│   ├── useHasThingToday.ts # Daily entry check
│   └── useKeyboard.ts     # Keyboard state management
├── i18n/                 # 🌐 Internationalization
│   ├── index.ts          # i18next configuration
│   └── locales/en.json   # English translations
├── model/                # 🗄️ Database layer (WatermelonDB)
│   ├── database.ts       # Database configuration
│   ├── migrations.ts     # Schema migrations
│   ├── schema.ts         # Database schema
│   ├── thing.ts          # Thing model
│   └── flag.ts           # Feature flag model
├── services/             # ⚙️ Business logic
│   └── thing_service.ts  # Thing CRUD operations
├── stores/               # 📊 State management (Zustand)
│   └── flagStore.ts      # Feature flags store
└── assets/               # 🎨 Static assets
    ├── images/           # App icons, logos
    └── style/global.css  # Global styles
```

## 🔄 Data Flow Architecture

### 1. Reactive Database Pattern
```
UI Components → Zustand Store → WatermelonDB → SQLite
     ↑                                ↓
     └──── Observable Subscriptions ──┘
```

### 2. Feature Flags Flow
```
App Launch → Database Query → Zustand Store → UI Conditionals
```

### 3. Daily Entry Flow
```
User Input → Service Layer → Database Transaction → UI Update
```

## 🧭 Routing Architecture

Uses Expo Router's file-based routing:
- `app/_layout.tsx` - Root layout with providers
- `app/index.tsx` - Main application screen
- `app/onboarding.tsx` - First-time user flow
- `app/write.tsx` - Journal entry creation
- `app/landing.tsx` - Landing/welcome screen
- `app/close.tsx` - Exit confirmation

## 🎨 Styling Architecture

### NativeWind Integration
- Tailwind classes compile to React Native styles
- Configured via `tailwind.config.js`
- PostCSS processing via `postcss.config.mjs`

### Theme System
- Centralized in `constants/theme.ts`
- Color palette and spacing definitions
- Typography scaling

## 🌐 Internationalization

### i18next Setup
- Configuration: `i18n/index.ts`
- Translations: `i18n/locales/`
- Hook-based usage: `useTranslation()`

## 📱 Platform Considerations

### iOS Specific
- Uses expo-sqlite instead of JSI for compatibility
- Splash screen configuration in `SplashScreen.storyboard`
- App icons and assets in `ios/OneGoodThing/Images.xcassets/`

### Android Specific
- Gradle build configuration
- Icon backgrounds and foregrounds
- Debug keystore included

## 🔧 Development Tools

### Linting & Formatting
- ESLint with Expo config
- TypeScript strict mode
- Babel preset for React Native

### Build System
- Metro bundler configuration
- Expo development build support
- Hot reload and fast refresh

## 🚨 Key Architectural Decisions

1. **Local-First Database** - WatermelonDB ensures offline functionality
2. **File-Based Routing** - Simplifies navigation and reduces boilerplate  
3. **Feature Flags in DB** - Allows dynamic app configuration
4. **Zustand over Redux** - Simpler state management for small-medium apps
5. **NativeWind over StyleSheet** - Familiar Tailwind patterns
6. **Expo Managed Workflow** - Faster development iteration

## 🔗 Related Documentation

- Database patterns: `/docs/DATABASE_ARCHITECTURE.md`
- State management: `/docs/STATE_MANAGEMENT.md`
- Component patterns: `/docs/COMPONENT_PATTERNS.md`