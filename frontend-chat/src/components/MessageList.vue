<template>
  <div class="messages" ref="messagesRef">
    <div
      v-for="(msg, index) in chatStore.messages"
      :key="index"
      class="message"
      :class="{
        me: msg.type !== 'system' && msg.nickname === chatStore.user.nickname,
        system: msg.type === 'system'
      }"
    >
      <template v-if="msg.type === 'system'">
        <div class="system-pill">
          <span class="system-emoji">{{ systemEmoji(msg.message) }}</span>
          <span class="system-text">{{ msg.message }}</span>
        </div>
      </template>
      <template v-else>
        <div class="meta">
          {{ msg.nickname }} · {{ formatTime(msg.time) }}
        </div>
        <div class="message-content">{{ msg.message }}</div>
      </template>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { chatStore } from "../store/chatStore";

const messagesRef = ref(null);

const formatTime = (iso) => new Date(iso).toLocaleTimeString();

const systemEmoji = (message) => {
  if (message.includes("joined the chat")) return "👋";
  if (message.includes("left the chat")) return "🚪";
  return "ℹ️";
};

watch(
  () => chatStore.messages.length,
  () => {
    setTimeout(() => {
      messagesRef.value.scrollTop = messagesRef.value.scrollHeight;
    });
  }
);
</script>

<style scoped>
.messages {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background: linear-gradient(to bottom, var(--surface-1) 0%, var(--surface-0) 100%);
  scroll-behavior: smooth;
}

/* Scrollbar personalizado */
.messages::-webkit-scrollbar {
  width: 8px;
}

.messages::-webkit-scrollbar-track {
  background: transparent;
}

.messages::-webkit-scrollbar-thumb {
  background: var(--surface-2);
  border-radius: 10px;
}

.messages::-webkit-scrollbar-thumb:hover {
  background: var(--text-muted);
}

.message {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-width: 70%;
  align-self: flex-start;
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.message.me {
  align-self: flex-end;
  align-items: flex-end;
}

.message.system {
  align-self: center;
  align-items: center;
  max-width: 100%;
}

.system-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.06);
  color: var(--text);
  border: 1px solid var(--border);
  font-size: 13px;
  font-weight: 600;
}

@media (prefers-color-scheme: dark) {
  .system-pill {
    background: rgba(255, 255, 255, 0.08);
  }
}

.system-emoji {
  font-size: 16px;
  line-height: 1;
}

.system-text {
  text-align: center;
}

.meta {
  font-size: 11px;
  color: var(--text-muted);
  font-weight: 500;
  padding: 0 8px;
  letter-spacing: 0.2px;
}

.message.me .meta {
  color: var(--primary-2);
}

.message-content {
  padding: 12px 16px;
  border-radius: 16px;
  font-size: 14px;
  line-height: 1.5;
  word-wrap: break-word;
  word-break: break-word;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.message-content:hover {
  transform: translateY(-1px);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
}

/* Mensajes recibidos */
.message:not(.me) .message-content {
  background: var(--surface-0);
  color: var(--text-strong);
  border-bottom-left-radius: 4px;
  border: 1px solid var(--border);
}

/* Mensajes enviados */
.message.me .message-content {
  background: var(--primary-gradient);
  color: white;
  border-bottom-right-radius: 4px;
}

/* Estado vacío */
.messages:empty::before {
  content: "No hay mensajes aún. ¡Sé el primero en escribir! 💬";
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: var(--text-muted);
  font-size: 14px;
  text-align: center;
}

/* Responsive */
@media (max-width: 768px) {
  .messages {
    padding: 16px;
    gap: 12px;
  }

  .message {
    max-width: 85%;
  }

  .message-content {
    font-size: 13px;
    padding: 10px 14px;
  }

  .meta {
    font-size: 10px;
  }
}

@media (max-width: 480px) {
  .messages {
    padding: 12px;
    gap: 10px;
  }

  .message {
    max-width: 90%;
  }

  .message-content {
    padding: 9px 12px;
    border-radius: 14px;
  }
}
</style>