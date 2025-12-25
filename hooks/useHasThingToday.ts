import { useEffect, useMemo, useState } from 'react'
import { useThingStore } from '@/stores/thingStore'
import { isToday } from 'date-fns'

export default function useTodaysThing() {
  const { things } = useThingStore()

  const state = useMemo(() => {
    return things.find((thing) => {
      return isToday(thing.createdAt)
    })
  }, [things])

  return state
}
