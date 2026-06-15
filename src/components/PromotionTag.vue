<template>
  <div class="promotion-tag-container">
    <!-- 促销标签 -->
    <span v-if="promotionText" class="promotion-tag" :class="promotionClass">
      {{ promotionText }}
    </span>
  </div>
</template>

<script>
export default {
  name: 'PromotionTag',
  props: {
    // 促销信息
    promotionInfo: {
      type: Object,
      default: null
    }
  },
  computed: {
    // 根据促销类型获取标签文本
    promotionText() {
      if (!this.promotionInfo) return ''
      
      const type = this.promotionInfo.type
      const discount = this.promotionInfo.discount
      
      switch (type) {
        case 'discount':
          return `限时折扣 ${discount}折`
        case 'reduce':
          return `满减优惠`
        case 'gift':
          return `赠品`
        case 'flash':
          return `秒杀`
        default:
          return ''
      }
    },
    // 根据促销类型获取标签样式
    promotionClass() {
      if (!this.promotionInfo) return ''
      
      const type = this.promotionInfo.type
      
      switch (type) {
        case 'discount':
          return 'tag-danger'
        case 'reduce':
          return 'tag-success'
        case 'gift':
          return 'tag-warning'
        case 'flash':
          return 'tag-primary'
        default:
          return ''
      }
    }
  }
}
</script>

<style scoped>
.promotion-tag-container {
  margin: 10px 0;
}

.promotion-tag {
  display: inline-block;
  padding: 5px 12px;
  border-radius: 15px;
  font-size: 14px;
  font-weight: bold;
  margin-right: 8px;
  margin-bottom: 8px;
}

.tag-danger {
  background-color: #ff4d4f;
  color: white;
}

.tag-success {
  background-color: #52c41a;
  color: white;
}

.tag-warning {
  background-color: #faad14;
  color: white;
}

.tag-primary {
  background-color: #1890ff;
  color: white;
}
</style>
