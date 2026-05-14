import { Router } from "express";
import { pool } from "@workspace/db";

const router = Router();

const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]+\.[^\s@]{2,}$/;

router.post("/contact", async (req, res) => {
  try {
    const { name, email, subject, message, locale } = req.body ?? {};

    if (!name || typeof name !== "string" || name.trim().length < 2 || name.trim().length > 100) {
      return res.status(400).json({ error: "name_invalid" });
    }
    if (!email || typeof email !== "string" || !EMAIL_RE.test(email.trim()) || email.trim().length > 255) {
      return res.status(400).json({ error: "email_invalid" });
    }
    if (!subject || typeof subject !== "string" || subject.trim().length < 2 || subject.trim().length > 200) {
      return res.status(400).json({ error: "subject_invalid" });
    }
    if (!message || typeof message !== "string" || message.trim().length < 10 || message.trim().length > 5000) {
      return res.status(400).json({ error: "message_invalid" });
    }

    const ip = (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() ?? req.socket.remoteAddress ?? null;

    await pool.query(
      `INSERT INTO contact_submissions (name, email, subject, message, locale, ip)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        name.trim(),
        email.trim().toLowerCase(),
        subject.trim(),
        message.trim(),
        typeof locale === "string" ? locale.slice(0, 4) : "en",
        ip,
      ],
    );

    req.log.info({ email: email.trim().toLowerCase(), subject: subject.trim() }, "Contact form submitted");

    return res.status(201).json({ ok: true });
  } catch (err) {
    req.log.error({ err }, "Contact form error");
    return res.status(500).json({ error: "server_error" });
  }
});

export default router;
