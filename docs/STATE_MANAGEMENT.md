# State Management - Zustand Architecture

## 📊 Overview

The app uses **Zustand 5.0** for lightweight, reactive state management with minimal boilerplate. State is kept close to the database layer and focuses on application-level concerns.

## 🏗️ Architecture Pattern

```
Database (WatermelonDB) → Service Layer → Zustand Store → React Components
                                              ↑
                                         Custom Hooks
```

## 🎯 Current Stores

### Flag Store (`stores/flagStore.ts`)

Manages feature flags and app configuration stored in the database.

#### Store Structure
```typescript
interface FlagDefinitions {
  'onboardingCompleted': boolean
  // Add new flags here with their types
}

interface FlagStore {
  flags: Partial<FlagDefinitions>;
  loading: boolean;
}
```

#### Store Implementation
```typescript
export const useFlagStore = create<FlagStore>((set) => {
  // Initialize store by loading from database
  database
    .get<Flag>('flags')
    .query()
    .fetch()
    .then((flags) => {
      const parsedFlags: Partial<FlagDefinitions> = {};
      
      flags.forEach(flag => {
        parsedFlags[flag.name as FlagName] = parsers[flag.name as FlagName](flag.value)
      })

      set({ flags: parsedFlags, loading: false })
    })
    .catch(() => set({ loading: false }))

  return {
    flags: {},
    loading: true,
  }
})
```

#### Type-Safe Flag Access
```typescript
export function useFlag<K extends FlagName>(name: K): FlagDefinitions[K] {
  return useFlagStore(state => state.flags[name])
}
```

#### Flag Updates
```typescript
export async function setFlag<K extends FlagName>(name: K, value: FlagDefinitions[K]) {
  // 1. Update Zustand store immediately (optimistic update)
  useFlagStore.setState(state => ({
    flags: {
      ...state.flags,
      [name]: value
    }
  }));
  
  // 2. Persist to database
  await database.write(async () => {
    const existingFlag = await findExistingFlag(name);
    
    if (existingFlag) {
      await existingFlag.update(flag => {
        flag.value = String(value);
      });
    } else {
      await database.get<Flag>('flags').create(flag => {
        flag.name = name;
        flag.value = String(value);
      });
    }
  });
}
```

## 🔧 Type System

### Flag Type Definitions
```typescript
interface FlagDefinitions {
  'onboardingCompleted': boolean
  // Future flags:
  // 'maxItems': number
  // 'apiUrl': string  
  // 'theme': 'light' | 'dark'
}

type FlagName = keyof FlagDefinitions
```

### Type-Safe Parsers
```typescript
const parsers: { [K in FlagName]: (v: string) => FlagDefinitions[K] } = {
  'onboardingCompleted': (v) => v === 'true',
  // 'maxItems': (v) => parseInt(v, 10),
  // 'apiUrl': (v) => v,
  // 'theme': (v) => v as 'light' | 'dark',
};
```

**Benefits:**
- Compile-time type checking for flag names and values
- Automatic inference of return types
- Safe string serialization/deserialization

## 🪝 Custom Hooks Pattern

### Example: useHasThingToday (`hooks/useHasThingToday.ts`)

```typescript
function useHasThingToday() {
  const [state, setState] = useState<{
    loading: boolean
    data: boolean | null
  }>({ loading: true, data: null })

  useEffect(() => {
    thing_service.hasThingCreatedToday().then(data => {
      setState({ loading: false, data })
    }).catch(() => {
      setState({ loading: false, data: null })
    })
  }, [])

  return state
}
```

**Pattern Benefits:**
- Encapsulates async logic
- Provides loading states
- Error handling
- Reusable across components

## 🔄 Data Flow Patterns

### 1. Database → Store → Component

```typescript
// Store loads from database on init
useFlagStore = create<FlagStore>((set) => {
  loadFromDatabase().then(flags => set({ flags, loading: false }))
  return { flags: {}, loading: true }
})

// Component consumes reactive state
const onboardingCompleted = useFlag('onboardingCompleted')
```

