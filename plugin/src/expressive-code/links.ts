import { ExpressiveCodeAnnotation, type AnnotationBaseOptions, type AnnotationRenderOptions, type ExpressiveCodeLine } from '@expressive-code/core'
import { h, type Parents } from '@expressive-code/core/hast';
import * as zod from 'zod'

export const configSchema = zod.strictObject({
  href: zod.string()
})

type LinksConfig = zod.infer<typeof configSchema>

export function processLinks(
  line: ExpressiveCodeLine, 
  config: LinksConfig, 
  start: number, 
  end: number,
  baseUrl: string
) {
  // If the href is relative, then we need to attach the baseUrl onto it
  let href: string
  if(URL.parse(config.href))
    href = config.href
  else
    href = `${baseUrl}${config.href}`

  line.addAnnotation(new LinkAnnotation({
    href,
    inlineRange: {
      columnStart: start,
      columnEnd: end,
    }
  }))
}

class LinkAnnotation extends ExpressiveCodeAnnotation {
  href: string;

  constructor(options: AnnotationBaseOptions & { href: string }) {
    super(options);
    this.href = options.href;
  }

  override render({ nodesToTransform }: AnnotationRenderOptions): Parents[] {
    if(!this.inlineRange)
      throw new Error('inlineRange was not set')

    return nodesToTransform.map(node => {
      // Wraps the node in an anchor
      return h('a.ec-link', { href: this.href, style: 'text-decoration: dotted underline !important' }, node)
    })
  }
}