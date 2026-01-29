<template>
  <Transition name="fade">
    <div v-if="visible" class="alert-overlay" @click="close">
      <div class="alert-box" @click.stop>
        <div class="alert-icon" :class="type">
          <svg v-if="type === 'error'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
          <svg v-else-if="type === 'success'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        
        <div class="alert-content">
          <h3 class="alert-title">{{ title }}</h3>
          <p class="alert-message">{{ message }}</p>
        </div>
        
        <button @click="close" class="alert-close">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  title: {
    type: String,
    default: 'Atención'
  },
  message: {
    type: String,
    required: true
  },
  type: {
    type: String,
    default: 'error', // 'error' | 'success' | 'info'
    validator: (value) => ['error', 'success', 'info'].includes(value)
  },
  duration: {
    type: Number,
    default: 0 // 0 = no auto-close
  }
});

const emit = defineEmits(['close']);

const close = () => {
  emit('close');
};

// Auto-close si se especifica duration
watch(() => props.visible, (newVal) => {
  if (newVal && props.duration > 0) {
    setTimeout(() => {
      close();
    }, props.duration);
  }
});
</script>

<style scoped>
.alert-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 20px;
}

.alert-box {
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  max-width: 400px;
  width: 100%;
  padding: 24px;
  display: flex;
  gap: 16px;
  animation: slideDown 0.3s ease-out;
  position: relative;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-20px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.alert-icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.alert-icon.error {
  background: linear-gradient(135deg, #fc8181 0%, #f56565 100%);
  color: white;
}

.alert-icon.success {
  background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
  color: white;
}

.alert-icon.info {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.alert-content {
  flex: 1;
  min-width: 0;
}

.alert-title {
  margin: 0 0 8px;
  font-size: 18px;
  font-weight: 700;
  color: #2d3748;
}

.alert-message {
  margin: 0;
  font-size: 14px;
  color: #4a5568;
  line-height: 1.5;
}

.alert-close {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 32px;
  height: 32px;
  border: none;
  background: #f7fafc;
  color: #718096;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.alert-close:hover {
  background: #e2e8f0;
  color: #2d3748;
}

/* Animación de transición */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.fade-enter-active .alert-box {
  animation: slideDown 0.3s ease-out;
}

.fade-leave-active .alert-box {
  animation: slideUp 0.3s ease-out;
}

@keyframes slideUp {
  from {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  to {
    opacity: 0;
    transform: translateY(-20px) scale(0.95);
  }
}

/* Responsive */
@media (max-width: 480px) {
  .alert-box {
    padding: 20px;
    gap: 12px;
  }

  .alert-icon {
    width: 40px;
    height: 40px;
  }

  .alert-title {
    font-size: 16px;
  }

  .alert-message {
    font-size: 13px;
  }
}
</style>