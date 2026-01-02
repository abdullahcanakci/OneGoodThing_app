import database from '@/model/database'
import Thing from '@/model/thing'
import { startOfDay, subDays } from 'date-fns'

// Sample good things that could happen in daily life
const sampleGoodThings = [
  "Had a wonderful coffee with a friend",
  "Finished reading an amazing book", 
  "Took a peaceful walk in nature",
  "Learned something new today",
  "Helped a neighbor with groceries",
  "Received a surprise call from family",
  "Found a new favorite song",
  "Completed a challenging workout",
  "Made someone smile today",
  "Enjoyed a beautiful sunset",
  "Cooked a delicious meal from scratch",
  "Had a productive work meeting",
  "Discovered a new hobby",
  "Spent quality time with pets",
  "Received unexpected good news",
  "Successfully fixed something broken",
  "Had a great conversation with a stranger",
  "Finished a creative project",
  "Found an old photo that brought back memories",
  "Tried a new restaurant and loved it",
  "Helped someone solve a problem",
  "Enjoyed a movie that made me laugh",
  "Received a compliment that made my day",
  "Made progress on a personal goal",
  "Had a moment of pure relaxation",
  "Connected with an old friend",
  "Witnessed an act of kindness",
  "Learned to make something new",
  "Had a great conversation with family",
  "Found a solution to a problem I've been stuck on",
  "Enjoyed perfect weather for outdoor activities",
  "Made someone's day a little brighter",
  "Discovered a new place in my city",
  "Had an inspiring conversation",
  "Successfully organized something important",
  "Enjoyed a peaceful morning routine",
  "Made progress on decluttering",
  "Had a breakthrough moment",
  "Enjoyed time in my garden",
  "Received unexpected appreciation at work",
  "Found time for self-care",
  "Had a great laugh with friends",
  "Completed something I'd been putting off",
  "Enjoyed a meaningful conversation",
  "Made a positive change in my routine",
  "Spent time doing something I love",
  "Helped someone learn something new",
  "Had a moment of gratitude",
  "Enjoyed quiet time with a good book",
  "Made progress on home improvement",
  "Had a successful presentation at work",
  "Enjoyed cooking for loved ones",
  "Found inner peace during meditation",
  "Had an adventure in my own city",
  "Received feedback that helped me grow",
  "Enjoyed time with children",
  "Made a healthy lifestyle choice",
  "Had a meaningful spiritual moment",
  "Enjoyed art or music that moved me",
  "Successfully learned a new skill",
  "Had quality time without screens",
  "Made someone feel heard and understood",
  "Enjoyed the simple pleasure of fresh air",
  "Had a productive and organized day",
  "Made progress on financial goals",
  "Enjoyed a spontaneous moment of joy",
  "Had a great conversation with colleagues",
  "Successfully navigated a challenging situation",
  "Enjoyed time in nature",
  "Made someone's burden a little lighter",
  "Had a moment of creative inspiration",
  "Enjoyed sharing a meal with others",
  "Successfully completed a difficult task",
  "Had time for reflection and thinking",
  "Made a positive impact in my community",
  "Enjoyed the satisfaction of hard work",
  "Had a meaningful exchange with someone",
  "Successfully tried something outside my comfort zone",
  "Enjoyed a moment of unexpected beauty",
  "Made progress on personal relationships",
  "Had a day filled with small victories",
  "Enjoyed the feeling of being helpful",
  "Successfully overcame a fear or anxiety",
  "Had time to appreciate what I have",
  "Made someone feel valued and appreciated",
  "Enjoyed the simple pleasure of good food",
  "Had a day of learning and growth",
  "Successfully managed my time well",
  "Enjoyed a moment of pure contentment",
  "Made a positive difference in someone's day",
  "Had a breakthrough in understanding myself",
  "Enjoyed the satisfaction of completion",
  "Successfully maintained healthy boundaries",
  "Had time for hobbies and interests",
  "Made progress on long-term dreams",
  "Enjoyed meaningful silence and solitude",
  "Successfully showed up for someone important",
  "Had a day of feeling truly alive",
  "Made someone laugh when they needed it",
  "Enjoyed the feeling of being present",
  "Successfully practiced patience and kindness",
  "Had a moment that reminded me what matters most"
]

// Function to get random dates across the last 365 days, ensuring no duplicates
function getRandomDatesAcrossYear(numDates: number): Date[] {
  const today = startOfDay(new Date())
  const allPossibleDays: Date[] = []
  
  // Generate all possible days in the last 365 days
  for (let i = 1; i <= 365; i++) {
    allPossibleDays.push(subDays(today, i))
  }
  
  // Shuffle the array and take the first numDates
  const shuffled = allPossibleDays.sort(() => Math.random() - 0.5)
  return shuffled.slice(0, numDates)
}

// Function to get random content
function getRandomContent(): string {
  const randomIndex = Math.floor(Math.random() * sampleGoodThings.length)
  return sampleGoodThings[randomIndex]
}

export async function seedHistoricalData(): Promise<void> {
  try {
    console.log('Starting to seed historical data...')
    
    // Get 100 random dates across the last 365 days
    const randomDates = getRandomDatesAcrossYear(100)
    
    // Sort dates in chronological order (oldest first)
    randomDates.sort((a, b) => a.getTime() - b.getTime())
    
    console.log(`Generated ${randomDates.length} random dates`)
    console.log(`Date range: ${randomDates[0].toDateString()} to ${randomDates[randomDates.length - 1].toDateString()}`)
    
    await database.write(async () => {
      for (let i = 0; i < randomDates.length; i++) {
        const date = randomDates[i]
        const content = getRandomContent()
        
        // Create the thing with the specific date
        await database.get<Thing>('things').create(thing => {
          thing.content = content
          thing.createdAt = date.getTime()
        })
        
        if ((i + 1) % 10 === 0) {
          console.log(`Created ${i + 1}/${randomDates.length} entries`)
        }
      }
    })
    
    console.log('✅ Successfully seeded 100 historical entries!')
    console.log('Each entry is on a different day across the last 365 days')
    
  } catch (error) {
    console.error('❌ Error seeding historical data:', error)
    throw error
  }
}