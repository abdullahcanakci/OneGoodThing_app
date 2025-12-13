import { appSchema, tableSchema } from '@nozbe/watermelondb'

export default appSchema({
  version: 2,
  tables: [
    tableSchema({
        name: 'things',
        columns: [
            { name: 'content', type: 'string'},
            { name: 'created_at', type: 'number'}
        ]
    })
  ]
})