import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

/**
 * 购物车Store
 * 使用Pinia管理购物车的全局状态
 * 实现添加商品、删除商品、清空购物车、计算总价等功能
 */
export const useCartStore = defineStore('cart', () => {
  // 购物车中的商品列表
  const items = ref([])
  
  /**
   * 添加商品到购物车
   * @param {Object} product - 商品对象 { id, name, price, image }
   * @param {number} quantity - 购买数量，默认为1
   */
  const addToCart = (product, quantity = 1) => {
    // 查找购物车中是否已有该商品
    const existingItem = items.value.find(item => item.id === product.id)
    
    if (existingItem) {
      // 如果商品已存在，增加数量
      existingItem.quantity += quantity
    } else {
      // 如果商品不存在，添加到购物车
      items.value.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: quantity
      })
    }
    
    // 保存到localStorage
    saveToStorage()
  }
  
  /**
   * 从购物车中删除商品
   * @param {number} productId - 商品ID
   */
  const removeFromCart = (productId) => {
    // 过滤掉要删除的商品
    items.value = items.value.filter(item => item.id !== productId)
    // 更新localStorage
    saveToStorage()
  }
  
  /**
   * 更新商品数量
   * @param {number} productId - 商品ID
   * @param {number} quantity - 新的数量
   */
  const updateQuantity = (productId, quantity) => {
    const item = items.value.find(item => item.id === productId)
    if (item) {
      item.quantity = quantity
      saveToStorage()
    }
  }
  
  /**
   * 清空购物车
   * 删除所有商品
   */
  const clearCart = () => {
    items.value = []
    saveToStorage()
  }
  
  /**
   * 计算购物车中商品的总数量
   */
  const totalCount = computed(() => {
    return items.value.reduce((sum, item) => sum + item.quantity, 0)
  })
  
  /**
   * 计算购物车中商品的总价
   */
  const totalPrice = computed(() => {
    return items.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  })
  
  /**
   * 保存购物车数据到localStorage
   */
  const saveToStorage = () => {
    localStorage.setItem('cart', JSON.stringify(items.value))
  }
  
  /**
   * 从localStorage加载购物车数据
   */
  const loadFromStorage = () => {
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      items.value = JSON.parse(savedCart)
    }
  }
  
  // 初始化时从localStorage加载数据
  loadFromStorage()
  
  // 返回所有状态和方法
  return {
    items,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalCount,
    totalPrice
  }
})
