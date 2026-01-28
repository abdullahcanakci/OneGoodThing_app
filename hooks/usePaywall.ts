import { setFlag, useFlag } from "@/stores/flagStore";
import { useThingStore } from "@/stores/thingStore";
import { useMemo } from "react";

export default function usePaywall() {
  const { things } = useThingStore()
  const paywallShown = useFlag('paywallShown')

  const showPaywall = useMemo(() => {
    return !paywallShown && things.length > 7
  }, [things, paywallShown])

  const setPaywall = async () => {
    await setFlag('paywallShown', true)
  }

  return {
    showPaywall,
    setPaywall
  }
}