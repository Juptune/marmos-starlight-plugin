import { type ExpressiveCodePlugin } from '@expressive-code/core'

export function pluginMarmosExpressiveCode(): ExpressiveCodePlugin {
    return {
        name: 'juptune-marmos-ec',
        hooks: {
            preprocessCode: ({ }) => {
            }
        }
    }
}