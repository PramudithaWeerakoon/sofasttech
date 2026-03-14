// Local dev API server — mirrors the Vercel serverless function for development.
// Run alongside Vite: `node server/dev-api.js`
// Vite is configured to proxy /api/* to this server (see vite.config.ts).

import http from "http";
import nodemailer from "nodemailer";
import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Load .env manually (no dotenv dependency needed)
function loadEnv() {
    try {
        const envPath = resolve(__dirname, "../.env");
        const lines = readFileSync(envPath, "utf-8").split("\n");
        for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed || trimmed.startsWith("#")) continue;
            const idx = trimmed.indexOf("=");
            if (idx === -1) continue;
            const key = trimmed.slice(0, idx).trim();
            const val = trimmed.slice(idx + 1).trim();
            if (!process.env[key]) process.env[key] = val;
        }
    } catch {
        // .env not found — rely on real env vars
    }
}

loadEnv();

// ─── Email template (same as prod) ───────────────────────────────────────────
function buildEmailHtml({ firstName, lastName, email, phone, message }) {
    const fullName = `${firstName} ${lastName}`.trim();
    const timestamp = new Date().toLocaleString("en-US", {
        timeZone: "Asia/Colombo",
        dateStyle: "full",
        timeStyle: "short",
    });
    return `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/></head>
<body style="margin:0;padding:0;background:#f0f4f8;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0f4f8;padding:40px 16px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">
        <tr><td style="background:linear-gradient(135deg,#0e1b36 0%,#1a2f5a 60%,#0e1b36 100%);border-radius:20px 20px 0 0;padding:40px 40px 32px;text-align:center;">
          <p style="margin:0 0 12px;font-size:13px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:#00d4ff;">SoFast Tech</p>
          <h1 style="margin:0;color:#ffffff;font-size:26px;font-weight:800;">New Contact Message</h1>
          <p style="margin:10px 0 0;color:rgba(255,255,255,0.6);font-size:13px;">${timestamp}</p>
        </td></tr>
        <tr><td style="background:linear-gradient(90deg,#6a5acd,#00d4ff);height:4px;"></td></tr>
        <tr><td style="background:#ffffff;border-radius:0 0 20px 20px;padding:40px;">
          <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:32px;">
            <tr><td style="background:#f8fafc;border-radius:14px;padding:24px;">
              <p style="margin:0 0 4px;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#6a5acd;">From</p>
              <p style="margin:0;font-size:22px;font-weight:800;color:#0e1b36;">${fullName}</p>
              <p style="margin:4px 0 0;font-size:14px;color:#64748b;">${email}${phone ? ` &nbsp;·&nbsp; ${phone}` : ""}</p>
            </td></tr>
          </table>
          <p style="margin:0 0 10px;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#00d4ff;">Message</p>
          <div style="background:#f8fafc;border-left:4px solid #6a5acd;border-radius:0 12px 12px 0;padding:20px 24px;margin-bottom:32px;">
            <p style="margin:0;font-size:15px;color:#334155;line-height:1.8;white-space:pre-wrap;">${message.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
          </div>
          <table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
            <a href="mailto:${email}?subject=Re: Your enquiry to SoFast Tech"
               style="display:inline-block;padding:14px 36px;background:#0e1b36;color:#ffffff;font-weight:700;font-size:13px;letter-spacing:2px;text-transform:uppercase;text-decoration:none;border-radius:50px;">
              Reply to ${firstName} →
            </a>
          </td></tr></table>
        </td></tr>
        <tr><td style="padding:24px 0 0;text-align:center;">
          <p style="margin:0;font-size:12px;color:#94a3b8;">This email was sent via the SoFast Tech website contact form.</p>
          <p style="margin:4px 0 0;font-size:12px;color:#94a3b8;">© ${new Date().getFullYear()} SoFast Tech</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;
}

// ─── HTTP server ──────────────────────────────────────────────────────────────
const PORT = 3001;

const server = http.createServer(async (req, res) => {
    // CORS for Vite dev server
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        res.writeHead(204);
        return res.end();
    }

    if (req.url === "/api/send-email" && req.method === "POST") {
        let body = "";
        req.on("data", (chunk) => (body += chunk));
        req.on("end", async () => {
            try {
                const { firstName, lastName, email, phone, message } = JSON.parse(body);

                if (!firstName || !email || !message) {
                    res.writeHead(400, { "Content-Type": "application/json" });
                    return res.end(JSON.stringify({ error: "firstName, email and message are required." }));
                }

                const transporter = nodemailer.createTransport({
                    host: process.env.SMTP_HOST,
                    port: Number(process.env.SMTP_PORT ?? 587),
                    secure: process.env.SMTP_SECURE === "true",
                    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
                });

                await transporter.sendMail({
                    from: `"SoFast Tech Website" <${process.env.SMTP_USER}>`,
                    to: "nuwan@wanniarachchi.net",
                    replyTo: email,
                    subject: `📩 New enquiry from ${firstName} ${lastName ?? ""} – SoFast Tech`,
                    html: buildEmailHtml({ firstName, lastName: lastName ?? "", email, phone: phone ?? "", message }),
                });

                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ success: true }));
            } catch (err) {
                console.error("Send error:", err);
                res.writeHead(500, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ error: "Failed to send email. Check server logs." }));
            }
        });
    } else {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Not found" }));
    }
});

server.listen(PORT, () => {
    console.log(`\n✅ Dev API server running → http://localhost:${PORT}`);
    console.log(`   SMTP_USER: ${process.env.SMTP_USER ?? "(not set)"}\n`);
});
