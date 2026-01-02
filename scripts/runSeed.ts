import { seedHistoricalData } from './seedHistoricalData'

// Simple runner to execute the seeding function
async function run() {
  try {
    await seedHistoricalData()
    process.exit(0)
  } catch (error) {
    console.error('Failed to seed data:', error)
    process.exit(1)
  }
}

run()