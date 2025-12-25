import database from '@/model/database';
import Thing from '@/model/thing';
import { Q } from '@nozbe/watermelondb';
import { create } from 'zustand';


interface ThingStore {
    things: Thing[];
    loading: boolean;
}

export const useThingStore = create<ThingStore>((set) => {
    database
        .get<Thing>('things')
        .query(Q.sortBy('created_at', 'desc'))
        .observe()
        .subscribe((things) => {
            set({things, loading: false})
        })

    return {
        things: [],
        loading: true
    }
})