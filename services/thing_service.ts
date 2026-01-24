import database from '@/model/database'
import Thing from '@/model/thing'
import { Q } from '@nozbe/watermelondb'
import { differenceInDays, endOfDay, startOfDay, subDays } from 'date-fns'

class ThingService {
  async createThing(content: string): Promise<Thing> {
    return await database.write(async () => {
      const existingThing = await this.getTodaysThing()

      if (existingThing) {
        await existingThing.update(thing => {
          thing.content = content
          thing.updatedAt = Date.now()
        })
        return existingThing
      }

      return await database.get<Thing>('things').create(thing => {
        thing.content = content
        thing.createdAt = Date.now()
        thing.updatedAt = Date.now()
      })
    })
  }

  async hasThingCreatedToday(): Promise<boolean> {
    const today = new Date()
    const start = startOfDay(today).getTime()
    const end = endOfDay(today).getTime()

    const thingsToday = await database
      .get<Thing>('things')
      .query(
        Q.where('created_at', Q.between(start, end))
      )
      .fetch()

    return thingsToday.length > 0
  }

  async getTodaysThing(): Promise<Thing | null> {
    const today = new Date()
    const start = startOfDay(today).getTime()
    const end = endOfDay(today).getTime()

    const thingsToday = await database
      .get<Thing>('things')
      .query(
        Q.where('created_at', Q.between(start, end))
      )
      .fetch()

    return thingsToday[0] || null
  }

  async getAllThings(): Promise<Thing[]> {
    // Returns all things in reverse chronological order (newest first)
    const things = await database
      .get<Thing>('things')
      .query(
        Q.sortBy('created_at', Q.desc)
      )
      .fetch()

    return things
  }

  async getThingCount(): Promise<number> {
    const count = await database
      .get<Thing>('things')
      .query()
      .fetchCount()

    return count
  }

  async getCurrentStreak(): Promise<number> {
    const things = await database
      .get<Thing>('things')
      .query(
        Q.sortBy('created_at', Q.desc)
      )
      .fetch()

    if (things.length === 0) {
      return 0
    }

    let streak = 0
    const today = startOfDay(new Date())
    
    for (let i = 0; i < things.length; i++) {
      const thingDate = startOfDay(new Date(things[i].createdAt))
      const expectedDate = subDays(today, streak)
      
      if (differenceInDays(thingDate, expectedDate) === 0) {
        streak++
      } else {
        break // Streak is broken
      }
    }

    return streak
  }
}

export default new ThingService()