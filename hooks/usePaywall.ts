import { useFlag, setFlag } from "@/stores/flagStore";
import { useThingStore } from "@/stores/thingStore";
import { useMemo } from "react";

export default function usePaywall() {
  const { things } = useThingStore()
  const paywallShown = useFlag('paywallShown')

  const showPaywall = useMemo(() => {
    return !paywallShown && things.length > 15
  }, [things, paywallShown])

  const setPaywall = async () => {
    await setFlag('paywallShown', true)
  }


  return {
    showPaywall,
    setPaywall
  }
}