import type { VercelRequest, VercelResponse } from "@vercel/node";
import nodemailer from "nodemailer";

// ─── Email HTML Template ───────────────────────────────────────────────────────
function buildEmailHtml(data: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
}) {
  const { firstName, lastName, email, phone, message } = data;
  const fullName = `${firstName} ${lastName}`.trim();
  const timestamp = new Date().toLocaleString("en-US", {
    timeZone: "Asia/Colombo",
    dateStyle: "full",
    timeStyle: "short",
  });

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>New Contact Message – SoFast Tech</title>
</head>
<body style="margin:0;padding:0;background:#f0f4f8;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0f4f8;padding:40px 16px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#0e1b36 0%,#1a2f5a 60%,#0e1b36 100%);border-radius:20px 20px 0 0;padding:40px 40px 32px;text-align:center;">
              <p style="margin:0 0 12px;font-size:13px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:#00d4ff;">SoFast Tech</p>
              <h1 style="margin:0;color:#ffffff;font-size:26px;font-weight:800;line-height:1.3;">New Contact Message</h1>
              <p style="margin:10px 0 0;color:rgba(255,255,255,0.6);font-size:13px;">${timestamp}</p>
            </td>
          </tr>

          <!-- Accent strip -->
          <tr>
            <td style="background:linear-gradient(90deg,#6a5acd,#00d4ff);height:4px;"></td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="background:#ffffff;border-radius:0 0 20px 20px;padding:40px;">

              <!-- Sender intro -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:32px;">
                <tr>
                  <td style="background:#f8fafc;border-radius:14px;padding:24px;">
                    <p style="margin:0 0 4px;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#6a5acd;">From</p>
                    <p style="margin:0;font-size:22px;font-weight:800;color:#0e1b36;">${fullName}</p>
                    <p style="margin:4px 0 0;font-size:14px;color:#64748b;">${email}${phone ? ` &nbsp;·&nbsp; ${phone}` : ""}</p>
                  </td>
                </tr>
              </table>

              <!-- Message box -->
              <p style="margin:0 0 10px;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#00d4ff;">Message</p>
              <div style="background:#f8fafc;border-left:4px solid #6a5acd;border-radius:0 12px 12px 0;padding:20px 24px;margin-bottom:32px;">
                <p style="margin:0;font-size:15px;color:#334155;line-height:1.8;white-space:pre-wrap;">${message.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
              </div>

              <!-- Quick reply button -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center">
                    <a href="mailto:${email}?subject=Re: Your enquiry to SoFast Tech"
                       style="display:inline-block;padding:14px 36px;background:#0e1b36;color:#ffffff;font-weight:700;font-size:13px;letter-spacing:2px;text-transform:uppercase;text-decoration:none;border-radius:50px;">
                      Reply to ${firstName} →
                    </a>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:24px 0 0;text-align:center;">
              <p style="margin:0;font-size:12px;color:#94a3b8;">This email was sent via the SoFast Tech website contact form.</p>
              <p style="margin:4px 0 0;font-size:12px;color:#94a3b8;">© ${new Date().getFullYear()} SoFast Tech · All rights reserved.</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

// ─── Handler ───────────────────────────────────────────────────────────────────
export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Only allow POST
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { firstName, lastName, email, phone, message } = req.body as {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    message?: string;
  };

  // Basic validation
  if (!firstName || !email || !message) {
    return res.status(400).json({ error: "firstName, email and message are required." });
  }

  // Create transporter using SMTP env vars
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: `"SoFast Tech Website" <${process.env.SMTP_USER}>`,
      to: "nuwan@wanniarachchi.net",
      replyTo: email,
      subject: `📩 New enquiry from ${firstName} ${lastName ?? ""} – SoFast Tech`,
      html: buildEmailHtml({ firstName, lastName: lastName ?? "", email, phone: phone ?? "", message }),
    });

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("SMTP send error:", err);
    return res.status(500).json({ error: "Failed to send email. Please try again." });
  }
}
