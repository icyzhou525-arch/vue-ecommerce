/**
 * Vue应用入口文件
 * 配置并启动Vue应用
 */
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'

// 创建Vue应用实例
const app = createApp(App)

// 创建Pinia实例（状态管理）
const pinia = createPinia()

// 使用插件
app.use(pinia)
app.use(router)

// 挂载应用到DOM
app.mount('#app')
