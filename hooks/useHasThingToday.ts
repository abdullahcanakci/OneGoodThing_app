import { useEffect, useState } from 'react'
import thing_service from '@/services/thing_service'

function useHasThingToday() {
  const [state, setState] = useState(false)

  useEffect(() => {
    thing_service.hasThingCreatedToday().then(data => {
      setState(data)
    }).catch(() => {
      setState(false)
    })
  }, [])

  return state
}

export default useHasThingToday