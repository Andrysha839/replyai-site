// Розпізнавання меню двома проходами: 1) витяг, 2) перевірка проти оригіналу.
// Провайдери: OpenAI (OPENAI_API_KEY) і/або Anthropic (ANTHROPIC_API_KEY).
// Якщо є обидва: витягує OpenAI, перевіряє Anthropic (інша модель дивиться свіжим оком).
import { MenuCategory, sanitize } from "./menu";

export type Part = { mediaType: string; b64: string };
export type CheckIssue = { where: string; note: string };
export type AiResult = { categories: MenuCategory[]; issues: CheckIssue[]; verified: boolean };

type Provider = "openai" | "anthropic";
const has = (p: Provider) => Boolean(p === "openai" ? process.env.OPENAI_API_KEY : process.env.ANTHROPIC_API_KEY);
export const aiConfigured = () => has("openai") || has("anthropic");

const SHAPE =
  '{"categories":[{"title":string,"items":[{"name":string,"desc":string|null,"price":number|null,"check":boolean}]}]}';

const EXTRACT_PROMPT = `Extract the restaurant menu from the attached photo(s)/PDF. Keep the original language (usually Italian) and spelling; fix only obvious OCR typos. Prices in euro as numbers. Never invent items or prices: if a price is unreadable use null and set "check": true. Set "check": true on any item you are not sure about. Reply ONLY with JSON: ${SHAPE}`;

const VERIFY_PROMPT = (draft: string) => `You are a meticulous proofreader. Below is a DRAFT digital menu extracted from the attached original menu photo(s)/PDF. Compare every section, dish and price against the original. Fix mistakes (wrong prices, missing or invented dishes, wrong sections, Italian spelling errors). Do not invent anything that is not in the original. Set "check": true on items you still cannot confirm from the original. Reply ONLY with JSON: {"categories": ...same shape as the draft..., "issues":[{"where":"section / dish","note":"short plain-language note for the restaurant owner, in the language of the menu, describing what was fixed or needs checking"}]}. Issues: at most 12, most important first.

DRAFT:
${draft}`;

function parseJson(txt: string): Record<string, unknown> {
  return JSON.parse(txt.slice(txt.indexOf("{"), txt.lastIndexOf("}") + 1));
}

async function openai(prompt: string, parts: Part[]): Promise<string> {
  const content: unknown[] = parts.map((p) =>
    p.mediaType === "application/pdf"
      ? { type: "file", file: { filename: "menu.pdf", file_data: `data:application/pdf;base64,${p.b64}` } }
      : { type: "image_url", image_url: { url: `data:${p.mediaType};base64,${p.b64}` } },
  );
  content.push({ type: "text", text: prompt });
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: process.env.MENU_AI_MODEL_OPENAI || "gpt-4.1",
      messages: [{ role: "user", content }],
      response_format: { type: "json_object" },
      temperature: 0,
    }),
  });
  if (!res.ok) throw new Error(`openai_${res.status}`);
  const d = (await res.json()) as { choices?: { message?: { content?: string } }[] };
  return d.choices?.[0]?.message?.content ?? "";
}

async function anthropic(prompt: string, parts: Part[]): Promise<string> {
  const content: unknown[] = parts.map((p) => ({
    type: p.mediaType === "application/pdf" ? "document" : "image",
    source: { type: "base64", media_type: p.mediaType, data: p.b64 },
  }));
  content.push({ type: "text", text: prompt });
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": process.env.ANTHROPIC_API_KEY!,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.MENU_AI_MODEL || "claude-sonnet-5-5",
      max_tokens: 8000,
      messages: [{ role: "user", content }],
    }),
  });
  if (!res.ok) throw new Error(`anthropic_${res.status}`);
  const d = (await res.json()) as { content?: { type: string; text?: string }[] };
  return d.content?.find((c) => c.type === "text")?.text ?? "";
}

const run = (p: Provider, prompt: string, parts: Part[]) => (p === "openai" ? openai(prompt, parts) : anthropic(prompt, parts));

/** Проходи: витяг → перевірка. Перевірка не критична: якщо впала, віддаємо витяг із приміткою. */
export async function generateMenu(parts: Part[]): Promise<AiResult> {
  const extractor: Provider = has("openai") ? "openai" : "anthropic";
  const checker: Provider = has("openai") && has("anthropic") ? "anthropic" : extractor;

  const draft = sanitize(parseJson(await run(extractor, EXTRACT_PROMPT, parts)).categories);
  if (!draft.length) return { categories: [], issues: [], verified: false };

  try {
    const out = parseJson(await run(checker, VERIFY_PROMPT(JSON.stringify({ categories: draft })), parts));
    const fixed = sanitize(out.categories);
    const issues = (Array.isArray(out.issues) ? out.issues : [])
      .slice(0, 12)
      .map((i: Record<string, unknown>) => ({ where: String(i?.where ?? "").slice(0, 120), note: String(i?.note ?? "").slice(0, 300) }))
      .filter((i: CheckIssue) => i.note);
    return { categories: fixed.length ? fixed : draft, issues, verified: Boolean(fixed.length) };
  } catch (e) {
    console.error("menu verify failed", e);
    return { categories: draft, issues: [], verified: false };
  }
}
