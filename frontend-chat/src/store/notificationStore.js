import { reactive } from "vue";

export const notificationStore = reactive({
  items: {},
});

export const addNotification = (nickname, message) => {
  const existing = notificationStore.items[nickname];
  if (existing) {
    existing.count += 1;
    existing.lastMessage = message;
    existing.lastAt = new Date().toISOString();
    return;
  }

  notificationStore.items[nickname] = {
    nickname,
    count: 1,
    lastMessage: message,
    lastAt: new Date().toISOString(),
  };
};

export const clearNotifications = () => {
  for (const key of Object.keys(notificationStore.items)) {
    delete notificationStore.items[key];
  }
};
