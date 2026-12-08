async function deliverWebhook(url, payload, options = {}) {
  const maxAttempts = options.maxAttempts || 3;
  const baseDelayMs = options.baseDelayMs || 250;
  let lastStatus = 0;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    lastStatus = res.status;
    if (res.ok) {
      return { ok: true, status: res.status, attempts: attempt };
    }
    if (attempt < maxAttempts) {
      await new Promise((r) => setTimeout(r, baseDelayMs * (2 ** (attempt - 1))));
    }
  }
  return { ok: false, status: lastStatus, attempts: maxAttempts };
}

module.exports = { deliverWebhook };
