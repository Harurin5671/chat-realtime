/**
 * @typedef {Object} Message
 * @property {string} nickname - Nickname del usuario
 * @property {string} message - Contenido del mensaje
 * @property {string} time - Timestamp ISO del mensaje
 */
export const createMessage = (
  nickname,
  message,
  time = new Date().toISOString(),
  type = "chat"
) => ({
  nickname,
  message,
  time,
  type,
});
