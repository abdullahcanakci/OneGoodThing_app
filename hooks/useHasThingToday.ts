import { useEffect, useState } from 'react'
import { useThingStore } from '@/stores/thingStore'
import { isToday } from 'date-fns'

function useHasThingToday() {
  const [state, setState] = useState(false)
  const { things } = useThingStore()

  useEffect(() => {
    setState(!!things.find((thing) => {
      return isToday(thing.createdAt)
    }))
  }, [things])

  return state
}

export default useHasThingToday