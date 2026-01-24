import database from '@/model/database';
import { synchronize } from '@nozbe/watermelondb/sync';
import authClient from './auth_client';

export default async function syncDatabase() {
  const cookies = authClient.getCookie()
  const headers = {
    "Cookie": cookies, 
    "Content-Type": "application/json"
  };
console.log(cookies)
  await synchronize({
    database,
    pullChanges: async ({ lastPulledAt, schemaVersion, migration }) => {
      const urlParams = `last_pulled_at=${lastPulledAt}&schema_version=${schemaVersion}&migration=${encodeURIComponent(
        JSON.stringify(migration),
      )}`
      const response = await fetch(`http://192.168.1.235:3000/sync/pull?${urlParams}`, {
        headers,
        credentials: "omit"
      })
      if (!response.ok) {
        throw new Error(await response.text())
      }

      const { changes, timestamp } = await response.json()
      return { changes, timestamp }
    },
    pushChanges: async ({ changes, lastPulledAt }) => {
      console.log(JSON.stringify(changes))
      const response = await fetch(`http://192.168.1.235:3000/sync/push?last_pulled_at=${lastPulledAt}`, {
        method: 'POST',
        body: JSON.stringify({changes, lastPulledAt}),
        headers,
        credentials: "omit"
      })
      if (!response.ok) {
        throw new Error(await response.text())
      }
    },
    migrationsEnabledAtVersion: 1,
  })
}