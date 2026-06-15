/**
 * Mock数据服务
 * 模拟后端API接口，提供商品数据的分页查询和分类筛选功能
 */

// 模拟商品数据（使用真实图片）
const mockProducts = [
  {
    id: 1,
    name: '智能手表 Pro',
    price: 1299.00,
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=300&fit=crop',
    category: '智能穿戴',
    description: '高端智能手表，支持心率监测、GPS定位、支付功能',
    stock: 50,
    promotion: {
      type: 'discount',
      discount: 8
    }
  },
  {
    id: 2,
    name: '无线蓝牙耳机',
    price: 399.00,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=300&fit=crop',
    category: '音频设备',
    description: '真无线蓝牙耳机，主动降噪，长续航',
    stock: 100,
    promotion: {
      type: 'reduce',
      discount: 50
    }
  },
  {
    id: 3,
    name: '机械键盘 RGB',
    price: 699.00,
    image: 'https://images.unsplash.com/photo-1595225476474-8c977b7d6d56?w=400&h=300&fit=crop',
    category: '外设配件',
    description: '青轴机械键盘，RGB背光，全键无冲',
    stock: 30,
    promotion: {
      type: 'flash',
      discount: 0
    }
  },
  {
    id: 4,
    name: '游戏鼠标',
    price: 299.00,
    image: 'https://images.unsplash.com/photo-1527864550419-6fd9fcb6f914?w=400&h=300&fit=crop',
    category: '外设配件',
    description: '专业游戏鼠标，16000DPI，人体工学设计',
    stock: 80,
    promotion: null
  },
  {
    id: 5,
    name: '便携蓝牙音箱',
    price: 459.00,
    image: 'https://images.unsplash.com/photo-1608043152766-9a3a7c03360?w=400&h=300&fit=crop',
    category: '音频设备',
    description: '防水便携音箱，360度环绕音效',
    stock: 60,
    promotion: {
      type: 'gift',
      discount: 0
    }
  },
  {
    id: 6,
    name: '移动电源 20000mAh',
    price: 159.00,
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=300&fit=crop',
    category: '数码配件',
    description: '大容量移动电源，支持快充',
    stock: 120,
    promotion: {
      type: 'discount',
      discount: 7
    }
  },
  {
    id: 7,
    name: '蓝牙音箱 Home',
    price: 559.00,
    image: 'https://images.unsplash.com/photo-1545454675-aa3d2f235f2b?w=400&h=300&fit=crop',
    category: '音频设备',
    description: '家用蓝牙音箱，Hi-Fi音质，智能语音助手',
    stock: 40,
    promotion: {
      type: 'reduce',
      discount: 100
    }
  },
  {
    id: 8,
    name: '数据线套装',
    price: 79.00,
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f1a?w=400&h=300&fit=crop',
    category: '数码配件',
    description: '三合一数据线套装，快充支持',
    stock: 200,
    promotion: null
  },
  {
    id: 9,
    name: '智能手环',
    price: 199.00,
    image: 'https://images.unsplash.com/photo-1575311373937-040b8be1d2b9?w=400&h=300&fit=crop',
    category: '智能穿戴',
    description: '轻量级智能手环，睡眠监测，运动追踪',
    stock: 150,
    promotion: {
      type: 'discount',
      discount: 9
    }
  },
  {
    id: 10,
    name: '无线充电器',
    price: 129.00,
    image: 'https://images.unsplash.com/photo-1586816879360-004f5b0c51e5?w=400&h=300&fit=crop',
    category: '数码配件',
    description: '15W无线快充，兼容多种设备',
    stock: 180,
    promotion: null
  },
  {
    id: 11,
    name: '电竞耳机',
    price: 499.00,
    image: 'https://images.unsplash.com/photo-1618366712010-4d4e4ce7a5d3?w=400&h=300&fit=crop',
    category: '音频设备',
    description: '7.1环绕声电竞耳机，降噪麦克风',
    stock: 70,
    promotion: {
      type: 'flash',
      discount: 0
    }
  },
  {
    id: 12,
    name: '触控笔',
    price: 259.00,
    image: 'https://images.unsplash.com/photo-1582139329536-e89b678d9de2?w=400&h=300&fit=crop',
    category: '外设配件',
    description: '高精度触控笔，4096级压感',
    stock: 90,
    promotion: {
      type: 'gift',
      discount: 0
    }
  }
]

// 获取所有商品分类
export const getCategories = () => {
  const categories = [...new Set(mockProducts.map(p => p.category))]
  return Promise.resolve({
    success: true,
    data: categories
  })
}

/**
 * 模拟商品列表分页查询
 * @param {number} page - 页码（从1开始）
 * @param {number} pageSize - 每页数量
 * @param {string} category - 分类筛选（可选）
 * @returns {Promise}
 */
export const getProducts = (page = 1, pageSize = 4, category = '') => {
  // 模拟网络延迟
  return new Promise((resolve) => {
    setTimeout(() => {
      // 根据分类筛选
      let filteredProducts = mockProducts
      if (category && category !== '全部') {
        filteredProducts = mockProducts.filter(p => p.category === category)
      }
      
      // 计算分页
      const total = filteredProducts.length
      const totalPages = Math.ceil(total / pageSize)
      const start = (page - 1) * pageSize
      const end = start + pageSize
      const data = filteredProducts.slice(start, end)
      
      // 计算促销结束时间（用于倒计时）
      const now = new Date()
      const productsWithEndTime = data.map(product => ({
        ...product,
        promotionEndTime: product.promotion ? new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000) : null
      }))
      
      resolve({
        success: true,
        code: 200,
        message: '查询成功',
        data: productsWithEndTime,
        pageInfo: {
          currentPage: page,
          pageSize,
          total,
          totalPages
        }
      })
    }, 500) // 模拟500ms网络延迟
  })
}

/**
 * 根据ID获取商品详情
 * @param {number} id - 商品ID
 * @returns {Promise}
 */
export const getProductById = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const product = mockProducts.find(p => p.id === parseInt(id))
      if (product) {
        const now = new Date()
        resolve({
          success: true,
          code: 200,
          message: '查询成功',
          data: {
            ...product,
            promotionEndTime: product.promotion ? new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000) : null
          }
        })
      } else {
        reject({
          success: false,
          code: 404,
          message: '商品不存在'
        })
      }
    }, 300)
  })
}

export default {
  getCategories,
  getProducts,
  getProductById
}
