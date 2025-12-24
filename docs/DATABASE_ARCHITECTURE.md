# Database Architecture - WatermelonDB

## 🗄️ Overview

The app uses **WatermelonDB** with **SQLite** for offline-first, reactive local data persistence. This provides excellent performance and offline capability for mobile devices.

## 🏗️ Database Setup

### Configuration (`model/database.ts`)

```typescript
const adapter = new SQLiteAdapter({
  schema,
  migrations,
  dbName: 'ogt.db',
  jsi: false, // Uses expo-sqlite for iOS compatibility
  onSetUpError: error => console.error('Database setup error:', error)
})

const database = new Database({
  adapter,
  modelClasses: [Thing, Flag],
})
```

**Key Decisions:**
- `jsi: false` - Uses expo-sqlite instead of JSI for better iOS compatibility
- Local SQLite database named `ogt.db`
- Centralized error handling for database setup

## 📊 Schema Design

### Current Schema Version: 3

#### `things` Table
Stores daily journal entries ("one good thing").

```typescript
{
  name: 'things',
  columns: [
    { name: 'content', type: 'string' },     // The journal entry text
    { name: 'created_at', type: 'number' }   // Unix timestamp
  ]
}
```

#### `flags` Table  
Stores feature flags and app configuration.

```typescript
{
  name: 'flags', 
  columns: [
    { name: 'name', type: 'string' },        // Flag name (e.g., 'onboardingCompleted')
    { name: 'value', type: 'string' }        // Serialized value
  ]
}
```

## 🏛️ Model Classes

### Thing Model (`model/thing.ts`)

```typescript
export default class Thing extends Model {
    static table = 'things'

    @text('content') content!: string
    @date('created_at') createdAt!: number

    @writer async updateContent(content: string) {
        await this.update(thing => {
            thing.content = content
        })
    }
}
```

**Features:**
- Decorator-based field mapping
- Built-in writer method for content updates
- Automatic timestamp handling

### Flag Model (`model/flag.ts`)

```typescript
export default class Flag extends Model {
    static table = 'flags'

    @text('name') name!: string
    @text('value') value!: string
}
```

**Simple key-value store for:**
- Feature toggles
- User preferences  
- App state persistence

## 🔄 Migration Strategy

### Migration History (`model/migrations.ts`)

```typescript
migrations: [
  {
    toVersion: 2,
    steps: [
      createTable({
        name: 'things',
        columns: [
          {name: 'content', type: 'string'},
          {name: 'created_at', type: 'number'}
        ]
      }),
    ]
  },
  {
    toVersion: 3, 
    steps: [
      createTable({
        name: 'flags',
        columns: [
          {name: 'name', type: 'string'},
          {name: 'value', type: 'string'}
        ]
      }),
    ]
  }
]
```

**Migration Pattern:**
- Incremental version numbers
- Each migration is a separate step
- Safe schema evolution without data loss

## ⚙️ Service Layer

### ThingService (`services/thing_service.ts`)

Business logic wrapper around database operations:

#### Create Daily Entry
```typescript
async createThing(content: string): Promise<Thing> {
  return await database.write(async () => {
    return await database.get<Thing>('things').create(thing => {
      thing.content = content
      thing.createdAt = Date.now()
    })
  })
}
```

#### Check Today's Entry Status
```typescript
async hasThingCreatedToday(): Promise<boolean> {
  const today = new Date()
  const start = startOfDay(today).getTime()
  const end = endOfDay(today).getTime()

  const thingsToday = await database
    .get<Thing>('things')
    .query(Q.where('created_at', Q.between(start, end)))
    .fetch()

  return thingsToday.length > 0
}
```

#### Get Today's Entry
```typescript
async getTodaysThing(): Promise<Thing | null> {
  // Similar date range query...
  return thingsToday[0] || null
}
```

**Service Patterns:**
- Date-based queries using `date-fns`
- Single responsibility per method
- Proper async/await handling
- Database transaction wrapping

## 🎯 Query Patterns

### Date Range Queries
```typescript
Q.where('created_at', Q.between(startTimestamp, endTimestamp))
```

### Simple Filters
```typescript
Q.where('name', 'onboardingCompleted')
```

### Observable Subscriptions
```typescript
database.get<Thing>('things')
  .query()
  .observe()  // Returns Observable<Thing[]>
```

## 🔄 Reactive Data Flow

### Pattern: Database → Store → UI

1. **Database Change** → WatermelonDB emits update
2. **Store Update** → Zustand store observes and updates
3. **UI Refresh** → React components re-render

### Example: Flag Store Integration
```typescript
database.get<Flag>('flags')
  .query()
  .fetch()
  .then((flags) => {
    const parsedFlags = {};
    flags.forEach(flag => {
      parsedFlags[flag.name] = parsers[flag.name](flag.value)
    })
    set({ flags: parsedFlags, loading: false })
  })
```

## 💾 Data Persistence Patterns

### Create Pattern
```typescript
await database.write(async () => {
  return await database.get<Model>('table').create(record => {
    record.field = value
  })
})
```

### Update Pattern
```typescript
await record.update(record => {
  record.field = newValue
})
```

### Query Pattern
```typescript
const records = await database
  .get<Model>('table')
  .query(Q.where('field', value))
  .fetch()
```

## 🚨 Best Practices

### 1. Always Use Transactions
```typescript
// ✅ Good
await database.write(async () => {
  // Multiple operations here are atomic
})

// ❌ Avoid
await record.update(...) // Outside transaction
```

### 2. Service Layer Abstraction
- Keep database logic in services
- Don't access database directly from components
- Use TypeScript for type safety

### 3. Error Handling
```typescript
try {
  await database.write(async () => {
    // operations
  })
} catch (error) {
  console.error('Database error:', error)
  // Handle gracefully
}
```

### 4. Date Handling
- Store as Unix timestamps (`number` type)
- Use `date-fns` for date calculations
- Always consider timezone implications

## 🔧 Development Tools

### Database Inspector
```typescript
// Log all records for debugging
const allThings = await database.get<Thing>('things').query().fetch()
console.log('All things:', allThings)
```

### Schema Inspection
```typescript
console.log('Database schema:', database.schema)
```

## 🚀 Performance Considerations

### Indexing
- WatermelonDB handles basic indexing automatically
- Consider custom indexes for complex queries

### Memory Management
- WatermelonDB uses lazy loading
- Large datasets are handled efficiently
- Observers are automatically cleaned up

### Query Optimization
- Use specific queries instead of fetching all records
- Leverage date range queries for time-based data
- Consider pagination for large datasets

## 🔗 Related Documentation

- State management integration: `/docs/STATE_MANAGEMENT.md`
- Service layer patterns: `/docs/COMPONENT_PATTERNS.md`
- App architecture: `/docs/APP_ARCHITECTURE.md`