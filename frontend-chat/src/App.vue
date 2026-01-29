<template>
  <Login v-if="!chatStore.user" />
  <ChatLayout v-else />
  <NotificationStack />
</template>

<script setup>
import Login from "./components/Login.vue";
import ChatLayout from "./components/ChatLayout.vue";
import NotificationStack from "./components/NotificationStack.vue";
import { chatStore } from "./store/chatStore";
import { useChatSocket } from "./composables/useChatSocket";
import { useTabBadge } from "./composables/useTabBadge";

useChatSocket();
useTabBadge();
</script>
