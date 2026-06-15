<template>
  <div>
    <!-- 页面标题区域 -->
    <div class="page-header">
      <h1>商品列表</h1>
      <p class="subtitle">精选数码产品，品质保证</p>
    </div>
    
    <!-- 筛选区域 -->
    <div class="filter-section">
      <div class="filter-card">
        <label>分类筛选：</label>
        <select 
          v-model="selectedCategory" 
          class="filter-select"
          @change="handleFilterChange"
        >
          <option value="全部">全部商品</option>
          <option v-for="category in categories" :key="category" :value="category">
            {{ category }}
          </option>
        </select>
      </div>
      
      <!-- 加载状态 -->
      <div v-if="loading" class="loading-overlay">
        <div class="spinner"></div>
        <span>加载中...</span>
      </div>
    </div>
    
    <!-- 商品网格布局 -->
    <div v-if="!loading && products.length > 0" class="products-grid">
      <div v-for="product in products" :key="product.id" class="product-card">
        <!-- 商品图片 -->
        <div class="product-image-wrapper">
          <img :src="product.image" :alt="product.name" class="product-image">
          <!-- 促销标签 -->
          <div v-if="product.promotion" class="promotion-badge">
            {{ getPromotionText(product.promotion) }}
          </div>
        </div>
        
        <!-- 商品信息 -->
        <div class="product-info">
          <h3 class="product-name">{{ product.name }}</h3>
          <span class="product-category">{{ product.category }}</span>
          <p class="product-desc">{{ product.description }}</p>
          
          <!-- 价格区域 -->
          <div class="price-section">
            <span class="product-price">¥{{ product.price.toFixed(2) }}</span>
            <span v-if="product.promotion && product.promotion.type === 'discount'" class="original-price">
              ¥{{ (product.price / (product.promotion.discount / 10)).toFixed(2) }}
            </span>
          </div>
          
          <!-- 操作按钮 -->
          <div class="product-actions">
            <router-link :to="'/product/' + product.id" class="btn-detail">
              查看详情
            </router-link>
            <button @click="addToCart(product)" class="btn-add-cart">
              加入购物车
            </button>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 空状态 -->
    <div v-if="!loading && products.length === 0" class="empty-state">
      <div class="empty-icon">📦</div>
      <p>暂无商品</p>
    </div>
    
    <!-- 分页区域 -->
    <div v-if="!loading && pageInfo.totalPages > 1" class="pagination">
      <button 
        @click="changePage(pageInfo.currentPage - 1)"
        :disabled="pageInfo.currentPage === 1"
        class="page-btn"
      >
        上一页
      </button>
      
      <span class="page-info">
        第 {{ pageInfo.currentPage }} / {{ pageInfo.totalPages }} 页
      </span>
      
      <button 
        @click="changePage(pageInfo.currentPage + 1)"
        :disabled="pageInfo.currentPage === pageInfo.totalPages"
        class="page-btn"
      >
        下一页
      </button>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, computed } from 'vue'
import { getProducts, getCategories } from '../services/productService'
import { useCartStore } from '../stores/cart'

