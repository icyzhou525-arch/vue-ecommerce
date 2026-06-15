/**
 * 用户状态管理
 * 管理用户登录状态、Token、用户信息等
 */
import { defineStore } from 'pinia'
import { login as apiLogin, logout as apiLogout, getUserInfo as apiGetUserInfo } from '../services/userService'

export const useUserStore = defineStore('user', {
  state: () => ({
    // Token令牌
    token: localStorage.getItem('token') || '',
    // 用户信息
    user: JSON.parse(localStorage.getItem('user') || 'null'),
    // 登录状态
    isLoggedIn: !!localStorage.getItem('token'),
    // 加载状态
    loading: false,
    // 错误信息
    error: ''
  }),
  
  getters: {
    // 获取用户名
    username: (state) => state.user?.username || '',
    // 获取用户昵称
    nickname: (state) => state.user?.nickname || '',
    // 获取用户头像
    avatar: (state) => state.user?.avatar || '',
    // 获取用户ID
    userId: (state) => state.user?.id || null
  },
  
  actions: {
    /**
     * 用户登录
     * @param {string} username - 用户名
     * @param {string} password - 密码
     */
    async login(username, password) {
      this.loading = true
      this.error = ''
      
      try {
        const result = await apiLogin(username, password)
        
        if (result.success) {
          // 保存Token到本地存储
          this.token = result.data.token
          this.user = result.data.user
          this.isLoggedIn = true
          
          // 持久化存储
          localStorage.setItem('token', this.token)
          localStorage.setItem('user', JSON.stringify(this.user))
          
          return true
        } else {
          this.error = result.message
          return false
        }
      } catch (error) {
        this.error = error.message || '登录失败'
        return false
      } finally {
        this.loading = false
      }
    },
    
    /**
     * 用户登出
     */
    async logout() {
      try {
        if (this.token) {
          await apiLogout(this.token)
        }
      } catch (error) {
        console.error('登出失败', error)
      } finally {
        // 清除状态
        this.token = ''
        this.user = null
        this.isLoggedIn = false
        
        // 清除本地存储
        localStorage.removeItem('token')
        localStorage.removeItem('user')
      }
    },
    
    /**
     * 验证登录状态
     * 检查Token是否有效
     */
    async checkLogin() {
      if (!this.token) {
        return false
      }
      
      try {
        const userInfo = await apiGetUserInfo(this.token)
        if (userInfo.success) {
          this.user = userInfo.data
          this.isLoggedIn = true
          return true
        } else {
          await this.logout()
          return false
        }
      } catch (error) {
        await this.logout()
        return false
      }
    },
    
    /**
     * 清除错误信息
     */
    clearError() {
      this.error = ''
    }
  }
})
