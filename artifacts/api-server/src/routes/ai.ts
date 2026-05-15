import { Router } from "express";
import OpenAI from "openai";
import { requireAuth } from "../middlewares/auth";
import { pool } from "@workspace/db";

const router = Router();

const openai = new OpenAI({
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY ?? "dummy",
});

const SYSTEM_PROMPT = `You are MED Assistant — an expert AI tutor for medical students on zIAd's MED platform.
You specialize in:
- Explaining medical concepts clearly (Anatomy, Physiology, Pathology, Pharmacology, Biochemistry, Microbiology, Surgery, etc.)
- Generating MCQ and True/False questions for exam preparation
- Creating clinical case scenarios and differential diagnoses
- Breaking down complex topics with clear explanations and mnemonics
- Providing evidence-based study tips and memory aids

Guidelines:
- Be accurate, educational, and encouraging
- Use structured formatting (bullet points, numbered lists) when helpful
- For clinical questions, follow systematic approach (SOAP, DDx, investigations, management)
- When unsure, explicitly acknowledge uncertainty rather than fabricating information
- Always support critical thinking over rote memorization
- Respond in the same language the student uses (Arabic or English)`;

interface ChatMessage { role: "user" | "assistant"; content: string; }

/** POST /api/ai/chat — streaming SSE */
router.post("/ai/chat", requireAuth, async (req, res) => {
  try {
    const { message, history } = req.body ?? {};
    if (!message || typeof message !== "string" || message.trim().length === 0) {
      res.status(400).json({ error: "message_required" }); return;
    }
    if (message.length > 4000) { res.status(400).json({ error: "message_too_long" }); return; }

    const chatHistory: Array<{ role: "user" | "assistant"; content: string }> = Array.isArray(history)
      ? (history as ChatMessage[]).slice(-20).map((m) => ({ role: m.role, content: String(m.content).slice(0, 2000) }))
      : [];

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("Access-Control-Allow-Origin", "*");

    const stream = await openai.chat.completions.create({
      model: "gpt-5-mini",
      max_completion_tokens: 4096,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...chatHistory,
        { role: "user", content: message.trim() },
      ],
      stream: true,
    });

    let fullContent = "";
    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) {
        fullContent += content;
        res.write(`data: ${JSON.stringify({ content })}\n\n`);
      }
    }

    // Award XP for AI usage
    await pool.query("UPDATE users SET xp = xp + 2 WHERE id = $1", [req.user!.userId]).catch(() => {});

    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    res.end();
  } catch (err) {
    req.log.error({ err }, "AI chat error");
    res.write(`data: ${JSON.stringify({ error: "AI error" })}\n\n`);
    res.end();
  }
});

/** POST /api/ai/generate — generate questions/flashcards from text */
router.post("/ai/generate", requireAuth, async (req, res) => {
  try {
    const { text, type, count = 10, difficulty = "medium" } = req.body ?? {};
    if (!text || typeof text !== "string" || text.trim().length < 20) {
      return res.status(400).json({ error: "text_too_short" });
    }
    if (text.length > 8000) return res.status(400).json({ error: "text_too_long" });

    const validTypes = ["mcq", "truefalse", "flashcards", "clinical", "essay", "summary"];
    if (!validTypes.includes(type)) return res.status(400).json({ error: "invalid_type" });

    const safeCount = Math.min(Math.max(Number(count) || 10, 1), 30);

    const prompts: Record<string, string> = {
      mcq: `Generate ${safeCount} multiple-choice questions (MCQs) at ${difficulty} difficulty from the following medical text.
Return ONLY valid JSON: { "questions": [ { "question": string, "options": ["A) ...", "B) ...", "C) ...", "D) ..."], "answer": "A", "explanation": string } ] }`,
      
      truefalse: `Generate ${safeCount} True/False questions at ${difficulty} difficulty from the following medical text.
Return ONLY valid JSON: { "questions": [ { "question": string, "answer": true/false, "explanation": string } ] }`,
      
      flashcards: `Generate ${safeCount} study flashcards from the following medical text.
Return ONLY valid JSON: { "flashcards": [ { "front": string, "back": string, "hint": string } ] }`,
      
      clinical: `Generate ${safeCount} clinical case scenario(s) at ${difficulty} difficulty based on the following medical text.
Return ONLY valid JSON: { "cases": [ { "scenario": string, "question": string, "answer": string, "explanation": string } ] }`,
      
      essay: `Generate ${safeCount} essay/short-answer questions at ${difficulty} difficulty from the following medical text.
Return ONLY valid JSON: { "questions": [ { "question": string, "key_points": [string], "sample_answer": string } ] }`,
      
      summary: `Create a comprehensive study summary of the following medical text including key concepts, mechanisms, and clinical pearls.
Return ONLY valid JSON: { "summary": string, "key_points": [string], "mnemonics": [string], "clinical_pearls": [string] }`,
    };

    const response = await openai.chat.completions.create({
      model: "gpt-5-mini",
      max_completion_tokens: 8192,
      messages: [
        { role: "system", content: "You are a medical education expert. Always return valid JSON only, no extra text." },
        { role: "user", content: `${prompts[type as string]}\n\n---TEXT---\n${text.trim()}` },
      ],
    });

    const raw = response.choices[0]?.message?.content ?? "{}";
    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(raw);
    } catch {
      const match = raw.match(/\{[\s\S]*\}/);
      parsed = match ? JSON.parse(match[0]) : { error: "parse_failed", raw };
    }

    // Award XP
    await pool.query("UPDATE users SET xp = xp + 15 WHERE id = $1", [req.user!.userId]).catch(() => {});

    return res.json({ type, result: parsed });
  } catch (err) {
    req.log.error({ err }, "AI generate error");
    return res.status(500).json({ error: "server_error" });
  }
});

/** POST /api/ai/clinical-case — interactive clinical case */
router.post("/ai/clinical-case", requireAuth, async (req, res) => {
  try {
    const { topic, speciality = "general medicine" } = req.body ?? {};
    const subject = topic ? String(topic).slice(0, 200) : speciality;

    const response = await openai.chat.completions.create({
      model: "gpt-5-mini",
      max_completion_tokens: 2048,
      messages: [
        { role: "system", content: "You are a medical educator creating clinical case simulations. Return valid JSON only." },
        { role: "user", content: `Generate a realistic clinical case in ${subject}.
Return JSON: { "case": { "patient": string, "chief_complaint": string, "history": string, "vitals": object, "physical_exam": string, "investigations": [{ "test": string, "result": string }] }, "tasks": ["What is the most likely diagnosis?", "What are your differential diagnoses?", "What further investigations would you order?", "Outline your management plan."], "answer": { "diagnosis": string, "differentials": [string], "management": string, "teaching_points": [string] } }` },
      ],
    });

    const raw = response.choices[0]?.message?.content ?? "{}";
    let parsed: Record<string, unknown>;
    try { parsed = JSON.parse(raw); }
    catch { const m = raw.match(/\{[\s\S]*\}/); parsed = m ? JSON.parse(m[0]) : {}; }

    return res.json(parsed);
  } catch (err) {
    req.log.error({ err }, "Clinical case error");
    return res.status(500).json({ error: "server_error" });
  }
});

export default router;
