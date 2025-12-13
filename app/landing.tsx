import { SafeAreaView } from '@/components/SafeAreaView';
import database from '@/model/database';
import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';

export default function Landing() {
  const [things, setThings] = useState<any[]>([])

  useEffect(() => {
    // const createThing = async () => {
    //   try {
    //     await database.write(async () => {
    //     const t = await database.get('things').create(thing => {
    //       thing.content = 'lorem ipsum'
    //     })

    //     console.log('Created thing:', t)
    //     })
        
    //   } catch (error) {
    //     console.error('Error creating thing:', error)
    //   }
    // }
    
    // createThing()
  }, [])

  useEffect(() => {
    const read = async () => {
      try {
        const x = await database.get('things').query().fetch()
        setThings(x)
        console.log('Fetched things:', x)
      } catch (error) {
        console.error('Error fetching things:', error)
      }
    }
    
    read()
  }, [])

  return (
    <SafeAreaView className="flex-1 bg-bg">
      <View className="flex-1 flex-col items-center justify-center">
        <Text className="text-xl font-poppinsSemiBold text-text text-blue-400">
          Landing
        </Text>
        <Text className="text-lg mt-4 text-muted">Things: {things.length}</Text>
        {things.map((thing, index) => (
          <Text key={thing.id || index} className="text-base mt-2 text-text">
            {thing.content}
          </Text>
        ))}
      </View>
    </SafeAreaView>
  );
}