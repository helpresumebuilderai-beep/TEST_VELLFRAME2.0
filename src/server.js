const http = require("node:http");
const { validateSessionToken } = require("./auth");

function buildHealthMetrics() {
  const mem = process.memoryUsage();
  return {
    ok: true,
    service: "vellframe-pr-sandbox",
    uptime_sec: Math.round(process.uptime()),
    rss_mb: Math.round((mem.rss / 1024 / 1024) * 10) / 10,
    checked_at: new Date().toISOString(),
  };
}

function createApp() {
  return http.createServer((req, res) => {
    if (req.url === "/health" || req.url === "/health/metrics") {
      res.writeHead(200, { "Content-Type": "application/json", "Cache-Control": "no-store" });
      return res.end(JSON.stringify(buildHealthMetrics()));
    }
    const auth = validateSessionToken(req.headers["authorization"]);
    if (!auth.valid) {
      res.writeHead(401, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ error: "Unauthorized" }));
    }
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: true, user: auth.userId }));
  });
}

module.exports = { createApp, buildHealthMetrics };
