import database from '@/model/database';
import Flag from '@/model/flag';
import { create } from 'zustand';

interface FlagDefinitions {
  'onboardingCompleted': boolean,
  'paywallShown': boolean,
  'historyHintShown': boolean,
  'syncEnabled': boolean
}

type FlagName = keyof FlagDefinitions

interface FlagStore {
  flags: Partial<FlagDefinitions>;
  loading: boolean;
}

const parsers: { [K in FlagName]: (v: string) => FlagDefinitions[K] } = {
  'onboardingCompleted': (v) => v === 'true',
  'paywallShown': (v) => v === 'true',
  'historyHintShown': (v) => v === 'true',
  'syncEnabled': (v) => v === 'true'
  //   'max_items': (v) => parseInt(v, 10),
  //   'api_url': (v) => v,
  //   'theme': (v) => v as 'light' | 'dark',
};


export const useFlagStore = create<FlagStore>((set) => {
  // Load flags once on initialization
  database
    .get<Flag>('flags')
    .query()
    .fetch()
    .then((flags) => {
      const t: Partial<FlagDefinitions> = {};

      flags.forEach(flag => {
        console.log(flag.name, flag.value)
        t[flag.name as FlagName] = parsers[flag.name as FlagName](flag.value)
      })

      set({ flags: t, loading: false })
    })
    .catch((error) => {
      console.error('Error loading flags:', error)
      set({ loading: false })
    })

  return {
    flags: {},
    loading: true,
  }
})

export function useFlag<K extends FlagName>(name: K): FlagDefinitions[K] {
  return useFlagStore(state => state.flags[name])
}

export async function setFlag<K extends FlagName>(name: K, value: FlagDefinitions[K]) {
  useFlagStore.setState(state => ({
    flags: {
      ...state.flags,
      [name]: value
    }
  }));
  
  const stringValue = String(value);
  await database.write(async () => {
    try {
      const existingFlags = await database.get<Flag>('flags')
        .query()
        .fetch();
      
      const existingFlag = existingFlags.find(flag => flag.name === name);
      
      if (existingFlag) {
        await existingFlag.update(flag => {
          flag.value = stringValue;
        });
      } else {
        await database.get<Flag>('flags').create(flag => {
          flag.name = name;
          flag.value = stringValue;
        });
      }
    } catch (error) {
      console.error('Error saving flag to database:', error);
    }
  });
}