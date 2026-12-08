const http = require("node:http");
const { validateSessionToken } = require("./auth");

function createApp() {
  return http.createServer((req, res) => {
    if (req.url === "/health") {
      res.writeHead(200, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ ok: true, service: "vellframe-pr-sandbox" }));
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

module.exports = { createApp };
