import { Router } from "express";
import { pool } from "@workspace/db";
import nodemailer from "nodemailer";

const router = Router();
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]+\.[^\s@]{2,}$/;
const ADMIN_EMAIL = "heroxgamer92@gmail.com";

function createTransporter() {
  const user = process.env.GMAIL_USER ?? ADMIN_EMAIL;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!pass) return null;
  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
}

function buildEmailHtml(name: string, email: string, subject: string, message: string, locale: string): string {
  const date = new Date().toLocaleString("en-US", { dateStyle: "full", timeStyle: "short" });
  return `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>New Contact Message</title>
<style>
  body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#f9f6f1;margin:0;padding:20px}
  .card{max-width:600px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,.07)}
  .top{background:linear-gradient(135deg,#c9a84c,#8b6914);padding:28px 32px;color:#fff}
  .top h1{margin:0;font-size:22px;font-weight:700;letter-spacing:-.3px}
  .top p{margin:6px 0 0;font-size:13px;opacity:.85}
  .body{padding:28px 32px}
  .row{display:flex;gap:8px;margin-bottom:14px}
  .label{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.12em;color:#8b6914;min-width:72px;padding-top:3px}
  .value{font-size:14px;color:#1a1a2e;line-height:1.5}
  .msg-box{background:#f9f6f1;border-radius:10px;padding:18px;margin-top:4px;border-left:3px solid #c9a84c}
  .msg-text{font-size:14px;color:#333;line-height:1.7;white-space:pre-wrap;word-break:break-word}
  .footer{background:#f9f6f1;border-top:1px solid #ede8df;padding:16px 32px;font-size:11px;color:#888;text-align:center}
</style></head>
<body>
<div class="card">
  <div class="top">
    <h1>✉ New Message — zIAd's MED</h1>
    <p>Someone filled out the contact form on your website</p>
  </div>
  <div class="body">
    <div class="row"><span class="label">From</span><span class="value"><strong>${name}</strong></span></div>
    <div class="row"><span class="label">Email</span><span class="value"><a href="mailto:${email}" style="color:#8b6914">${email}</a></span></div>
    <div class="row"><span class="label">Subject</span><span class="value">${subject}</span></div>
    <div class="row"><span class="label">Language</span><span class="value">${locale === "ar" ? "Arabic 🇸🇦" : "English 🇬🇧"}</span></div>
    <div class="row"><span class="label">Date</span><span class="value">${date}</span></div>
    <p style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.1em;color:#8b6914;margin-top:20px;margin-bottom:8px">Message</p>
    <div class="msg-box"><p class="msg-text">${message.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p></div>
    <p style="margin-top:24px;text-align:center">
      <a href="mailto:${email}?subject=Re: ${encodeURIComponent(subject)}" style="display:inline-block;background:linear-gradient(135deg,#c9a84c,#8b6914);color:#fff;text-decoration:none;padding:10px 24px;border-radius:50px;font-size:13px;font-weight:600">Reply to ${name}</a>
    </p>
  </div>
  <div class="footer">zIAd's MED · Premium Medical Education Platform · 2026</div>
</div>
</body></html>`;
}

router.post("/contact", async (req, res) => {
  try {
    const { name, email, subject, message, locale } = req.body ?? {};

    if (!name || typeof name !== "string" || name.trim().length < 2 || name.trim().length > 100)
      return res.status(400).json({ error: "name_invalid" });
    if (!email || typeof email !== "string" || !EMAIL_RE.test(email.trim()) || email.trim().length > 255)
      return res.status(400).json({ error: "email_invalid" });
    if (!subject || typeof subject !== "string" || subject.trim().length < 2 || subject.trim().length > 200)
      return res.status(400).json({ error: "subject_invalid" });
    if (!message || typeof message !== "string" || message.trim().length < 10 || message.trim().length > 5000)
      return res.status(400).json({ error: "message_invalid" });

    const ip = (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim()
      ?? req.socket.remoteAddress ?? null;
    const loc = typeof locale === "string" ? locale.slice(0, 4) : "en";

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    // Save to DB
    await pool.query(
      `INSERT INTO contact_submissions (name, email, subject, message, locale, ip)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [cleanName, cleanEmail, cleanSubject, cleanMessage, loc, ip],
    );

    // Send email (non-blocking — don't fail the request if email fails)
    const transporter = createTransporter();
    if (transporter) {
      transporter.sendMail({
        from: `"zIAd's MED Contact" <${process.env.GMAIL_USER ?? ADMIN_EMAIL}>`,
        to: ADMIN_EMAIL,
        replyTo: cleanEmail,
        subject: `[zIAd's MED] ${cleanSubject} — from ${cleanName}`,
        html: buildEmailHtml(cleanName, cleanEmail, cleanSubject, cleanMessage, loc),
      }).then(() => {
        req.log.info({ to: ADMIN_EMAIL }, "Contact email sent");
      }).catch((err: unknown) => {
        req.log.error({ err }, "Contact email failed — saved to DB anyway");
      });
    } else {
      req.log.warn("GMAIL_APP_PASSWORD not set — contact email not sent (saved to DB only)");
    }

    req.log.info({ email: cleanEmail, subject: cleanSubject }, "Contact form submitted");
    return res.status(201).json({ ok: true });
  } catch (err) {
    req.log.error({ err }, "Contact form error");
    return res.status(500).json({ error: "server_error" });
  }
});

export default router;
