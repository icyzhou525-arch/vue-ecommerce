<template>
  <div>
    <!-- 页面标题 -->
    <h1 class="mb-4">购物车</h1>
    
    <!-- 购物车为空时显示 -->
    <div v-if="cartStore.items.length === 0" class="alert alert-info text-center">
      <h4>购物车是空的</h4>
      <router-link to="/" class="btn btn-primary mt-3">
        去购物
      </router-link>
    </div>
    
    <!-- 购物车有商品时显示 -->
    <div v-else>
      <!-- 购物车商品列表 -->
      <div class="card mb-3">
        <div class="card-header bg-primary text-white">
          <div class="row">
            <div class="col-md-4">商品</div>
            <div class="col-md-2">单价</div>
            <div class="col-md-2">数量</div>
            <div class="col-md-2">小计</div>
            <div class="col-md-2 text-center">操作</div>
          </div>
        </div>
        
        <ul class="list-group list-group-flush">
          <!-- 购物车商品项 -->
          <li v-for="item in cartStore.items" :key="item.id" class="list-group-item">
            <div class="row align-items-center">
              <!-- 商品信息 -->
              <div class="col-md-4">
                <div class="media">
                  <img :src="item.image" class="mr-3" style="width: 60px; height: 60px; object-fit: cover;" :alt="item.name">
                  <div class="media-body">
                    <h6 class="mt-0">{{ item.name }}</h6>
                  </div>
                </div>
              </div>
              
              <!-- 单价 -->
              <div class="col-md-2">
                ¥{{ item.price.toFixed(2) }}
              </div>
              
              <!-- 数量控制 -->
              <div class="col-md-2">
                <div class="input-group input-group-sm" style="max-width: 120px;">
                  <div class="input-group-prepend">
                    <button @click="decreaseQuantity(item)" class="btn btn-outline-secondary">-</button>
                  </div>
                  <input type="number" v-model.number="item.quantity" 
                         class="form-control text-center" min="1" @change="updateQuantity(item)">
                  <div class="input-group-append">
                    <button @click="increaseQuantity(item)" class="btn btn-outline-secondary">+</button>
                  </div>
                </div>
              </div>
              
              <!-- 小计 -->
              <div class="col-md-2 text-danger font-weight-bold">
                ¥{{ (item.price * item.quantity).toFixed(2) }}
              </div>
              
              <!-- 操作按钮 -->
              <div class="col-md-2 text-center">
                <button @click="handleRemove(item.id)" class="btn btn-outline-danger btn-sm">
                  删除
                </button>
              </div>
            </div>
          </li>
        </ul>
      </div>
      
      <!-- 购物车底部操作栏 -->
      <div class="card">
        <div class="card-body">
          <div class="row">
            <!-- 清空购物车按钮 -->
            <div class="col-md-6">
              <button @click="handleClearCart" class="btn btn-outline-danger">
                清空购物车
              </button>
            </div>
            
            <!-- 价格汇总 -->
            <div class="col-md-6 text-right">
              <div class="mb-2">
                <span class="text-muted">商品总数：</span>
                <strong>{{ cartStore.totalCount }} 件</strong>
              </div>
              <div class="mb-3">
                <span class="text-muted">总价：</span>
                <span class="h3 text-danger">¥{{ cartStore.totalPrice.toFixed(2) }}</span>
              </div>
              
              <!-- 结算按钮 -->
              <button @click="handleCheckout" class="btn btn-primary btn-lg">
                去结算
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 清空确认对话框 -->
    <div v-if="showClearConfirm" class="modal d-block" tabindex="-1" style="background-color: rgba(0,0,0,0.5);">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">确认清空</h5>
            <button type="button" class="close" @click="showClearConfirm = false">
              <span>&times;</span>
            </button>
          </div>
          <div class="modal-body">
            <p>确定要清空购物车吗？此操作不可恢复。</p>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="showClearConfirm = false">
              取消
            </button>
            <button type="button" class="btn btn-danger" @click="confirmClearCart">
              确定清空
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'

export default {
  name: 'Cart',
  setup() {
    const router = useRouter()
    const cartStore = useCartStore()
    
    // 控制清空确认对话框显示
    const showClearConfirm = ref(false)
    
    /**
     * 增加商品数量
     * @param {Object} item - 购物车商品项
     */
    const increaseQuantity = (item) => {
      cartStore.updateQuantity(item.id, item.quantity + 1)
    }
    
    /**
     * 减少商品数量
     * @param {Object} item - 购物车商品项
     */
    const decreaseQuantity = (item) => {
      if (item.quantity > 1) {
        cartStore.updateQuantity(item.id, item.quantity - 1)
      }
    }
    
    /**
     * 更新商品数量
     * @param {Object} item - 购物车商品项
     */
    const updateQuantity = (item) => {
      if (item.quantity < 1) {
        item.quantity = 1
      }
      cartStore.updateQuantity(item.id, item.quantity)
    }
    
    /**
     * 删除单个商品
     * @param {number} productId - 商品ID
     */
    const handleRemove = (productId) => {
      cartStore.removeFromCart(productId)
    }
    
    /**
     * 显示清空购物车确认对话框
     */
    const handleClearCart = () => {
      showClearConfirm.value = true
    }
    
    /**
     * 确认清空购物车
     */
    const confirmClearCart = () => {
      cartStore.clearCart()
      showClearConfirm.value = false
    }
    
    /**
     * 去结算
     * 清空购物车并跳转到下单成功页面
     */
    const handleCheckout = () => {
      // 清空购物车
      cartStore.clearCart()
      // 跳转到下单成功页面
      router.push('/order-success')
    }
    
    return {
      cartStore,
      showClearConfirm,
      increaseQuantity,
      decreaseQuantity,
      updateQuantity,
      handleRemove,
      handleClearCart,
      confirmClearCart,
      handleCheckout
    }
  }
}
</script>

<style scoped>
.list-group-item {
  padding: 1rem;
}

.media img {
  border-radius: 5px;
}

.input-group-sm input {
  font-size: 14px;
}
</style>
