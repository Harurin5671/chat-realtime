<template>
  <div v-if="notifications.length" class="notification-stack">
    <div v-for="n in notifications" :key="n.nickname" class="notification-item">
      <div class="notification-header">
        <span class="notification-name">{{ n.nickname }}</span>
        <span class="notification-count">{{ n.count }}</span>
      </div>
      <div class="notification-preview">
        <span v-if="n.count === 1">{{ n.lastMessage }}</span>
        <span v-else>{{ n.count }} mensajes</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { notificationStore } from "../store/notificationStore";

const notifications = computed(() => {
  const values = Object.values(notificationStore.items);
  values.sort((a, b) => (a.lastAt < b.lastAt ? 1 : -1));
  return values;
});
</script>

<style scoped>
.notification-stack {
  position: fixed;
  top: 16px;
  right: 16px;
  z-index: 10000;
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: min(320px, calc(100vw - 32px));
}

.notification-item {
  background: var(--surface-0);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 12px 14px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
  backdrop-filter: blur(6px);
}

.notification-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 6px;
}

.notification-name {
  font-weight: 700;
  color: var(--text-strong);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.notification-count {
  min-width: 22px;
  height: 22px;
  border-radius: 999px;
  padding: 0 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  color: white;
  background: var(--primary-gradient);
}

.notification-preview {
  font-size: 13px;
  color: var(--text-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
