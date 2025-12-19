import { useEffect, useState } from 'react'
import thing_service from '@/services/thing_service'

function useHasThingToday() {
  const [state, setState] = useState<{
    loading: boolean
    data: boolean | null
  }>({ loading: true, data: null })

  useEffect(() => {
    thing_service.hasThingCreatedToday().then(data => {
      setState({ loading: false, data })
    }).catch(() => {
      setState({ loading: false, data: null })
    })
  }, [])

  return state
}

export default useHasThingToday