import { Database } from '@nozbe/watermelondb'
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite'

import migrations from '@/model/migrations'
import schema from '@/model/schema'
import Thing from '@/model/thing'
// import Post from './model/Post' // ⬅️ You'll import your Models here

// Use SQLite adapter with expo-sqlite for iOS compatibility
const adapter = new SQLiteAdapter({
  schema,
  migrations,
  dbName: 'ogt.db',
  jsi: false, // Disable JSI to use expo-sqlite
  onSetUpError: error => {
    console.error('Database setup error:', error)
  }
})

// Then, make a Watermelon database from it!
const database = new Database({
  adapter,
  modelClasses: [
    Thing
  ],
})

export default database