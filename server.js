const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());

// Serve static assets (built CSS, JS, resume PDFs, index.html)
app.use(express.static(path.join(__dirname, "public"), { extensions: ["html"] }));

// Simple contact endpoint (logs the message; swap for email/DB in production)
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, error: "All fields are required." });
  }
  console.log(`[contact] ${new Date().toISOString()} | ${name} <${email}>: ${message}`);
  res.json({ ok: true, message: "Message received — Vignesh will get back to you." });
});

// Health check (handy for Render)
app.get("/healthz", (_req, res) => res.json({ ok: true }));

// SPA-style fallback to index.html
app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Portfolio running on http://localhost:${PORT}`));
