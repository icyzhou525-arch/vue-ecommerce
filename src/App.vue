<template>
  <div id="app">
    <!-- 顶部导航栏 -->
    <nav class="navbar">
      <div class="navbar-container">
        <!-- Logo -->
        <router-link to="/" class="navbar-brand">
          <span class="logo-icon">🛒</span>
          <span class="logo-text">电商平台</span>
        </router-link>
        
        <!-- 导航链接 -->
        <div class="navbar-menu">
          <router-link to="/" class="nav-link">
            <span class="nav-icon">🏠</span>
            商品列表
          </router-link>
          <router-link to="/cart" class="nav-link">
            <span class="nav-icon">🛍️</span>
            购物车
            <span v-if="cartStore.totalCount > 0" class="badge">
              {{ cartStore.totalCount }}
            </span>
          </router-link>
          <router-link to="/orders" class="nav-link">
            <span class="nav-icon">📋</span>
            我的订单
          </router-link>
        </div>
        
        <!-- 用户信息 -->
        <div class="navbar-user">
          <template v-if="userStore.isLoggedIn">
            <div class="user-info">
              <img :src="userStore.avatar" alt="头像" class="user-avatar">
              <span class="user-name">{{ userStore.nickname }}</span>
            </div>
            <button @click="handleLogout" class="btn-logout">
              退出登录
            </button>
          </template>
          <template v-else>
            <router-link to="/login" class="btn-login">
              <span class="btn-icon">👤</span>
              登录
            </router-link>
          </template>
        </div>
      </div>
    </nav>
    
    <!-- 主内容区域 -->
    <main class="main-content">
      <router-view />
    </main>
    
    <!-- 页脚 -->
    <footer class="footer">
      <div class="footer-content">
        <div class="footer-links">
          <a href="#">关于我们</a>
          <a href="#">联系我们</a>
          <a href="#">帮助中心</a>
          <a href="#">隐私政策</a>
        </div>
        <p class="copyright">
          © 2024 电商平台 · 精选品质好物
        </p>
      </div>
    </footer>
  </div>
</template>

<script>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from './stores/user'
import { useCartStore } from './stores/cart'

export default {
  name: 'App',
  setup() {
    const router = useRouter()
    const userStore = useUserStore()
    const cartStore = useCartStore()
    
    /**
     * 处理退出登录
     */
    const handleLogout = async () => {
      if (confirm('确定要退出登录吗？')) {
        await userStore.logout()
        router.push('/')
      }
    }
    
    // 组件挂载时检查登录状态
    onMounted(async () => {
      await userStore.checkLogin()
    })
    
    return {
      userStore,
      cartStore,
      handleLogout
    }
  }
}
</script>

<style>
/* 全局样式 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  min-height: 100vh;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* 导航栏 */
.navbar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 0 20px;
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}

.navbar-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;
}

/* Logo */
.navbar-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  color: white;
  text-decoration: none;
  font-size: 20px;
  font-weight: bold;
}

.logo-icon {
  font-size: 24px;
}

.logo-text {
  letter-spacing: 1px;
}

/* 导航菜单 */
.navbar-menu {
  display: flex;
  gap: 5px;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 15px;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  transition: background 0.3s;
}

.nav-link:hover {
  background: rgba(255,255,255,0.2);
}

.nav-icon {
  font-size: 16px;
}

.badge {
  background: #ff6b6b;
  color: white;
  padding: 2px 8px;
  border-radius: 10px;
  font-size: 12px;
  font-weight: bold;
  margin-left: 5px;
}

/* 用户区域 */
.navbar-user {
  display: flex;
  align-items: center;
  gap: 15px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
  color: white;
}

.user-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 2px solid white;
}

.user-name {
  font-weight: 500;
}

.btn-logout {
  padding: 8px 15px;
  background: rgba(255,255,255,0.2);
  color: white;
  border: 1px solid rgba(255,255,255,0.3);
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.3s;
}

.btn-logout:hover {
  background: rgba(255,255,255,0.3);
}

.btn-login {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 20px;
  background: white;
  color: #667eea;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 500;
  transition: transform 0.3s;
}

.btn-login:hover {
  transform: scale(1.05);
}

.btn-icon {
  font-size: 16px;
}

/* 主内容 */
.main-content {
  flex: 1;
  max-width: 1200px;
  margin: 0 auto;
  padding: 30px 20px;
  width: 100%;
}

/* 页脚 */
.footer {
  background: #2c3e50;
  color: white;
  padding: 30px 20px;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
}

.footer-links {
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-bottom: 15px;
}

.footer-links a {
  color: rgba(255,255,255,0.7);
  text-decoration: none;
  transition: color 0.3s;
}

.footer-links a:hover {
  color: white;
}

.copyright {
  color: rgba(255,255,255,0.5);
  font-size: 14px;
}
</style>