import { Database } from '@nozbe/watermelondb'
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite'

import Flag from '@/model/flag'
import migrations from '@/model/migrations'
import schema from '@/model/schema'
import Thing from '@/model/thing'
import { setGenerator } from '@nozbe/watermelondb/utils/common/randomId'
import uuid from 'react-native-uuid'


setGenerator(() => uuid.v4())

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
    Thing,
    Flag
  ],
})

export async function resetDatabase() {
  await database.write(async () => {
    await database.unsafeResetDatabase()
  })
}

export default database