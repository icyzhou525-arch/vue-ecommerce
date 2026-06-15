/**
 * Vue Router配置
 * 定义应用的所有路由规则
 */
import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from './stores/user'

// 路由配置
const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('./views/ProductList.vue')
  },
  {
    path: '/product/:id',
    name: 'ProductDetail',
    component: () => import('./views/ProductDetail.vue')
  },
  {
    path: '/cart',
    name: 'Cart',
    component: () => import('./views/Cart.vue')
  },
  {
    path: '/order-success',
    name: 'OrderSuccess',
    component: () => import('./views/OrderSuccess.vue')
  },
  {
    path: '/orders',
    name: 'OrderList',
    component: () => import('./views/OrderList.vue'),
    meta: { requiresAuth: true } // 需要登录才能访问
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('./views/Login.vue')
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('./views/NotFound.vue')
  }
]

// 创建路由实例
const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫：验证登录状态
router.beforeEach((to, from, next) => {
  const userStore = useUserStore()

  // 如果目标路由需要登录
  if (to.meta.requiresAuth) {
    // 检查是否已登录
    if (!userStore.isLoggedIn || !userStore.token) {
      // 未登录，跳转到登录页面
      alert('请先登录！')
      next({ name: 'Login', query: { redirect: to.fullPath } })
    } else {
      // 已登录，允许访问
      next()
    }
  } else {
    // 不需要登录的页面，直接访问
    next()
  }
})

export default router