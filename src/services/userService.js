/**
 * 用户服务
 * 处理用户登录、注册、Token验证等功能
 */

// 模拟用户数据
const mockUsers = [
  {
    id: 1,
    username: 'admin',
    password: '123456',
    nickname: '管理员',
    email: 'admin@example.com',
    phone: '13800138000',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
  },
  {
    id: 2,
    username: 'user01',
    password: '123456',
    nickname: '张三',
    email: 'zhangsan@example.com',
    phone: '13900139000',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
  },
  {
    id: 3,
    username: 'user02',
    password: '123456',
    nickname: '李四',
    email: 'lisi@example.com',
    phone: '13700137000',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop'
  }
]

// 模拟Token存储（实际项目中应该存储在服务端）
let tokenStorage = {}

/**
 * 用户登录
 * @param {string} username - 用户名
 * @param {string} password - 密码
 * @returns {Promise}
 */
export const login = (username, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // 查找用户
      const user = mockUsers.find(u => u.username === username)
      
      if (!user) {
        reject({ success: false, code: 404, message: '用户不存在' })
        return
      }
      
      if (user.password !== password) {
        reject({ success: false, code: 401, message: '密码错误' })
        return
      }
      
      // 生成Token（实际项目中由服务端生成）
      const token = 'TOKEN_' + Date.now() + '_' + Math.random().toString(36).substr(2)
      const expiresAt = Date.now() + 2 * 60 * 60 * 1000 // 2小时后过期
      
      // 存储Token
      tokenStorage[token] = {
        userId: user.id,
        username: user.username,
        expiresAt
      }
      
      // 返回Token和用户信息（不包含密码）
      const { password: _, ...userInfo } = user
      resolve({
        success: true,
        code: 200,
        message: '登录成功',
        data: {
          token,
          expiresAt,
          user: userInfo
        }
      })
    }, 500)
  })
}

/**
 * 验证Token
 * @param {string} token - Token字符串
 * @returns {Promise}
 */
export const verifyToken = (token) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const tokenInfo = tokenStorage[token]
      
      if (!tokenInfo) {
        reject({ success: false, code: 401, message: 'Token无效' })
        return
      }
      
      if (Date.now() > tokenInfo.expiresAt) {
        delete tokenStorage[token]
        reject({ success: false, code: 401, message: 'Token已过期' })
        return
      }
      
      const user = mockUsers.find(u => u.id === tokenInfo.userId)
      if (!user) {
        reject({ success: false, code: 404, message: '用户不存在' })
        return
      }
      
      const { password: _, ...userInfo } = user
      resolve({
        success: true,
        code: 200,
        message: 'Token验证成功',
        data: userInfo
      })
    }, 200)
  })
}

/**
 * 获取用户信息
 * @param {string} token - Token字符串
 * @returns {Promise}
 */
export const getUserInfo = (token) => {
  return verifyToken(token)
}

/**
 * 用户登出
 * @param {string} token - Token字符串
 * @returns {Promise}
 */
export const logout = (token) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      delete tokenStorage[token]
      resolve({
        success: true,
        code: 200,
        message: '登出成功'
      })
    }, 200)
  })
}

export default {
  login,
  verifyToken,
  getUserInfo,
  logout
}
