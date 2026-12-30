import { createHash } from "node:crypto";
import { put } from "@vercel/blob";
import { z } from "zod";
import { email as recipient } from "../../content";

export const runtime = "nodejs";

const singleLine = (size: number) =>
  z.string().trim().min(1).max(size).refine((v) => !/[\r\n\x00]/.test(v));

const form = z.object({
  id: z.string().uuid(),
  name: singleLine(90),
  email: z.string().trim().email().max(200),
  subject: singleLine(140),
  message: z.string().trim().min(10).max(3500),
  website: z.literal("").optional(),
});
type Contact = z.infer<typeof form>;
type Result = "accepted" | "received" | "unconfirmed";
const response = (status: string, code = 200) =>
  Response.json({ status }, { status: code, headers: { "Cache-Control": "no-store" } });

// Best-effort throttling per warm function. No contact text is kept in this cache.
const recent = new Map<string, { until: number; requests: Map<string, Promise<Result>> }>();

async function send({ name, email, subject, message }: Contact, home: string) {
  try {
    const reply = await fetch("https://formsubmit.co/ajax/" + recipient, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Referer: home,
      },
      body: JSON.stringify({
        name, email, subject, message,
        _subject: "Portfolio | " + subject,
        _replyto: email,
        _template: "table",
        _url: home,
      }),
      signal: AbortSignal.timeout(11000),
      cache: "no-store",
      redirect: "error",
    });
    const body = await reply.json();
    return reply.ok && String(body?.success) === "true" &&
      !/activat|confirm your email|verify your email|not verified|not confirmed/i.test(body?.message || "");
  } catch {
    return false;
  }
}

async function saveCopy({ id, name, email, subject, message }: Contact) {
  // Opt in only after connecting a PRIVATE Vercel Blob store.
  if (process.env.SAVE_CONTACTS !== "true") return false;
  try {
    const createdAt = new Date().toISOString();
    await put(
      "portfolio-messages/" + createdAt.slice(0, 10) + "/" + id + ".json",
      JSON.stringify({ name, email, subject, message, createdAt }),
      {
        access: "private",
        contentType: "application/json",
        allowOverwrite: false,
        addRandomSuffix: true,
        abortSignal: AbortSignal.timeout(7000),
      },
    );
    return true;
  } catch {
    return false;
  }
}

async function deliver(data: Contact, home: string): Promise<Result> {
  const [accepted, saved] = await Promise.all([send(data, home), saveCopy(data)]);
  return accepted ? "accepted" : saved ? "received" : "unconfirmed";
}

export async function POST(req: Request) {
  if (
    req.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json" ||
    req.headers.get("sec-fetch-site") === "cross-site" ||
    Number(req.headers.get("content-length") || 0) > 24000
  ) return response("invalid", 400);

  const raw = await req.text();
  if (raw.length > 17000) return response("invalid", 400);
  let input: unknown;
  try {
    input = JSON.parse(raw);
  } catch {
    return response("invalid", 400);
  }
  const parsed = form.safeParse(input);
  if (!parsed.success) return response("invalid", 400);

  const now = Date.now();
  for (const [key, entry] of recent) {
    if (entry.until <= now) recent.delete(key);
  }
  const key = createHash("sha256").update(parsed.data.email.toLowerCase()).digest("hex");
  let batch = recent.get(key);
  if (!batch) {
    if (recent.size >= 1024) return response("limit", 429);
    batch = { until: now + 600000, requests: new Map() };
    recent.set(key, batch);
  }
  const { id } = parsed.data;
  let pending = batch.requests.get(id);
  if (!pending) {
    if (batch.requests.size >= 3) return response("limit", 429);
    pending = deliver(parsed.data, new URL("/", req.url).href);
    batch.requests.set(id, pending);
  }
  const state = await pending;
  if (state === "unconfirmed") {
    batch.requests.delete(id);
    return response(state, 502);
  }
  return response(state);
}
