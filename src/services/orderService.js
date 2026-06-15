/**
 * 订单服务
 * 处理订单相关的API请求
 */

// 模拟订单数据
const mockOrders = [
  {
    id: 1,
    orderNo: 'ORD20240614001',
    userId: 1,
    totalAmount: 1698.00,
    status: 1,
    statusText: '已支付',
    receiverName: '张三',
    receiverPhone: '13800138000',
    receiverAddress: '北京市朝阳区建国路88号',
    remark: '请尽快发货',
    createTime: '2024-06-14T10:30:00',
    updateTime: '2024-06-14T10:30:00',
    items: [
      {
        id: 1,
        productId: 1,
        productName: '智能手表 Pro',
        productImage: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=100&h=100&fit=crop',
        price: 1299.00,
        quantity: 1,
        subtotal: 1299.00
      },
      {
        id: 2,
        productId: 6,
        productName: '移动电源 20000mAh',
        productImage: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=100&h=100&fit=crop',
        price: 159.00,
        quantity: 2,
        subtotal: 318.00
      }
    ]
  },
  {
    id: 2,
    orderNo: 'ORD20240614002',
    userId: 1,
    totalAmount: 399.00,
    status: 0,
    statusText: '待支付',
    receiverName: '张三',
    receiverPhone: '13800138000',
    receiverAddress: '北京市朝阳区建国路88号',
    remark: '周一至周五送货',
    createTime: '2024-06-14T11:00:00',
    updateTime: '2024-06-14T11:00:00',
    items: [
      {
        id: 3,
        productId: 2,
        productName: '无线蓝牙耳机',
        productImage: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=100&h=100&fit=crop',
        price: 399.00,
        quantity: 1,
        subtotal: 399.00
      }
    ]
  },
  {
    id: 3,
    orderNo: 'ORD20240613001',
    userId: 1,
    totalAmount: 958.00,
    status: 2,
    statusText: '已发货',
    receiverName: '张三',
    receiverPhone: '13800138000',
    receiverAddress: '北京市朝阳区建国路88号',
    remark: '周末请勿打扰',
    createTime: '2024-06-13T15:20:00',
    updateTime: '2024-06-14T09:00:00',
    items: [
      {
        id: 4,
        productId: 3,
        productName: '机械键盘 RGB',
        productImage: 'https://images.unsplash.com/photo-1595225476474-8c977b7d6d56?w=100&h=100&fit=crop',
        price: 699.00,
        quantity: 1,
        subtotal: 699.00
      },
      {
        id: 5,
        productId: 5,
        productName: '便携蓝牙音箱',
        productImage: 'https://images.unsplash.com/photo-1608043152766-9a3a7c03360?w=100&h=100&fit=crop',
        price: 459.00,
        quantity: 1,
        subtotal: 459.00
      }
    ]
  },
  {
    id: 4,
    orderNo: 'ORD20240612001',
    userId: 1,
    totalAmount: 299.00,
    status: 3,
    statusText: '已完成',
    receiverName: '张三',
    receiverPhone: '13800138000',
    receiverAddress: '北京市朝阳区建国路88号',
    remark: '',
    createTime: '2024-06-12T10:00:00',
    updateTime: '2024-06-13T16:00:00',
    items: [
      {
        id: 6,
        productId: 4,
        productName: '游戏鼠标',
        productImage: 'https://images.unsplash.com/photo-1527864550419-6fd9fcb6f914?w=100&h=100&fit=crop',
        price: 299.00,
        quantity: 1,
        subtotal: 299.00
      }
    ]
  }
]

/**
 * 获取当前用户的订单列表
 * @param {string} token - 用户Token
 * @param {number} userId - 用户ID
 * @returns {Promise}
 */
export const getMyOrders = (token, userId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // 模拟Token验证
      if (!token) {
        reject({ success: false, code: 401, message: '请先登录' })
        return
      }

      // 模拟延迟
      console.log('[Order Service] 获取用户订单列表, userId:', userId)

      // 过滤当前用户的订单
      const orders = mockOrders.filter(order => order.userId === userId)

      resolve({
        success: true,
        code: 200,
        message: '查询成功',
        data: orders
      })
    }, 300)
  })
}

/**
 * 获取订单详情
 * @param {string} token - 用户Token
 * @param {number} orderId - 订单ID
 * @returns {Promise}
 */
export const getOrderDetail = (token, orderId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!token) {
        reject({ success: false, code: 401, message: '请先登录' })
        return
      }

      const order = mockOrders.find(o => o.id === orderId)
      if (!order) {
        reject({ success: false, code: 404, message: '订单不存在' })
        return
      }

      resolve({
        success: true,
        code: 200,
        message: '查询成功',
        data: order
      })
    }, 200)
  })
}

export default {
  getMyOrders,
  getOrderDetail
}
