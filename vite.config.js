import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Vite配置文件
// 用于配置Vite构建工具的行为
export default defineConfig({
    plugins: [vue()],
    server: {
        port: 3000,
        open: true
    }
})
