<template>
  <div class="countdown-container">
    <!-- 倒计时显示 -->
    <div v-if="endTime && remainingTime > 0" class="countdown-box">
      <span class="countdown-label">{{ label }}</span>
      <div class="countdown-timer">
        <span class="time-block">{{ days }}</span>
        <span class="time-separator">天</span>
        <span class="time-block">{{ hours }}</span>
        <span class="time-separator">:</span>
        <span class="time-block">{{ minutes }}</span>
        <span class="time-separator">:</span>
        <span class="time-block">{{ seconds }}</span>
      </div>
    </div>
    <!-- 倒计时结束提示 -->
    <div v-else-if="endTime && remainingTime <= 0" class="countdown-ended">
      促销已结束
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted, onUnmounted } from 'vue'

export default {
  name: 'Countdown',
  props: {
    // 倒计时结束时间（时间戳或Date对象）
    endTime: {
      type: [Number, Object],
      default: null
    },
    // 倒计时标签文本
    label: {
      type: String,
      default: '促销倒计时'
    }
  },
  setup(props) {
    // 剩余时间（秒）
    const remainingTime = ref(0)
    
    // 定时器ID
    let timerId = null
    
    // 计算剩余时间的秒数
    const updateRemainingTime = () => {
      if (!props.endTime) return
      
      const end = typeof props.endTime === 'number' 
        ? new Date(props.endTime) 
        : props.endTime
      
      const now = new Date()
      const diff = Math.floor((end.getTime() - now.getTime()) / 1000)
      
      remainingTime.value = Math.max(0, diff)
    }
    
    // 计算天数
    const days = computed(() => {
      const d = Math.floor(remainingTime.value / (24 * 60 * 60))
      return String(d).padStart(2, '0')
    })
    
    // 计算小时数
    const hours = computed(() => {
      const h = Math.floor((remainingTime.value % (24 * 60 * 60)) / (60 * 60))
      return String(h).padStart(2, '0')
    })
    
    // 计算分钟数
    const minutes = computed(() => {
      const m = Math.floor((remainingTime.value % (60 * 60)) / 60)
      return String(m).padStart(2, '0')
    })
    
    // 计算秒数
    const seconds = computed(() => {
      const s = remainingTime.value % 60
      return String(s).padStart(2, '0')
    })
    
    // 组件挂载时启动定时器
    onMounted(() => {
      updateRemainingTime()
      timerId = setInterval(updateRemainingTime, 1000)
    })
    
    // 组件卸载时清除定时器
    onUnmounted(() => {
      if (timerId) {
        clearInterval(timerId)
      }
    })
    
    return {
      remainingTime,
      days,
      hours,
      minutes,
      seconds
    }
  }
}
</script>

<style scoped>
.countdown-container {
  margin: 15px 0;
}

.countdown-box {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 15px 20px;
  border-radius: 8px;
  color: white;
}

.countdown-label {
  display: block;
  font-size: 14px;
  margin-bottom: 10px;
  font-weight: bold;
}

.countdown-timer {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: bold;
}

.time-block {
  background: rgba(255, 255, 255, 0.2);
  padding: 5px 10px;
  border-radius: 5px;
  min-width: 40px;
  text-align: center;
}

.time-separator {
  margin: 0 5px;
  font-size: 20px;
}

.countdown-ended {
  background-color: #d9d9d9;
  padding: 15px 20px;
  border-radius: 8px;
  color: #666;
  text-align: center;
  font-weight: bold;
}
</style>
