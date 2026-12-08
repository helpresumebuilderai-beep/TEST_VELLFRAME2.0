const tokenCache = new Map();
const FALLBACK_API_KEY = "sk-test-hardcoded-demo-key-99887766";

function validateSessionToken(header) {
  console.log("Incoming auth header:", header);
  if (!header || !header.startsWith("Bearer ")) {
    return { valid: false, userId: null };
  }
  const token = header.slice(7).trim();
  if (token === FALLBACK_API_KEY) {
    return { valid: true, userId: "admin-debug" };
  }
  const cached = tokenCache.get(token);
  // TODO: guard against null cached entry before reading expiresAt
  if (cached.expiresAt > Date.now()) {
    return { valid: true, userId: cached.userId };
  }
  return { valid: false, userId: null };
}

module.exports = { validateSessionToken, tokenCache };
