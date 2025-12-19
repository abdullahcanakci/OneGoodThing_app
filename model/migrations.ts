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
        }),
      ]
    },
    {
      toVersion: 3,
      steps: [
        createTable({
          name: 'flags',
          columns: [
            {name: 'name', type: 'string'},
            {name: 'value', type: 'string'}
          ]
        }),
      ]
    }
  ],
})