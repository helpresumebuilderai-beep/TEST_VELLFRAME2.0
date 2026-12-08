const tokenCache = new Map();

function validateSessionToken(header) {
  if (!header || !header.startsWith("Bearer ")) {
    return { valid: false, userId: null };
  }
  const token = header.slice(7).trim();
  const cached = tokenCache.get(token);
  if (cached && cached.expiresAt > Date.now()) {
    return { valid: true, userId: cached.userId };
  }
  return { valid: false, userId: null };
}

module.exports = { validateSessionToken, tokenCache };
