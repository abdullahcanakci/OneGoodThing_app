import { useThingStore } from "@/stores/thingStore";
import { differenceInDays } from "date-fns";
import { useState, useEffect } from "react";

export default function useStreak() {
    const [state, setState] = useState(0)

    const { things } = useThingStore();
    useEffect(() => {
        if (!things.length) {
            setState(0)
            return
        }

        let streak = 1

        for (let i = 1; i < things.length; i++) {
            const prevThing = things[i - 1]
            const currentThing = things[i]
            
            const daysBetween = differenceInDays(prevThing.createdAt, currentThing.createdAt)
            
            if (daysBetween === 1) {
                streak++
            } else {
                break
            }
        }

        setState(streak)
    }, [things])

    return state
}