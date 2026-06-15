<template>
  <div class="text-center">
    <!-- 404错误图标 -->
    <div class="error-404 mb-4">
      <h1 class="display-1 font-weight-bold text-primary">404</h1>
    </div>
    
    <!-- 错误信息 -->
    <h2 class="mb-3">页面未找到</h2>
    <p class="lead text-muted mb-4">
      抱歉，您访问的页面不存在或已被删除
    </p>
    
    <!-- 操作按钮 -->
    <div class="mb-4">
      <router-link to="/" class="btn btn-primary btn-lg mr-2">
        返回首页
      </router-link>
      <router-link to="/cart" class="btn btn-outline-primary btn-lg">
        查看购物车
      </router-link>
    </div>
    
    <!-- 提示信息 -->
    <div class="alert alert-secondary mx-auto" style="max-width: 500px;">
      <small>
        <strong>可能的原因：</strong>
        <br>
        1. URL地址输入错误
        <br>
        2. 页面已被删除或移动
        <br>
        3. 链接已过期
        <br>
        4. 请检查URL是否正确
      </small>
    </div>
  </div>
</template>

<script>
export default {
  name: 'NotFound'
}
</script>

<style scoped>
.error-404 {
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-20px);
  }
  60% {
    transform: translateY(-10px);
  }
}
</style>
