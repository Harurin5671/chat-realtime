import { onMounted, onUnmounted, ref } from "vue";
import { socket } from "../services/socket";
import { addMessage, setCurrentUser, setUsers } from "../store/chatStore";
import { addNotification, clearNotifications } from "../store/notificationStore";

const joinError = ref(null);
const lastNickname = ref("");

let mountedCount = 0;
let listenersAttached = false;

const handleMessage = (msg) => {
  addMessage(msg);

  if (typeof document === "undefined") return;
  if (!document.hidden) return;

  const type = msg?.type;
  const isSystemByType = type === "system";
  const isSystemLegacyJoin = msg?.message === "joined the chat";
  const isSystemLegacyLeave = msg?.user === "System" && typeof msg?.message === "string" && msg.message.endsWith(" left the chat");
  if (isSystemByType || isSystemLegacyJoin || isSystemLegacyLeave) return;

  addNotification(msg.user, msg.message);
};

const handleUsers = (users) => {
  setUsers(users);
};

const handleNicknameTaken = (errorMessage) => {
  joinError.value = errorMessage;
};

const handleJoinSuccess = () => {
  joinError.value = null;
  setCurrentUser(lastNickname.value);
};

const attachListeners = () => {
  if (listenersAttached) return;

  socket.on("message", handleMessage);
  socket.on("users", handleUsers);
  socket.on("nickname-taken", handleNicknameTaken);
  socket.on("join-success", handleJoinSuccess);

  if (typeof document !== "undefined") {
    document.addEventListener("visibilitychange", handleVisibilityChange);
  }

  listenersAttached = true;
};

const detachListeners = () => {
  if (!listenersAttached) return;

  socket.off("message", handleMessage);
  socket.off("users", handleUsers);
  socket.off("nickname-taken", handleNicknameTaken);
  socket.off("join-success", handleJoinSuccess);

  if (typeof document !== "undefined") {
    document.removeEventListener("visibilitychange", handleVisibilityChange);
  }

  listenersAttached = false;
};

const handleVisibilityChange = () => {
  if (typeof document === "undefined") return;
  if (!document.hidden) {
    clearNotifications();
  }
};

export const useChatSocket = () => {
  onMounted(() => {
    mountedCount += 1;
    attachListeners();
  });

  onUnmounted(() => {
    mountedCount -= 1;
    if (mountedCount <= 0) {
      mountedCount = 0;
      detachListeners();
    }
  });

  const join = (nickname) => {
    lastNickname.value = nickname;
    joinError.value = null;
    socket.emit("join", nickname);
  };

  const sendMessage = (text) => {
    socket.emit("message", text);
  };

  const clearJoinError = () => {
    joinError.value = null;
  };

  return {
    join,
    sendMessage,
    joinError,
    clearJoinError,
  };
};
