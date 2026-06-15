<template>
  <div>
    <!-- 返回按钮 -->
    <router-link to="/" class="btn btn-outline-secondary mb-3">
      &larr; 返回商品列表
    </router-link>
    
    <!-- 加载状态 -->
    <div v-if="loading" class="loading-center">
      <div class="spinner-border text-primary" role="status">
        <span class="sr-only">加载中...</span>
      </div>
      <span class="ml-2">加载中...</span>
    </div>
    
    <!-- 商品详情卡片 -->
    <div v-else-if="product" class="card">
      <div class="row no-gutters">
        <!-- 商品图片 -->
        <div class="col-md-6">
          <img :src="product.image" class="card-img" :alt="product.name">
        </div>
        
        <!-- 商品信息 -->
        <div class="col-md-6">
          <div class="card-body">
            <!-- 商品名称 -->
            <h2 class="card-title">{{ product.name }}</h2>
            
            <!-- 商品价格 -->
            <p class="h3 text-danger mb-2">
              ¥{{ product.price.toFixed(2) }}
            </p>
            
            <!-- 商品分类 -->
            <span class="badge badge-secondary">{{ product.category }}</span>
            
            <!-- 促销标签 -->
            <PromotionTag :promotion-info="product.promotion" />
            
            <!-- 倒计时 -->
            <Countdown 
              :end-time="product.promotionEndTime" 
              label="促销倒计时"
            />
            
            <!-- 商品描述 -->
            <p class="card-text mt-3">{{ product.description }}</p>
            
            <!-- 商品库存 -->
            <p class="text-muted">
              <small>库存：{{ product.stock }} 件</small>
            </p>
            
            <!-- 数量选择 -->
            <div class="form-group">
              <label for="quantity">购买数量：</label>
              <div class="input-group mb-3" style="max-width: 150px;">
                <div class="input-group-prepend">
                  <button @click="decreaseQuantity" class="btn btn-outline-secondary">-</button>
                </div>
                <input type="number" id="quantity" v-model.number="quantity" 
                       class="form-control text-center" min="1" :max="product.stock">
                <div class="input-group-append">
                  <button @click="increaseQuantity" class="btn btn-outline-secondary">+</button>
                </div>
              </div>
            </div>
            
            <!-- 操作按钮 -->
            <button @click="handleAddToCart" class="btn btn-primary btn-lg btn-block">
              加入购物车
            </button>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 未找到商品提示 -->
    <div v-else class="alert alert-warning">
      未找到该商品
    </div>
    
    <!-- 添加成功提示 -->
    <div v-if="showSuccess" class="alert alert-success alert-dismissible fade show" role="alert">
      <strong>成功！</strong> 商品已添加到购物车
      <button type="button" class="close" @click="showSuccess = false">
        <span>&times;</span>
      </button>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { getProductById } from '../services/productService'
import PromotionTag from '../components/PromotionTag.vue'
import Countdown from '../components/Countdown.vue'

export default {
  name: 'ProductDetail',
  components: {
    PromotionTag,
    Countdown
  },
  setup() {
    const route = useRoute()
    const cartStore = useCartStore()
    
    // 获取商品ID
    const productId = parseInt(route.params.id)
    
    // 响应式数据
    const product = ref(null)
    const quantity = ref(1)
    const showSuccess = ref(false)
    const loading = ref(false)
    
    /**
     * 加载商品详情
     */
    const loadProduct = async () => {
      loading.value = true
      try {
        const result = await getProductById(productId)
        if (result.success) {
          product.value = result.data
          quantity.value = 1 // 重置数量
        }
      } catch (error) {
        console.error('加载商品详情失败:', error)
        product.value = null
      } finally {
        loading.value = false
      }
    }
    
    /**
     * 增加数量
     */
    const increaseQuantity = () => {
      if (product.value && quantity.value < product.value.stock) {
        quantity.value++
      }
    }
    
    /**
     * 减少数量
     */
    const decreaseQuantity = () => {
      if (quantity.value > 1) {
        quantity.value--
      }
    }
    
    /**
     * 添加到购物车
     */
    const handleAddToCart = () => {
      if (product.value) {
        cartStore.addToCart(product.value, quantity.value)
        showSuccess.value = true
        setTimeout(() => {
          showSuccess.value = false
        }, 3000)
      }
    }
    
    // 组件挂载时加载商品详情
    onMounted(() => {
      loadProduct()
    })
    
    return {
      product,
      quantity,
      showSuccess,
      loading,
      increaseQuantity,
      decreaseQuantity,
      handleAddToCart
    }
  }
}
</script>

<style scoped>
.card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@media (max-width: 768px) {
  .card-img {
    height: 300px;
  }
}

.loading-center {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 100px 0;
}
</style>
