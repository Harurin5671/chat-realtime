/**
 * @typedef {Object} User
 * @property {string} id - Socket ID del usuario
 * @property {string} nickname - Nickname del usuario
 */
export const createUser = (id, nickname) => ({
  id,
  nickname,
});
