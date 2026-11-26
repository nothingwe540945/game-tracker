import react from '@vitejs/plugin-react'
import { resolve } from 'bun'
import 'dotenv/config'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
	plugins: [react(), tailwindcss()],
	resolve: {
		alias: {
			'@client': '/src/client',
			'@server': '/src/server',
			'@shared': '/src/shared'
		}
	},
	server: {
		port: 3000,
		proxy: {
			'/api': process.env.SERVER_URL || 'http://localhost:4200'
		}
	}
})
