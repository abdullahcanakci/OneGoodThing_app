import thing_service from "@/services/thing_service";
import { useState } from "react";

export default function useCreateThing() {
    const [saving, setLoading] = useState(false)

    const saveThing = async (value: string) => {
        try {
            setLoading(true)
            await thing_service.createThing(value)
        } finally {
            setLoading(false)
        }

    }

    return {
        saving,
        saveThing
    }
}