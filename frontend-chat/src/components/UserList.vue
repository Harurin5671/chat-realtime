<template>
  <div class="sidebar">
    <div class="sidebar-header">
      <h3>👥 Usuarios</h3>
      <span class="user-count">{{ chatStore.users.length }}</span>
    </div>
    <div class="users-list">
      <div
        v-for="u in chatStore.users"
        :key="u.id"
        class="user-item"
        :class="{ me: u.nickname === chatStore.user?.nickname }"
      >
        <span class="user-status"></span>
        <span class="user-name">{{ u.nickname }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { chatStore } from "../store/chatStore";
</script>

<style scoped>
.sidebar {
  width: 280px;
  background: var(--surface-0);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.04);
}

.sidebar-header {
  padding: 24px 20px 16px;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: linear-gradient(to bottom, var(--surface-1) 0%, var(--surface-0) 100%);
}

.sidebar-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: var(--text-strong);
  display: flex;
  align-items: center;
  gap: 8px;
}

.user-count {
  background: var(--primary-gradient);
  color: white;
  font-size: 12px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 12px;
  min-width: 24px;
  text-align: center;
}

.users-list {
  flex: 1;
  overflow-y: auto;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

/* Scrollbar personalizado */
.users-list::-webkit-scrollbar {
  width: 6px;
}

.users-list::-webkit-scrollbar-track {
  background: transparent;
}

.users-list::-webkit-scrollbar-thumb {
  background: var(--surface-2);
  border-radius: 10px;
}

.users-list::-webkit-scrollbar-thumb:hover {
  background: var(--text-muted);
}

.user-item {
  padding: 10px 12px;
  border-radius: 10px;
  font-size: 14px;
  color: var(--text);
  display: flex;
  align-items: center;
  gap: 10px;
  transition: all 0.2s ease;
  cursor: pointer;
  position: relative;
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-10px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.user-item:hover {
  background: var(--surface-1);
  transform: translateX(2px);
}

.user-status {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--success);
  flex-shrink: 0;
  box-shadow: 0 0 0 2px var(--success);
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    box-shadow: 0 0 0 2px var(--success);
  }
  50% {
    box-shadow: 0 0 0 4px var(--success);
  }
}

.user-name {
  flex: 1;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Usuario actual (yo) */
.user-item.me {
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
  color: #667eea;
  font-weight: 600;
  border: 1px solid rgba(102, 126, 234, 0.2);
}

.user-item.me .user-status {
  background: #667eea;
  box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.2);
}

.user-item.me:hover {
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.15) 0%, rgba(118, 75, 162, 0.15) 100%);
  transform: translateX(0);
}

/* Estado vacío */
.users-list:empty::before {
  content: "No hay usuarios conectados";
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: var(--text-muted);
  font-size: 13px;
  text-align: center;
  padding: 20px;
}

/* Responsive */
@media (max-width: 1024px) {
  .sidebar {
    width: 240px;
  }
}

@media (max-width: 768px) {
  .sidebar {
    width: 100%;
    max-height: 200px;
    border-right: none;
    border-bottom: 1px solid var(--border);
  }

  .sidebar-header {
    padding: 16px;
  }

  .users-list {
    flex-direction: row;
    overflow-x: auto;
    overflow-y: hidden;
    padding: 12px;
  }

  .user-item {
    white-space: nowrap;
    flex-shrink: 0;
  }
}

@media (max-width: 480px) {
  .sidebar {
    max-height: 160px;
  }

  .sidebar-header {
    padding: 12px;
  }

  .sidebar-header h3 {
    font-size: 14px;
  }

  .user-count {
    font-size: 11px;
    padding: 3px 8px;
  }

  .user-item {
    font-size: 13px;
    padding: 8px 10px;
  }
}
</style>