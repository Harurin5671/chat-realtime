import { reactive } from "vue";
import { createUser } from "../models/user.model";
import { createMessage } from "../models/message.model";

export const chatStore = reactive({
  /** @type {import("../models/user.model").User | null} */
  user: null,

  /** @type {import("../models/user.model").User[]} */
  users: [],

  /** @type {import("../models/message.model").Message[]} */
  messages: [],
});

// helpers opcionales (muy senior)
export const setCurrentUser = (nickname) => {
  chatStore.user = createUser("me", nickname);
};

export const addMessage = (msg) => {
  const rawUser = msg.user;
  const rawMessage = msg.message;
  const rawType = msg.type;

  const isJoinLegacy = rawMessage === "joined the chat";
  const isLeftLegacy = typeof rawMessage === "string" && rawMessage.endsWith(" left the chat");

  if (rawType === "system" || rawType === "chat") {
    chatStore.messages.push(
      createMessage(rawUser, rawMessage, msg.timestamp, rawType)
    );
    return;
  }

  if (isJoinLegacy) {
    chatStore.messages.push(
      createMessage(rawUser, `${rawUser} joined the chat`, msg.timestamp, "system")
    );
    return;
  }

  if (rawUser === "System" && isLeftLegacy) {
    chatStore.messages.push(createMessage(rawUser, rawMessage, msg.timestamp, "system"));
    return;
  }

  chatStore.messages.push(createMessage(rawUser, rawMessage, msg.timestamp, "chat"));
};

export const setUsers = (users) => {
  chatStore.users = users.map((u) => createUser(u.id ?? u.nickname, u.nickname));
};
