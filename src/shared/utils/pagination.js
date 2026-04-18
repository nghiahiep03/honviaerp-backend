export const getPaginationParams = ({ limit = 20, lastKey = null } = {}) => ({
  limit: Number(limit) > 0 ? Number(limit) : 20,
  lastKey
});