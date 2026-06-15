# Vue 3 电商平台前端项目

## 项目简介

这是一个基于 Vue 3 + Pinia 的电商平台前端项目，实现了商品展示、购物车管理、订单处理等功能。

## 技术栈

- **Vue 3**: 渐进式JavaScript框架
- **Vite**: 新一代前端构建工具
- **Vue Router**: Vue官方路由管理器
- **Pinia**: Vue状态管理库（轻量级）
- **Bootstrap 4**: 前端UI框架
- **Axios**: HTTP请求库

## 项目结构

```
vue-ecommerce/
├── index.html              # HTML入口文件
├── package.json            # 项目配置文件
├── vite.config.js          # Vite配置文件
└── src/
    ├── main.js             # Vue应用入口
    ├── App.vue             # 根组件
    ├── router.js           # 路由配置
    ├── stores/
    │   └── cart.js         # 购物车状态管理（Pinia）
    └── views/
        ├── ProductList.vue    # 商品列表页
        ├── ProductDetail.vue  # 商品详情页
        ├── Cart.vue           # 购物车页面
        ├── OrderSuccess.vue   # 下单成功页面
        └── NotFound.vue       # 404页面
```

## 主要功能

### 1. 页面跳转功能

#### 404页面跳转
- 当用户访问不存在的页面时，自动跳转到404页面
- 404页面提供了"返回首页"和"查看购物车"按钮
- 路由配置：`:pathMatch(.*)*` 捕获所有未匹配的路由

#### 下单成功跳转
- 用户完成结算后，自动跳转到下单成功页面
- 显示订单编号、下单时间等订单信息
- 提供"继续购物"和"查看购物车"选项

### 2. Pinia购物车状态管理

#### 配置购物车全局状态
```javascript
// stores/cart.js
import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])  // 购物车商品列表
  
  // 计算属性
  const totalCount = computed(() => items.value.reduce(...))
  const totalPrice = computed(() => items.value.reduce(...))
  
  return { items, totalCount, totalPrice }
})
```

#### 购物车基本功能

1. **添加商品到购物车**
   ```javascript
   cartStore.addToCart(product, quantity)
   ```

2. **从购物车删除商品**
   ```javascript
   cartStore.removeFromCart(productId)
   ```

3. **清空购物车**
   ```javascript
   cartStore.clearCart()
   ```

4. **计算总价**
   ```javascript
   cartStore.totalPrice  // 自动计算
   ```

### 3. 购物车页面功能

- 显示购物车中的所有商品
- 支持修改商品数量
- 实时计算商品总价和总数量
- **清空购物车按钮**：一键清空所有商品
- 去结算功能：清空购物车并跳转到下单成功页面

## 安装和运行

### 1. 安装依赖

```bash
cd D:\vue-ecommerce
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

项目将在 http://localhost:3000 启动

### 3. 构建生产版本

```bash
npm run build
```

### 4. 预览生产版本

```bash
npm run preview
```

## 路由说明

| 路径 | 组件 | 说明 |
|------|------|------|
| `/` | ProductList | 商品列表页面 |
| `/product/:id` | ProductDetail | 商品详情页面 |
| `/cart` | Cart | 购物车页面 |
| `/order-success` | OrderSuccess | 下单成功页面 |
| `/:pathMatch(.*)*` | NotFound | 404页面 |

## 核心代码说明

### 1. Pinia Store定义

```javascript
// stores/cart.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])
  
  const totalCount = computed(() => 
    items.value.reduce((sum, item) => sum + item.quantity, 0)
  )
  
  const totalPrice = computed(() => 
    items.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  )
  
  const addToCart = (product, quantity = 1) => {
    const existingItem = items.value.find(item => item.id === product.id)
    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      items.value.push({ ...product, quantity })
    }
  }
  
  const removeFromCart = (productId) => {
    items.value = items.value.filter(item => item.id !== productId)
  }
  
  const clearCart = () => {
    items.value = []
  }
  
  return { items, totalCount, totalPrice, addToCart, removeFromCart, clearCart }
})
```

### 2. 路由配置（包含404和下单成功页面）

```javascript
// router.js
const routes = [
  { path: '/', name: 'ProductList', component: ProductList },
  { path: '/product/:id', name: 'ProductDetail', component: ProductDetail },
  { path: '/cart', name: 'Cart', component: Cart },
  { path: '/order-success', name: 'OrderSuccess', component: OrderSuccess },
  { 
    path: '/:pathMatch(.*)*', 
    name: 'NotFound', 
    component: NotFound 
  }
]
```

### 3. 清空购物车功能

```vue
<!-- Cart.vue -->
<template>
  <button @click="handleClearCart" class="btn btn-outline-danger">
    清空购物车
  </button>
</template>

<script>
const handleClearCart = () => {
  showClearConfirm.value = true
}

const confirmClearCart = () => {
  cartStore.clearCart()
  showClearConfirm.value = false
}
</script>
```

## 注意事项

1. **确保安装Node.js**：项目需要Node.js环境（建议v14+）
2. **依赖安装**：首次运行前需要执行 `npm install`
3. **端口占用**：如果3000端口被占用，可在 `vite.config.js` 中修改
4. **数据持久化**：购物车数据保存在localStorage中，刷新页面不会丢失

## 常见问题

### Q: 页面显示404错误
A: 检查URL是否正确，或确认是否在路由配置中定义了相应路径

### Q: 购物车数据丢失
A: 检查浏览器是否禁用了localStorage，或尝试清除浏览器缓存

### Q: 无法添加商品到购物车
A: 确认Pinia是否正确安装和配置

## 项目截图

（可根据需要添加项目截图）

## 许可证

MIT License
