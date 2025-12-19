import { Model } from "@nozbe/watermelondb";
import { text } from '@nozbe/watermelondb/decorators';


export default class Flag extends Model {
    static table = 'flags'

    @text('name') name!: string
    @text('value') value!: string
}