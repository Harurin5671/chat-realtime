<template>
  <div class="chat-container">
    <UserList />
    <div class="chat-main">
      <MessageList />
      <MessageInput />
    </div>
  </div>
</template>

<script setup>
import UserList from "./UserList.vue";
import MessageList from "./MessageList.vue";
import MessageInput from "./MessageInput.vue";
</script>

<style scoped>
.chat-container {
  display: flex;
  height: 94vh;
  background: linear-gradient(135deg, var(--surface-1) 0%, var(--surface-2) 100%);
  overflow: hidden;
}

.chat-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: var(--surface-0);
  box-shadow: 0 0 30px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  position: relative;
}

/* Efecto de profundidad sutil */
.chat-main::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.1), transparent);
  pointer-events: none;
}

/* Responsive Design */
@media (max-width: 768px) {
  .chat-container {
    flex-direction: column;
  }

  .chat-main {
    box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.06);
  }
}

@media (max-width: 480px) {
  .chat-container {
    background: var(--surface-0);
  }
}

/* Animación de entrada */
.chat-container {
  animation: fadeIn 0.4s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>