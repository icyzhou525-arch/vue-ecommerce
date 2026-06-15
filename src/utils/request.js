/**
 * 封装的异步请求工具
 * 支持GET、POST、PUT、DELETE等请求方法
 * 统一处理请求拦截、响应拦截和错误处理
 */

import axios from 'axios'

// 创建axios实例
const request = axios.create({
  baseURL: '/api', // 基础URL
  timeout: 10000, // 请求超时时间
  headers: {
    'Content-Type': 'application/json;charset=UTF-8'
  }
})

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    // 在发送请求之前做些什么
    console.log('[Request]', config.method.toUpperCase(), config.url)
    return config
  },
  (error) => {
    // 对请求错误做些什么
    console.error('[Request Error]', error)
    return Promise.reject(error)
  }
)

// 响应拦截器
request.interceptors.response.use(
  (response) => {
    // 对响应数据做些什么
    const { data } = response
    
    // 如果后端返回统一格式，进行处理
    if (data && typeof data === 'object') {
      // 假设后端返回格式为 { code, message, data }
      if (data.code === 200 || data.success) {
        return data.data
      } else {
        console.error('[Response Error]', data.message)
        return Promise.reject(new Error(data.message || '请求失败'))
      }
    }
    
    return data
  },
  (error) => {
    // 对响应错误做些什么
    console.error('[Response Error]', error)
    
    // 处理不同的错误状态码
    if (error.response) {
      const { status } = error.response
      switch (status) {
        case 400:
          return Promise.reject(new Error('请求参数错误'))
        case 401:
          return Promise.reject(new Error('未授权，请登录'))
        case 403:
          return Promise.reject(new Error('拒绝访问'))
        case 404:
          return Promise.reject(new Error('请求资源不存在'))
        case 500:
          return Promise.reject(new Error('服务器内部错误'))
        default:
          return Promise.reject(new Error('请求失败'))
      }
    } else if (error.request) {
      return Promise.reject(new Error('请求超时，请稍后重试'))
    } else {
      return Promise.reject(error)
    }
  }
)

/**
 * GET请求
 * @param {string} url - 请求地址
 * @param {Object} params - 请求参数
 * @returns {Promise}
 */
export const get = (url, params = {}) => {
  return request.get(url, { params })
}

/**
 * POST请求
 * @param {string} url - 请求地址
 * @param {Object} data - 请求数据
 * @returns {Promise}
 */
export const post = (url, data = {}) => {
  return request.post(url, data)
}

/**
 * PUT请求
 * @param {string} url - 请求地址
 * @param {Object} data - 请求数据
 * @returns {Promise}
 */
export const put = (url, data = {}) => {
  return request.put(url, data)
}

/**
 * DELETE请求
 * @param {string} url - 请求地址
 * @param {Object} params - 请求参数
 * @returns {Promise}
 */
export const del = (url, params = {}) => {
  return request.delete(url, { params })
}

export default request
