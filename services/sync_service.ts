import getApiUrl from '@/lib/getApiUrl';
import database from '@/model/database';
import { synchronize } from '@nozbe/watermelondb/sync';
import authClient from './auth_client';

export default async function syncDatabase() {
  const cookies = authClient.getCookie()
  const headers = {
    "Cookie": cookies,
    "Content-Type": "application/json"
  };

  await synchronize({
    database,
    pullChanges: async ({ lastPulledAt, schemaVersion, migration }) => {
      console.log('pullChanges')
      const urlParams = `lastPulledAt=${lastPulledAt ?? 0}&schema_version=${schemaVersion}&migration=${encodeURIComponent(
        JSON.stringify(migration),
      )}`
      const response = await fetch(getApiUrl(`sync/pull?${urlParams}`), {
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
      console.log('pushChanges')
      const response = await fetch(getApiUrl(`sync/push?lastPulledAt=${lastPulledAt}`), {
        method: 'POST',
        body: JSON.stringify({ changes, lastPulledAt }),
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