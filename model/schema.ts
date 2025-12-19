import { appSchema, tableSchema } from '@nozbe/watermelondb'

export default appSchema({
  version: 3,
  tables: [
    tableSchema({
      name: 'things',
      columns: [
        { name: 'content', type: 'string' },
        { name: 'created_at', type: 'number' }
      ]
    }),
    tableSchema({
      name: 'flags',
      columns: [
        { name: 'name', type: 'string' },
        { name: 'value', type: 'string' }
      ]
    })
  ]
})