import { OpenRouter } from "@openrouter/sdk";
import { isFreeTextModel, type FreeModel } from "./free-models";

function client() {
  const apiKey = process.env["OPENROUTER_API_KEY"];
  if (!apiKey) throw new Error("NO_KEY");
  return new OpenRouter({ apiKey });
}

export async function listFreeModels(): Promise<FreeModel[]> {
  const res = await client().models.list();
  const out: FreeModel[] = [];
  for await (const page of res) {
    for (const m of page.result.data) {
      if (isFreeTextModel({
        id: m.id,
        pricing: m.pricing,
        inputModalities: m.architecture.inputModalities as string[],
        outputModalities: m.architecture.outputModalities as string[],
      })) out.push({ id: m.id, name: m.name });
    }
    break;
  }
  return out.sort((a, b) => a.name.localeCompare(b.name));
}

export type ChatMsg = { role: "user" | "assistant"; content: string };

const SYSTEM =
  "Eres Sonic, un asistente educativo en español sobre fauna colombiana. Responde breve y claro. No pidas datos personales. Para salud, veterinaria o temas legales, orienta a un profesional.";

export async function sendChat(model: string, messages: ChatMsg[]) {
  // Backend re-validates the model against the live catalogue: only free variants.
  const free = await listFreeModels();
  if (!free.some((m) => m.id === model)) return { ok: false as const, error: "not_free" as const };
  const result = await client().chat.send({
    chatRequest: {
      model,
      messages: [{ role: "system", content: SYSTEM }, ...messages],
      stream: false,
    },
  });
  const content = result.choices[0]?.message.content;
  const text = typeof content === "string" ? content : "";
  return { ok: true as const, text: text.trim() };
}
