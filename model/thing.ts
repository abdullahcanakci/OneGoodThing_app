import { Model } from "@nozbe/watermelondb";
import { date, text, writer } from '@nozbe/watermelondb/decorators';

export default class Thing extends Model {
    static table = 'things'

    @text('content') content!: string
    @date('created_at') createdAt!: number
    @date('updated_at') updatedAt!: number

    @writer async updateContent(content: string) {
        await this.update(thing => {
            thing.content = content
        })
    }
}