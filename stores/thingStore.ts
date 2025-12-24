import database from '@/model/database';
import Thing from '@/model/thing';
import { create } from 'zustand';


interface ThingStore {
    things: Thing[];
    loading: boolean;
}

export const useThingStore = create<ThingStore>((set) => {
    database
        .get<Thing>('things')
        .query()
        .fetch()
        .then((things) => {
            set({things, loading: false})
        })
        .catch(() => {
            set({ loading: false })
        })

    return {
        things: [],
        loading: true
    }
})