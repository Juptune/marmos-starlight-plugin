import { definePlugin, type ExpressiveCodePlugin } from '@expressive-code/core'
import { extractMetadataFromLine } from './config.js'
import { processLinks } from './links.js'

export function pluginMarmosExpressiveCode({ baseUrl }: { baseUrl: string }): ExpressiveCodePlugin {
  return definePlugin({
    name: 'juptune-marmos-ec',
    hooks: {
      preprocessCode: ({ codeBlock }) => {
        /**** Find any parts of the line containing what looks like our metadata syntax ****/
        const lines = codeBlock.getLines()

        for(const line of lines) {
          const metadata = extractMetadataFromLine(line)

          /**** Call each processor that was enabled ****/
          for(const md of metadata) {
            if(md.metadata.links) 
              processLinks(line, md.metadata.links, md.start, md.end, baseUrl)
          }
        }
      }
    }
  })
}