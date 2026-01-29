<template>
  <div class="login-container">
    <div class="login-box">
      <div class="login-header">
        <div class="icon-wrapper">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        </div>
        <h2>Chat en tiempo real</h2>
        <p class="subtitle">Conecta con personas de todo el mundo</p>
      </div>

      <div class="login-form">
        <div class="input-group">
          <label for="nickname">Nickname</label>
          <input 
            id="nickname"
            v-model="nickname" 
            placeholder="Ingresa tu nickname..."
            @keyup.enter="onJoin"
            maxlength="20"
            autocomplete="off"
          />
          <span class="input-hint" v-if="nickname.length > 0 && nickname.trim().length < 3">
            Mínimo 3 caracteres
          </span>
        </div>

        <button 
          @click="onJoin" 
          class="join-button"
          :disabled="nickname.trim().length < 3"
        >
          <span>Entrar al chat</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>
      </div>

      <div class="login-footer">
        <p>🔒 Tu privacidad está protegida</p>
      </div>
    </div>
  </div>

  <Alert 
      :visible="alert.show"
      :title="alert.title"
      :message="alert.message"
      :type="alert.type"
      @close="closeAlert"
    />
</template>

<script setup>
import { ref, watch } from "vue";
import { useAlert } from "../composables/useAlert";
import { useChatSocket } from "../composables/useChatSocket";
import Alert from "./Alert.vue";

const nickname = ref("");

const { alert, showAlert, closeAlert } = useAlert();
const { join: joinSocket, joinError, clearJoinError } = useChatSocket();

watch(
  () => joinError.value,
  (errorMessage) => {
    if (!errorMessage) return;
    showAlert(errorMessage, "Nickname no disponible", "error");
    clearJoinError();
  }
);

const onJoin = () => {
  console.log("Nickname value:", nickname.value);
  console.log("Type of nickname:", typeof nickname.value);
  
  // Validar que nickname.value exista y sea un string
  if (!nickname.value || typeof nickname.value !== 'string') {
    console.log("Nickname inválido");
    return;
  }
  
  console.log("Trimmed length:", nickname.value.trim().length);
  console.log("Condition:", nickname.value.trim().length < 3);
  
  if (nickname.value.trim().length < 3) return;

  joinSocket(nickname.value);
};
</script>

<style scoped>
.login-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 20px;
  font-family: var(--font-sans);
}

.login-box {
  background: var(--surface-0);
  border-radius: 24px;
  box-shadow: 0 10px 40px rgba(102, 126, 234, 0.15);
  padding: 48px 40px;
  max-width: 440px;
  width: 100%;
  animation: fadeInUp 0.5s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.login-header {
  text-align: center;
  margin-bottom: 36px;
}

.icon-wrapper {
  width: 80px;
  height: 80px;
  margin: 0 auto 20px;
  background: var(--primary-gradient);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.25);
}

.login-header h2 {
  margin: 0 0 8px;
  font-size: 28px;
  font-weight: 700;
  color: var(--text-strong);
  letter-spacing: -0.5px;
}

.subtitle {
  margin: 0;
  font-size: 14px;
  color: var(--text-muted);
  font-weight: 400;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.input-group label {
  font-size: 14px;
  font-weight: 600;
  color: var(--text);
  margin-left: 4px;
}

.input-group input {
  width: 100%;
  padding: 14px 18px;
  border: 2px solid var(--border);
  border-radius: 12px;
  font-size: 15px;
  color: var(--text-strong);
  background: var(--surface-1);
  transition: all 0.2s ease;
  outline: none;
  box-sizing: border-box;
}

.input-group input::placeholder {
  color: var(--text-muted);
}

.input-group input:focus {
  background: var(--surface-0);
  border-color: var(--primary-1);
  box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
}

.input-hint {
  font-size: 12px;
  color: #fc8181;
  margin-left: 4px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.input-hint::before {
  content: '⚠️';
  font-size: 14px;
}

.join-button {
  width: 100%;
  padding: 16px 24px;
  border: none;
  border-radius: 12px;
  background: var(--primary-gradient);
  color: white;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
  position: relative;
  overflow: hidden;
}

.join-button::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s ease;
}

.join-button:hover::before {
  left: 100%;
}

.join-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(102, 126, 234, 0.4);
}

.join-button:active {
  transform: translateY(0);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.join-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
}

.join-button svg {
  transition: transform 0.3s ease;
}

.join-button:hover:not(:disabled) svg {
  transform: translateX(4px);
}

.login-footer {
  margin-top: 32px;
  text-align: center;
  padding-top: 24px;
  border-top: 1px solid var(--border);
}

.login-footer p {
  margin: 0;
  font-size: 13px;
  color: var(--text-muted);
}

/* Responsive Design */
@media (max-width: 768px) {
  .login-box {
    padding: 40px 32px;
    border-radius: 20px;
  }

  .login-header h2 {
    font-size: 24px;
  }

  .icon-wrapper {
    width: 70px;
    height: 70px;
  }

  .icon-wrapper svg {
    width: 40px;
    height: 40px;
  }
}

@media (max-width: 480px) {
  .login-container {
    padding: 16px;
  }

  .login-box {
    padding: 32px 24px;
    border-radius: 16px;
  }

  .login-header {
    margin-bottom: 28px;
  }

  .login-header h2 {
    font-size: 22px;
  }

  .subtitle {
    font-size: 13px;
  }

  .icon-wrapper {
    width: 64px;
    height: 64px;
  }

  .input-group input {
    padding: 12px 16px;
    font-size: 14px;
  }

  .join-button {
    padding: 14px 20px;
    font-size: 15px;
  }
}
</style>