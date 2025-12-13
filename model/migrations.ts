import { createTable, schemaMigrations } from '@nozbe/watermelondb/Schema/migrations'

export default schemaMigrations({
  migrations: [
    {
      toVersion: 2,
      steps: [
        createTable({
          name: 'things',
          columns: [
            {name: 'content', type: 'string'},
            {name: 'created_at', type: 'number'}
          ]
        })
      ]
    }
  ],
})