export default {
  name: 'ProductList',
  setup() {
    const cartStore = useCartStore()
    
    // 响应式数据
    const products = ref([])
    const categories = ref([])
    const selectedCategory = ref('全部')
    const currentPage = ref(1)
    const loading = ref(false)
    const pageInfo = ref({})
    
    /**
     * 加载商品列表
     */
    const loadProducts = async () => {
      loading.value = true
      try {
        const result = await getProducts(currentPage.value, 4, selectedCategory.value)
        if (result.success) {
          products.value = result.data
          pageInfo.value = result.pageInfo
        }
      } catch (error) {
        console.error('加载商品失败:', error)
      } finally {
        loading.value = false
      }
    }
    
    /**
     * 加载分类列表
     */
    const loadCategories = async () => {
      const result = await getCategories()
      if (result.success) {
        categories.value = result.data
      }
    }
    
    /**
     * 处理分类筛选变化
     */
    const handleFilterChange = () => {
      currentPage.value = 1
      loadProducts()
    }
    
    /**
     * 切换页码
     */
    const changePage = (page) => {
      currentPage.value = page
      loadProducts()
    }
    
    /**
     * 获取促销文本
     */
    const getPromotionText = (promotion) => {
      switch (promotion.type) {
        case 'discount': return `${promotion.discount}折`
        case 'reduce': return `满减${promotion.discount}元`
        case 'flash': return '限时秒杀'
        case 'gift': return '买一送一'
        default: return ''
      }
    }
    
    /**
     * 添加到购物车
     */
    const addToCart = (product) => {
      cartStore.addItem(product)
      alert('已添加到购物车！')
    }
    
    // 组件挂载时加载数据
    onMounted(() => {
      loadCategories()
      loadProducts()
    })
    
    return {
      products,
      categories,
      selectedCategory,
      currentPage,
      loading,
      pageInfo,
      handleFilterChange,
      changePage,
      getPromotionText,
      addToCart
    }
  }
}
</script>

<style scoped>
/* 页面标题 */
.page-header {
  text-align: center;
  margin-bottom: 30px;
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 15px;
  color: white;
}

.page-header h1 {
  font-size: 28px;
  margin-bottom: 8px;
}

.subtitle {
  font-size: 14px;
  opacity: 0.9;
}

/* 筛选区域 */
.filter-section {
  margin-bottom: 25px;
}

.filter-card {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px 20px;
  background: white;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.filter-select {
  padding: 8px 15px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: border-color 0.3s;
}

.filter-select:focus {
  border-color: #667eea;
  outline: none;
}

/* 加载状态 */
.loading-overlay {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 20px;
}

.spinner {
  width: 30px;
  height: 30px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* 商品网格 */
.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 25px;
}

/* 商品卡片 */
.product-card {
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  transition: transform 0.3s, box-shadow 0.3s;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}

/* 商品图片 */
.product-image-wrapper {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.product-card:hover .product-image {
  transform: scale(1.05);
}

.promotion-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 5px 12px;
  background: linear-gradient(135deg, #ff6b6b, #ee5a24);
  color: white;
  font-size: 12px;
  font-weight: bold;
  border-radius: 20px;
}

/* 商品信息 */
.product-info {
  padding: 20px;
}

.product-name {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.product-category {
  display: inline-block;
  padding: 3px 10px;
  background: #f0f0f0;
  color: #666;
  font-size: 12px;
  border-radius: 5px;
  margin-bottom: 10px;
}

.product-desc {
  font-size: 13px;
  color: #888;
  line-height: 1.5;
  margin-bottom: 15px;
}

/* 价格区域 */
.price-section {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
}

.product-price {
  font-size: 22px;
  font-weight: bold;
  color: #e74c3c;
}

.original-price {
  font-size: 14px;
  color: #999;
  text-decoration: line-through;
}

/* 操作按钮 */
.product-actions {
  display: flex;
  gap: 10px;
}

.btn-detail {
  padding: 10px 20px;
  background: #f8f9fa;
  color: #333;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.3s;
  text-decoration: none;
  text-align: center;
}

.btn-detail:hover {
  background: #e9ecef;
}

.btn-add-cart {
  padding: 10px 20px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: opacity 0.3s;
}

.btn-add-cart:hover {
  opacity: 0.9;
}

/* 空状态 */
.empty-state {
  text-align: center;
  padding: 60px 20px;
}

.empty-icon {
  font-size: 60px;
  margin-bottom: 20px;
}

/* 分页 */
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-top: 30px;
  padding: 20px;
}

.page-btn {
  padding: 10px 25px;
  background: white;
  border: 2px solid #667eea;
  color: #667eea;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.page-btn:hover:not(:disabled) {
  background: #667eea;
  color: white;
}

.page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.page-info {
  font-size: 14px;
  color: #666;
}
</style>