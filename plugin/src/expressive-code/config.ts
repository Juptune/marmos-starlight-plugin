import * as zod from 'zod'
import { configSchema as linksConfigSchema } from './links.js'

export const fullConfigSchema = zod.strictObject({
    links: linksConfigSchema.optional(),
})