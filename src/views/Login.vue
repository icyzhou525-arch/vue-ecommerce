<template>
  <div class="login-page">
    <div class="login-card">
      <!-- 头部 -->
      <div class="login-header">
        <div class="login-icon">🔐</div>
        <h2>用户登录</h2>
        <p>欢迎回来，请登录您的账号</p>
      </div>
      
      <!-- 登录表单 -->
      <form @submit.prevent="handleLogin" class="login-form">
        <!-- 用户名 -->
        <div class="form-group">
          <label>
            <span class="label-icon">👤</span>
            用户名
          </label>
          <input 
            type="text" 
            v-model="formData.username"
            placeholder="请输入用户名"
            required
          >
        </div>
        
        <!-- 密码 -->
        <div class="form-group">
          <label>
            <span class="label-icon">🔑</span>
            密码
          </label>
          <input 
            type="password" 
            v-model="formData.password"
            placeholder="请输入密码"
            required
          >
        </div>
        
        <!-- 错误提示 -->
        <div v-if="userStore.error" class="error-message">
          <span class="error-icon">⚠️</span>
          {{ userStore.error }}
        </div>
        
        <!-- 登录按钮 -->
        <button 
          type="submit" 
          class="login-btn"
          :disabled="loading"
        >
          <span v-if="loading" class="loading-spinner"></span>
          <span v-else>登录</span>
        </button>
      </form>
      
      <!-- 测试账号提示 -->
      <div class="test-accounts">
        <h5>测试账号</h5>
        <div class="account-list">
          <div class="account-item" @click="fillAccount('admin', '123456')">
            <span class="account-role">管理员</span>
            <span class="account-info">admin / 123456</span>
          </div>
          <div class="account-item" @click="fillAccount('user01', '123456')">
            <span class="account-role">用户1</span>
            <span class="account-info">user01 / 123456</span>
          </div>
          <div class="account-item" @click="fillAccount('user02', '123456')">
            <span class="account-role">用户2</span>
            <span class="account-info">user02 / 123456</span>
          </div>
        </div>
        <p class="tip">点击可快速填充账号</p>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'

export default {
  name: 'Login',
  setup() {
    const router = useRouter()
    const userStore = useUserStore()
    
    // 表单数据
    const formData = ref({
      username: '',
      password: ''
    })
    
    // 响应式数据
    const loading = ref(false)
    
    /**
     * 处理登录
     */
    const handleLogin = async () => {
      loading.value = true
      userStore.clearError()
      
      try {
        const success = await userStore.login(
          formData.value.username,
          formData.value.password
        )
        
        if (success) {
          router.push('/')
        }
      } catch (err) {
        console.error('登录失败:', err)
      } finally {
        loading.value = false
      }
    }
    
    /**
     * 快速填充测试账号
     */
    const fillAccount = (username, password) => {
      formData.value.username = username
      formData.value.password = password
    }
    
    return {
      formData,
      loading,
      userStore,
      handleLogin,
      fillAccount
    }
  }
}
</script>

<style scoped>
.login-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 70vh;
}

.login-card {
  width: 100%;
  max-width: 420px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 40px rgba(0,0,0,0.15);
  overflow: hidden;
}

/* 头部 */
.login-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 30px;
  text-align: center;
  color: white;
}

.login-icon {
  font-size: 40px;
  margin-bottom: 15px;
}

.login-header h2 {
  font-size: 24px;
  margin-bottom: 8px;
}

.login-header p {
  font-size: 14px;
  opacity: 0.9;
}

/* 表单 */
.login-form {
  padding: 30px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #333;
  margin-bottom: 8px;
}

.label-icon {
  font-size: 16px;
}

.form-group input {
  width: 100%;
  padding: 12px 15px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 14px;
  transition: border-color 0.3s;
}

.form-group input:focus {
  border-color: #667eea;
  outline: none;
}

/* 错误提示 */
.error-message {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px;
  background: #fee;
  border-radius: 8px;
  color: #c00;
  font-size: 14px;
  margin-bottom: 20px;
}

.error-icon {
  font-size: 16px;
}

/* 登录按钮 */
.login-btn {
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: opacity 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.login-btn:hover:not(:disabled) {
  opacity: 0.9;
}

.login-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.loading-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid white;
  border-top-color: transparent;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* 测试账号 */
.test-accounts {
  padding: 20px 30px;
  background: #f8f9fa;
}

.test-accounts h5 {
  font-size: 14px;
  color: #666;
  margin-bottom: 15px;
}

.account-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.account-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 15px;
  background: white;
  border-radius: 8px;
  cursor: pointer;
  transition: transform 0.2s;
}

.account-item:hover {
  transform: scale(1.02);
}

.account-role {
  font-weight: 500;
  color: #333;
}

.account-info {
  font-size: 13px;
  color: #667eea;
}

.tip {
  font-size: 12px;
  color: #999;
  margin-top: 10px;
  text-align: center;
}
</style>