import { addColumns, createTable, schemaMigrations } from '@nozbe/watermelondb/Schema/migrations'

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
    },
    {
      toVersion: 4,
      steps: [
        addColumns({
          table: 'flags',
          columns: [
            {name: 'created_at', type: 'number'},
            {name: 'updated_at', type: 'number'}
          ]
        }),
        addColumns({
          table: 'things',
          columns: [
            {name: 'updated_at', type: 'number'}
          ]
        }),
      ]
    }
  ],
})