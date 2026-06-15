<template>
  <div>
    <!-- 页面标题 -->
    <h1 class="mb-4">我的订单</h1>
    
    <!-- 未登录提示 -->
    <div v-if="!isLoggedIn" class="alert alert-warning">
      <strong>提示：</strong>您还未登录，请先 <router-link to="/login">登录</router-link> 查看订单
    </div>
    
    <!-- 加载状态 -->
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="sr-only">加载中...</span>
      </div>
      <p class="mt-2">加载订单中...</p>
    </div>
    
    <!-- 订单列表 -->
    <div v-else-if="isLoggedIn && orders.length > 0">
      <!-- 订单统计 -->
      <div class="order-stats mb-4">
        <div class="row">
          <div class="col-md-3">
            <div class="stat-card">
              <div class="stat-value">{{ orders.length }}</div>
              <div class="stat-label">全部订单</div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="stat-card">
              <div class="stat-value">{{ pendingCount }}</div>
              <div class="stat-label">待支付</div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="stat-card">
              <div class="stat-value">{{ shippedCount }}</div>
              <div class="stat-label">已发货</div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="stat-card">
              <div class="stat-value">{{ completedCount }}</div>
              <div class="stat-label">已完成</div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 订单列表 -->
      <div v-for="order in orders" :key="order.id" class="order-card mb-4">
        <!-- 订单头部 -->
        <div class="order-header">
          <div class="row">
            <div class="col-md-4">
              <strong>订单号：</strong>{{ order.orderNo }}
            </div>
            <div class="col-md-4">
              <strong>下单时间：</strong>{{ formatDate(order.createTime) }}
            </div>
            <div class="col-md-4 text-right">
              <span class="status-badge" :class="'status-' + order.status">
                {{ order.statusText }}
              </span>
            </div>
          </div>
        </div>
        
        <!-- 订单商品 -->
        <div class="order-items">
          <div v-for="item in order.items" :key="item.id" class="order-item">
            <img :src="item.productImage" :alt="item.productName" class="item-image">
            <div class="item-info">
              <div class="item-name">{{ item.productName }}</div>
              <div class="item-price">¥{{ item.price.toFixed(2) }} × {{ item.quantity }}</div>
            </div>
            <div class="item-subtotal">
              小计：¥{{ item.subtotal.toFixed(2) }}
            </div>
          </div>
        </div>
        
        <!-- 订单底部 -->
        <div class="order-footer">
          <div class="row align-items-center">
            <div class="col-md-6">
              <small class="text-muted">
                收货人：{{ order.receiverName }} | 
                电话：{{ order.receiverPhone }} | 
                地址：{{ order.receiverAddress }}
              </small>
            </div>
            <div class="col-md-6 text-right">
              <strong class="total-amount">实付款：¥{{ order.totalAmount.toFixed(2) }}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 空状态 -->
    <div v-else-if="isLoggedIn && orders.length === 0" class="empty-state">
      <div class="alert alert-info text-center">
        <h4>暂无订单</h4>
        <p>快去 <router-link to="/">购物</router-link> 吧！</p>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useUserStore } from '../stores/user'
import { getMyOrders } from '../services/orderService'

export default {
  name: 'OrderList',
  setup() {
    const userStore = useUserStore()
    
    // 响应式数据
    const orders = ref([])
    const loading = ref(false)
    
    // 计算属性
    const isLoggedIn = computed(() => userStore.isLoggedIn)
    const pendingCount = computed(() => orders.value.filter(o => o.status === 0).length)
    const shippedCount = computed(() => orders.value.filter(o => o.status === 2).length)
    const completedCount = computed(() => orders.value.filter(o => o.status === 3).length)
    
    /**
     * 加载订单列表
     */
    const loadOrders = async () => {
      if (!userStore.isLoggedIn || !userStore.token) {
        return
      }
      
      loading.value = true
      try {
        const result = await getMyOrders(userStore.token, userStore.userId)
        if (result.success) {
          orders.value = result.data
        }
      } catch (error) {
        console.error('加载订单失败:', error)
      } finally {
        loading.value = false
      }
    }
    
    /**
     * 格式化日期
     */
    const formatDate = (dateStr) => {
      const date = new Date(dateStr)
      return date.toLocaleString('zh-CN')
    }
    
    // 组件挂载时加载订单
    onMounted(() => {
      loadOrders()
    })
    
    return {
      orders,
      loading,
      isLoggedIn,
      pendingCount,
      shippedCount,
      completedCount,
      formatDate
    }
  }
}
</script>

<style scoped>
.order-stats {
  margin-top: 20px;
}

.stat-card {
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.stat-value {
  font-size: 32px;
  font-weight: bold;
  color: #007bff;
}

.stat-label {
  font-size: 14px;
  color: #666;
  margin-top: 5px;
}

.order-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  background: white;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.order-header {
  background: #f8f9fa;
  padding: 15px 20px;
  border-bottom: 1px solid #eee;
}

.order-items {
  padding: 15px 20px;
}

.order-item {
  display: flex;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #f0f0f0;
}

.order-item:last-child {
  border-bottom: none;
}

.item-image {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
  margin-right: 15px;
}

.item-info {
  flex: 1;
}

.item-name {
  font-weight: 500;
  margin-bottom: 5px;
}

.item-price {
  color: #666;
  font-size: 14px;
}

.item-subtotal {
  font-weight: bold;
  color: #dc3545;
}

.order-footer {
  background: #f8f9fa;
  padding: 15px 20px;
  border-top: 1px solid #eee;
}

.total-amount {
  font-size: 20px;
  color: #dc3545;
}

.status-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: bold;
}

.status-0 {
  background: #fff3cd;
  color: #856404;
}

.status-1 {
  background: #d4edda;
  color: #155724;
}

.status-2 {
  background: #cce5ff;
  color: #004085;
}

.status-3 {
  background: #d1d1d1;
  color: #333;
}

.empty-state {
  text-align: center;
  padding: 60px 0;
}

.empty-state h4 {
  margin-bottom: 15px;
}
</style>