### 2. Optimistic Updates

```typescript
// 1. Update UI immediately
useFlagStore.setState(state => ({
  flags: { ...state.flags, [name]: value }
}));

// 2. Persist to database (async)
await persistToDatabase(name, value)
```

### 3. Service Layer Integration

```typescript
// Service calls don't directly update stores
const thing = await thing_service.createThing(content)

// Components refresh via custom hooks
const { data: hasThingToday } = useHasThingToday()
```

## 🎛️ Store Organization

### Current Store Structure
```
stores/
└── flagStore.ts        # Feature flags and app config
```

### Future Store Additions
```
stores/
├── flagStore.ts        # Feature flags
├── thingStore.ts       # Thing-specific state (if needed)
├── uiStore.ts          # UI state (modals, navigation)
└── userStore.ts        # User preferences
```

## 🔧 Best Practices

### 1. Keep Stores Focused
```typescript
// ✅ Good - Single responsibility
interface FlagStore {
  flags: Partial<FlagDefinitions>;
  loading: boolean;
}

// ❌ Avoid - Multiple concerns
interface AppStore {
  flags: any;
  things: any;
  user: any;
  ui: any;
}
```

### 2. Type Safety First
```typescript
// ✅ Good - Strongly typed
const onboardingCompleted: boolean = useFlag('onboardingCompleted')

// ❌ Avoid - Any types
const flag: any = useFlagStore(state => state.flags.something)
```

### 3. Async Handling
```typescript
// ✅ Good - Proper error handling
try {
  await setFlag('onboardingCompleted', true)
} catch (error) {
  console.error('Failed to save flag:', error)
  // Revert optimistic update if needed
}
```

### 4. Loading States
```typescript
// ✅ Good - Explicit loading states
const { loading, flags } = useFlagStore()
if (loading) return <LoadingSpinner />

// ❌ Avoid - No loading indication
const flags = useFlagStore(state => state.flags)
```

## 🚀 Performance Optimizations

### Selective Subscriptions
```typescript
// ✅ Good - Only subscribes to specific flag
const onboardingCompleted = useFlag('onboardingCompleted')

// ❌ Avoid - Subscribes to entire store
const store = useFlagStore()
const onboardingCompleted = store.flags.onboardingCompleted
```

### Shallow Equality
```typescript
// Zustand uses Object.is by default
// Use shallow comparison for objects
import { shallow } from 'zustand/shallow'

const flags = useFlagStore(state => state.flags, shallow)
```

### Computed Values
```typescript
// Create computed selectors
const hasCompletedOnboarding = useFlagStore(state => 
  state.flags.onboardingCompleted === true && !state.loading
)
```

## 🔄 Migration from Local State

### Before: useState
```typescript
// Component-level state
const [onboardingCompleted, setOnboardingCompleted] = useState(false)

useEffect(() => {
  loadFlagFromDatabase('onboardingCompleted').then(setOnboardingCompleted)
}, [])
```

### After: Zustand
```typescript
// Global state with persistence
const onboardingCompleted = useFlag('onboardingCompleted')

// Updates automatically persist
await setFlag('onboardingCompleted', true)
```

## 🧪 Testing Patterns

### Store Testing
```typescript
// Reset store for tests
beforeEach(() => {
  useFlagStore.setState({ flags: {}, loading: false })
})

// Test flag updates
test('setFlag updates store and database', async () => {
  await setFlag('onboardingCompleted', true)
  
  expect(useFlagStore.getState().flags.onboardingCompleted).toBe(true)
})
```

### Hook Testing
```typescript
test('useHasThingToday returns loading state', () => {
  const { result } = renderHook(() => useHasThingToday())
  
  expect(result.current.loading).toBe(true)
  expect(result.current.data).toBe(null)
})
```

## 🔗 Related Documentation

- Database integration: `/docs/DATABASE_ARCHITECTURE.md`
- Component patterns: `/docs/COMPONENT_PATTERNS.md`
- App architecture: `/docs/APP_ARCHITECTURE.md`