<template>
  <div class="text-center">
    <!-- 成功图标 -->
    <div class="mb-4">
      <svg class="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
        <circle class="checkmark__circle" cx="26" cy="26" r="25" fill="none"/>
        <path class="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
      </svg>
    </div>
    
    <!-- 成功信息 -->
    <h1 class="display-4 text-success mb-3">下单成功！</h1>
    <p class="lead mb-4">感谢您的购买，您的订单已成功提交</p>
    
    <!-- 订单信息卡片 -->
    <div class="card mx-auto mb-4" style="max-width: 500px;">
      <div class="card-body">
        <h5 class="card-title">订单信息</h5>
        <div class="text-left">
          <p class="mb-2">
            <strong>订单编号：</strong>
            <span class="text-muted">{{ orderNumber }}</span>
          </p>
          <p class="mb-2">
            <strong>下单时间：</strong>
            <span class="text-muted">{{ orderTime }}</span>
          </p>
          <p class="mb-0">
            <strong>订单状态：</strong>
            <span class="badge badge-success">已支付</span>
          </p>
        </div>
      </div>
    </div>
    
    <!-- 操作按钮 -->
    <div class="mb-4">
      <router-link to="/" class="btn btn-primary btn-lg mr-2">
        继续购物
      </router-link>
      <router-link to="/cart" class="btn btn-outline-primary btn-lg">
        查看购物车
      </router-link>
    </div>
    
    <!-- 提示信息 -->
    <div class="alert alert-info mx-auto" style="max-width: 500px;">
      <small>
        <strong>温馨提示：</strong>
        <br>
        1. 您的订单已确认，我们将尽快为您发货
        <br>
        2. 您可以在"我的订单"中查看订单状态
        <br>
        3. 如有疑问，请联系客服
      </small>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'

export default {
  name: 'OrderSuccess',
  setup() {
    // 订单编号
    const orderNumber = ref('')
    
    // 下单时间
    const orderTime = ref('')
    
    // 生成随机订单编号
    const generateOrderNumber = () => {
      const timestamp = Date.now()
      const random = Math.floor(Math.random() * 10000)
      return `ORD${timestamp}${random}`
    }
    
    // 格式化当前时间
    const formatTime = () => {
      const now = new Date()
      const year = now.getFullYear()
      const month = String(now.getMonth() + 1).padStart(2, '0')
      const day = String(now.getDate()).padStart(2, '0')
      const hours = String(now.getHours()).padStart(2, '0')
      const minutes = String(now.getMinutes()).padStart(2, '0')
      const seconds = String(now.getSeconds()).padStart(2, '0')
      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
    }
    
    // 组件挂载时初始化数据
    onMounted(() => {
      orderNumber.value = generateOrderNumber()
      orderTime.value = formatTime()
    })
    
    return {
      orderNumber,
      orderTime
    }
  }
}
</script>

<style scoped>
/* 成功图标动画样式 */
.checkmark {
  width: 100px;
  height: 100px;
  margin: 0 auto;
}

.checkmark__circle {
  stroke-dasharray: 166;
  stroke-dashoffset: 166;
  stroke-width: 2;
  stroke-miterlimit: 10;
  stroke: #28a745;
  fill: none;
  animation: stroke 0.6s cubic-bezier(0.65, 0, 0.45, 1) forwards;
}

.checkmark__check {
  transform-origin: 50% 50%;
  stroke-dasharray: 48;
  stroke-dashoffset: 48;
  stroke-width: 3;
  stroke: #28a745;
  animation: stroke 0.3s cubic-bezier(0.65, 0, 0.45, 1) 0.4s forwards;
}

@keyframes stroke {
  100% {
    stroke-dashoffset: 0;
  }
}

/* 成功图标缩放动画 */
.checkmark {
  animation: scale 0.3s ease-in-out 0.9s both;
}

@keyframes scale {
  0%, 100% {
    transform: none;
  }
  50% {
    transform: scale3d(1.1, 1.1, 1);
  }
}
</style>
