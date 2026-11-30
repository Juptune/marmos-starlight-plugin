// @ts-check
import { defineConfig } from 'astro/config';
import { pluginMarmosExpressiveCode } from 'marmos-starlight-plugin'
import starlight from '@astrojs/starlight';

export default defineConfig({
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
				plugins: [pluginMarmosExpressiveCode()]
			}
		}),
	],
});
