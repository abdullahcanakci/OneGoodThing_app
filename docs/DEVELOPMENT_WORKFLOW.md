# Development Workflow - One Good Thing

## ⚡ Quick Start

```bash
# Install dependencies
npm install

# Start development server (choose platform)
npx expo start
# Then press 'i' for iOS simulator or 'a' for Android

# Run on specific platforms directly
npx expo run:ios
npx expo run:android

# Web development
npx expo start --web
```

## 🛠️ Available Scripts

### Development
```bash
npm start              # Start Expo development server
npm run android        # Run on Android emulator/device
npm run ios           # Run on iOS simulator/device  
npm run web           # Run in web browser
```

### Code Quality
```bash
npm run lint          # Run ESLint
```

### Project Management
```bash
npm run reset-project # Move starter code and create blank app/
```

## 📱 Platform-Specific Development

### iOS Development
```bash
# Open iOS project in Xcode
open ios/OneGoodThing.xcworkspace

# Run on simulator
npx expo run:ios

# Run on specific simulator
npx expo run:ios --device="iPhone 15 Pro"

# Build for device
npx expo run:ios --device
```

**iOS Requirements:**
- Xcode (latest version recommended)
- iOS Simulator
- Apple Developer account (for device testing)

### Android Development
```bash
# Run on emulator
npx expo run:android

# Run on specific device
npx expo run:android --device="Pixel_7_API_34"

# List available devices
adb devices
```

**Android Requirements:**
- Android Studio
- Android SDK
- Android Emulator or physical device

## 🔧 Development Environment Setup

### Prerequisites
```bash
# Node.js 18+ required
node --version

# Install Expo CLI globally
npm install -g @expo/cli

# Install EAS CLI for builds
npm install -g eas-cli
```

### IDE Configuration
- **VS Code**: Recommended with React Native extensions
- **Flipper**: For debugging (React Native debugger)
- **Reactotron**: Alternative debugging tool

### Environment Variables
Create `.env.local` for local development:
```bash
EXPO_PUBLIC_API_URL=http://localhost:3000
EXPO_PUBLIC_DEBUG_MODE=true
```

## 📝 Code Style & Linting

### ESLint Configuration
- Uses `expo` ESLint config
- Configured in `eslint.config.js`
- Runs on save in VS Code (recommended)

### Code Style Guidelines
- **Formatting**: Use Prettier (auto-format on save)
- **Naming**: camelCase for variables, PascalCase for components
- **File naming**: kebab-case for utility files, PascalCase for components
- **Imports**: Absolute paths using `@/` alias

### Pre-commit Checks
```bash
# Run before committing
npm run lint
# Fix auto-fixable issues
npm run lint -- --fix
```

## 📦 Dependency Management

### Adding Dependencies
```bash
# For Expo-compatible packages
npx expo install package-name

# For npm packages (ensure RN compatibility)
npm install package-name

# For development dependencies
npm install --save-dev package-name
```

### Dependency Auditing
```bash
npm audit              # Check for vulnerabilities
npm audit fix          # Auto-fix issues
npm outdated          # Check for updates
```

## 🗄️ Database Development

### Database Inspection
```bash
# View database file (iOS)
npx expo run:ios --device
# Database located at: ~/Library/Developer/CoreSimulator/Devices/.../Documents/ogt.db

# View database file (Android)
adb shell
cd /data/data/your.app.package/databases/
ls
```

### Schema Changes
1. Update `model/schema.ts`
2. Create migration in `model/migrations.ts`
3. Increment version number
4. Test migration on clean install

### Database Reset
```bash
# Clear app data (iOS Simulator)
Device > Erase All Content and Settings

# Clear app data (Android)
adb shell pm clear com.yourapp.package
```

## 🧪 Testing Strategy

### Current Testing Setup
- No formal test runner configured yet
- Manual testing on iOS/Android simulators
- Database testing via console logs

### Recommended Testing Addition
```bash
# Install testing dependencies (when ready)
npm install --save-dev jest @testing-library/react-native
```

### Testing Checklist
- [ ] Database migrations work on fresh install
- [ ] Feature flags persist correctly  
- [ ] Onboarding flow completes
- [ ] Daily entry creation works
- [ ] App works offline

## 🐛 Debugging

### React Native Debugging
```bash
# Open debugger
npx expo start
# Then press 'j' to open debugger in browser
```

### Database Debugging
```typescript
// Add to any component for debugging
useEffect(() => {
  database.get<Thing>('things').query().fetch().then(console.log)
  database.get<Flag>('flags').query().fetch().then(console.log)
}, [])
```

### Common Debug Commands
```bash
# Clear Metro cache
npx expo start --clear

# Reset Expo cache
npx expo r -c

# View device logs (iOS)
xcrun simctl spawn booted log stream --predicate 'eventMessage contains "OneGoodThing"'

# View device logs (Android)
adb logcat | grep "OneGoodThing"
```

## 📱 Build & Deployment

### Development Builds
```bash
# Create development build (requires EAS)
eas build --profile development --platform ios
eas build --profile development --platform android
```

### Production Builds
```bash
# iOS App Store
eas build --profile production --platform ios

# Android Play Store  
eas build --profile production --platform android
```

### Local Builds (Alternative)
```bash
# iOS (requires Xcode)
npx expo run:ios --configuration Release

# Android (requires Android Studio)
npx expo run:android --variant release
```

## 🔄 Version Management

### Versioning Strategy
- Follow semantic versioning (semver)
- Update `app.json` version numbers
- Tag releases in git

```json
// app.json
{
  "version": "1.0.0",
  "ios": {
    "buildNumber": "1.0.0"
  },
  "android": {
    "versionCode": 1
  }
}
```

## 📊 Performance Monitoring

### Metro Bundler Analysis
```bash
# Analyze bundle size
npx expo start --no-dev --minify
```

### React Native Performance
- Use Flipper for performance profiling
- Monitor memory usage in development
- Test on low-end devices

## 🚨 Common Issues & Solutions

### Metro Bundler Issues
```bash
# Clear cache and restart
npx expo start --clear
rm -rf node_modules && npm install
```

### Database Issues
```bash
# Reset database
# Delete app from simulator and reinstall
```

### Build Issues
```bash
# Clean builds
cd ios && xcodebuild clean
cd android && ./gradlew clean
```

### Platform-Specific Issues

#### iOS
- Simulator vs device differences
- Signing certificate issues
- Xcode version compatibility

#### Android  
- Gradle sync issues
- SDK version mismatches
- Emulator performance

## 🔗 Helpful Resources

### Documentation
- [Expo Docs](https://docs.expo.dev/)
- [React Native Docs](https://reactnative.dev/)
- [WatermelonDB Docs](https://nozbe.github.io/WatermelonDB/)

### Development Tools
- [Expo DevTools](https://docs.expo.dev/debugging/tools/)
- [Flipper](https://fbflipper.com/)
- [Reactotron](https://github.com/infinitered/reactotron)

### Related Documentation
- App architecture: `/docs/APP_ARCHITECTURE.md`
- Database setup: `/docs/DATABASE_ARCHITECTURE.md`
- State management: `/docs/STATE_MANAGEMENT.md`