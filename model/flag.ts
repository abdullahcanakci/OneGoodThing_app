import { Model } from "@nozbe/watermelondb";
import { date, text } from '@nozbe/watermelondb/decorators';


export default class Flag extends Model {
    static table = 'flags'

    @text('name') name!: string
    @text('value') value!: string
    @date('created_at') createdAt!: number
    @date('updated_at') updatedAt!: number
}