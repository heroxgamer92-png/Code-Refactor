import { getToken } from "@/lib/auth/AuthContext";

export type GenType = "mcq" | "truefalse" | "flashcards" | "clinical" | "essay" | "summary";

export interface GenerateOptions {
  count?: number;
  difficulty?: "easy" | "medium" | "hard";
}

export interface MCQ {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface StudyBrief {
  summary: string;
  key_points?: string[];
  mnemonics?: string[];
  clinical_pearls?: string[];
}

function authHeaders(): Record<string, string> {
  return { "Content-Type": "application/json", Authorization: `Bearer ${getToken()}` };
}

/**
 * Resolve the index of the correct option for an MCQ, tolerating the various
 * shapes models return: a bare letter ("A"), a labelled answer ("A)") or the
 * full option text. Returns -1 when no confident match is found.
 */
export function mcqCorrectIndex(q: MCQ): number {
  const options = q.options ?? [];
  const answer = (q.answer ?? "").trim();
  if (!answer || options.length === 0) return -1;

  const leadingLabel = (s: string): string | null => {
    const m = s.trim().match(/^([A-Za-z])[).:\-\s]/);
    return m ? m[1].toUpperCase() : null;
  };
  const stripLabel = (s: string): string =>
    s.trim().replace(/^[A-Za-z][).:\-\s]+/, "").trim().toLowerCase();

  // 1) Match by option label (A/B/C/D) when the answer is a letter or label.
  const ansLabel = /^[A-Za-z]([).:\-\s]|$)/.test(answer) ? answer[0].toUpperCase() : null;
  if (ansLabel) {
    const byLabel = options.findIndex((o) => leadingLabel(o) === ansLabel);
    if (byLabel !== -1) return byLabel;
  }

  // 2) Match by option text (exact, then contains), ignoring any label prefix.
  const ansText = stripLabel(answer);
  if (ansText) {
    const exact = options.findIndex((o) => stripLabel(o) === ansText);
    if (exact !== -1) return exact;
    const contains = options.findIndex((o) => {
      const ot = stripLabel(o);
      return ot.length > 0 && (ot.includes(ansText) || ansText.includes(ot));
    });
    if (contains !== -1) return contains;
  }

  return -1;
}

/**
 * Call the AI generation endpoint and return the parsed `result` payload.
 * Throws an Error whose message is the server error code (or a network code)
 * so callers can map it to a localized message.
 */
export async function aiGenerate<T = Record<string, unknown>>(
  type: GenType,
  text: string,
  opts: GenerateOptions = {},
): Promise<T> {
  let r: Response;
  try {
    r = await fetch("/api/ai/generate", {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({ text, type, count: opts.count ?? 10, difficulty: opts.difficulty ?? "medium" }),
    });
  } catch {
    throw new Error("connection");
  }
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(typeof data.error === "string" ? data.error : "failed");
  return data.result as T;
}

export interface QuizResultInput {
  topic: string;
  totalQuestions: number;
  correctAnswers: number;
  quizType?: string;
  durationSeconds?: number;
}

/**
 * Record a completed quiz attempt to the learning analytics layer so it shows
 * up in the user's Study Profile. Best-effort: never throws.
 */
export async function recordQuizResult(input: QuizResultInput): Promise<void> {
  try {
    await fetch("/api/learning/quiz-result", {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({ quizType: "study-tool", ...input }),
    });
  } catch {
    /* best-effort */
  }
}

/**
 * Send one message to the streaming chat endpoint and return the full
 * accumulated assistant reply as plain text. Throws Error("connection") on
 * network failure.
 */
export async function aiChatComplete(
  message: string,
  history: Array<{ role: "user" | "assistant"; content: string }> = [],
): Promise<string> {
  let resp: Response;
  try {
    resp = await fetch("/api/ai/chat", {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({ message, history }),
    });
  } catch {
    throw new Error("connection");
  }
  if (!resp.ok || !resp.body) throw new Error("failed");
  const reader = resp.body.getReader();
  const decoder = new TextDecoder();
  let buf = "";
  let full = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
    const parts = buf.split("\n\n");
    buf = parts.pop() ?? "";
    for (const part of parts) {
      if (!part.startsWith("data: ")) continue;
      try {
        const data = JSON.parse(part.slice(6));
        if (data.content) full += data.content;
      } catch {
        /* ignore malformed chunk */
      }
    }
  }
  return full;
}

/** Extract a JSON object from a possibly-noisy model reply. */
export function parseJsonReply<T>(raw: string): T | null {
  try {
    return JSON.parse(raw) as T;
  } catch {
    const m = raw.match(/\{[\s\S]*\}/);
    if (!m) return null;
    try {
      return JSON.parse(m[0]) as T;
    } catch {
      return null;
    }
  }
}

export interface StudySession {
  id: number;
  topic: string | null;
  quizType: string;
  totalQuestions: number;
  correctAnswers: number;
  scorePercent: number;
  durationSeconds: number;
  createdAt: string;
}

/**
 * Fetch the signed-in user's recent study sessions. Throws Error("connection")
 * on network failure, Error("failed") on a non-OK response.
 */
export async function fetchStudyHistory(limit = 30): Promise<StudySession[]> {
  let resp: Response;
  try {
    resp = await fetch(`/api/learning/history?limit=${limit}`, { headers: authHeaders() });
  } catch {
    throw new Error("connection");
  }
  if (!resp.ok) throw new Error("failed");
  const data = (await resp.json()) as { sessions?: StudySession[] };
  return data.sessions ?? [];
}

/** Log a premium-analytics event (best-effort, never throws). */
export async function logLearningEvent(eventType: string, metadata?: Record<string, unknown>): Promise<void> {
  try {
    await fetch("/api/learning/event", {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({ eventType, metadata: metadata ?? {} }),
    });
  } catch {
    /* best-effort */
  }
}
