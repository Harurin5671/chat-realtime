<template>
  <div class="input-box">
    <input
      v-model="text"
      placeholder="Escribe un mensaje..."
      @keyup.enter="sendMessage"
      class="message-input"
    />
    <button @click="sendMessage" class="send-button" :disabled="!text.trim()">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="22" y1="2" x2="11" y2="13"></line>
        <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
      </svg>
    </button>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useChatSocket } from "../composables/useChatSocket";

const text = ref("");

const { sendMessage: sendChatMessage } = useChatSocket();

const sendMessage = () => {
  if (!text.value.trim()) return;

  sendChatMessage(text.value);

  text.value = "";
};
</script>

<style scoped>
.input-box {
  display: flex;
  gap: 12px;
  padding: 20px 24px;
  background: var(--surface-0);
  border-top: 1px solid var(--border);
  align-items: center;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.03);
}

.message-input {
  flex: 1;
  padding: 14px 18px;
  border: 1px solid var(--border);
  border-radius: 12px;
  font-size: 14px;
  font-family: var(--font-sans);
  color: var(--text-strong);
  background: var(--surface-1);
  transition: all 0.2s ease;
  outline: none;
}

.message-input::placeholder {
  color: var(--text-muted);
}

.message-input:focus {
  background: var(--surface-0);
  border-color: var(--primary-1);
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.08);
}

.message-input:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.send-button {
  min-width: 48px;
  height: 48px;
  border-radius: 12px;
  border: none;
  background: var(--primary-gradient);
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.25);
  position: relative;
  overflow: hidden;
}

.send-button::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.1);
  transform: translateX(-100%);
  transition: transform 0.3s ease;
}

.send-button:hover:not(:disabled)::before {
  transform: translateX(0);
}

.send-button:hover:not(:disabled) {
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.35);
  transform: translateY(-1px);
}

.send-button:active {
  transform: translateY(0);
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.25);
}

.send-button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
  transform: none;
}

.send-button svg {
  transition: transform 0.2s ease;
}

.send-button:hover:not(:disabled) svg {
  transform: translateX(2px);
}

/* Responsive Design */
@media (max-width: 768px) {
  .input-box {
    padding: 16px 20px;
    gap: 10px;
  }

  .message-input {
    padding: 12px 16px;
    font-size: 14px;
    border-radius: 10px;
  }

  .send-button {
    min-width: 44px;
    height: 44px;
    border-radius: 10px;
  }
}

@media (max-width: 480px) {
  .input-box {
    padding: 12px 16px;
    gap: 8px;
  }

  .message-input {
    padding: 10px 14px;
    font-size: 13px;
  }

  .send-button {
    min-width: 40px;
    height: 40px;
  }

  .send-button svg {
    width: 18px;
    height: 18px;
  }
}
</style>