import * as zod from 'zod'
import { configSchema as linksConfigSchema } from './links.js'
import type { ExpressiveCodeLine } from '@expressive-code/core'

export const fullConfigSchema = zod.strictObject({
  links: linksConfigSchema.optional(),
})

export type MetadataConfig = zod.infer<typeof fullConfigSchema>

export type LineMetadata = {
  metadata: MetadataConfig

  // (These are "fixed" so that they're valid for the modified line)
  start: number
  end: number
}

export function extractMetadataFromLine(line: ExpressiveCodeLine): LineMetadata[] {
  const result: LineMetadata[] = []
  
  let cursor = 0
  while(cursor < line.text.length) {
    // Not the start of our metadata, so move on
    if(line.text[cursor] !== '@') {
      cursor++
      continue
    }

    // Not the start of a metadata still (or we're at EOF), so move on
    if(cursor + 1 >= line.text.length || line.text[cursor + 1] !== '<') {
      cursor++
      continue
    }

    /**** It looks like our metadata, so start parsing ****/
    const startOfEntireThing = cursor
    const startOfJson = cursor + 2
    cursor += 2

    let endOfEntireThing = -1
    let endOfJson = -1

    // Keep reading until we hit ">"
    while(true) {
      if(cursor >= line.text.length)
        throw new Error('Unterminated metadata')

      if(line.text[cursor] === '>') {
        endOfJson = cursor
        cursor++
        break
      }
      
      cursor++ // Move onto the next char
    }

    // We're now reading the wrapped text, which is also between "<" and ">"
    if(cursor >= line.text.length)
      throw new Error('Expected wrapped text after metadata')
    if(line.text[cursor] !== '<')
      throw new Error('Expected "<" after metadata')

    cursor++
    const startOfWrapped = cursor
    let endOfWrapped = -1

    while(true) {
      if(cursor >= line.text.length)
        throw new Error('Unterminated wraped')

      if(line.text[cursor] === '>') {
        endOfWrapped = cursor
        endOfEntireThing = cursor + 1
        cursor++
        break
      }
      
      cursor++ // Move onto the next char
    }

    /**** Extract the metadata; wrapped text, and then edit the line so it's just the wrapped text ****/
    const metadataJson = line.text.substring(startOfJson, endOfJson)
    const wrappedText  = line.text.substring(startOfWrapped, endOfWrapped)
    const metadata     = fullConfigSchema.parse(JSON.parse(metadataJson))

    const lengthOfEntireThing = endOfEntireThing - startOfEntireThing
    line.editText(startOfEntireThing, endOfEntireThing, wrappedText)

    cursor -= lengthOfEntireThing // As if the entire metadata + wrapped text didn't exist
    cursor += wrappedText.length // As if only the metadata syntax wrapping the wrapped text didn't exist, but the wrapped text still does

    const startOfUnwrapped = cursor - wrappedText.length
    const endOfUnwrapped   = cursor

    result.push({ metadata, start: startOfUnwrapped, end: endOfUnwrapped })
  }

  return result
}