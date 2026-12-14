import vue from '@vitejs/plugin-vue'
import tailwind from '@tailwindcss/vite'
import {requests} from './requests.mjs'
export default {plugins:[vue(),tailwind(),{name:'forms',configureServer(server){server.middlewares.use('/api/request',requests)}}],server:{fs:{deny:['**/.env*','**/*.jsonl','**/.git/**']}}}
