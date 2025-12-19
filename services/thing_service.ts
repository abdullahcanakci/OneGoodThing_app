import database from '@/model/database'
import Thing from '@/model/thing'
import { Q } from '@nozbe/watermelondb'
import { endOfDay, startOfDay } from 'date-fns'

class ThingService {
  async createThing(content: string): Promise<Thing> {
    return await database.write(async () => {
      return await database.get<Thing>('things').create(thing => {
        thing.content = content
        thing.createdAt = Date.now()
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
}

export default new ThingService()