// @ts-check
import { defineConfig } from 'astro/config';
import { pluginMarmosExpressiveCode } from 'marmos-starlight-plugin'
import starlight from '@astrojs/starlight';

const baseUrl = '/test'

export default defineConfig({
	base: baseUrl,
	integrations: [
		starlight({
			title: 'My Docs',
			sidebar: [
				{
					label: 'Guides',
					items: [
						{ label: 'Example Guide', slug: 'guides/example' },
					],
				},
			],
			expressiveCode: {
				plugins: [pluginMarmosExpressiveCode({ baseUrl })]
			}
		}),
	],
});