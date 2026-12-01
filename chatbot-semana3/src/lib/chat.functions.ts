import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { listFreeModels, sendChat } from "./openrouter.server";

export type ChatError = "no_key" | "not_free" | "unavailable" | "rate_limit" | "network" | "empty";

function classify(e: unknown): ChatError {
  if (e instanceof Error && e.message === "NO_KEY") return "no_key";
  const status = (e as { statusCode?: number })?.statusCode;
  if (status === 429) return "rate_limit";
  if (status === 404 || status === 400 || status === 502 || status === 503) return "unavailable";
  return "network";
}

export const getFreeModels = createServerFn({ method: "GET" }).handler(async () => {
  try {
    return { models: await listFreeModels(), error: null as ChatError | null };
  } catch (e) {
    console.error("models list failed", (e as { statusCode?: number })?.statusCode ?? "");
    return { models: [], error: classify(e) };
  }
});

const schema = z.object({
  model: z.string().min(1).max(200).regex(/:free$/),
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(4000) }))
    .min(1)
    .max(30),
});

export const askModel = createServerFn({ method: "POST" })
  .inputValidator((d) => schema.parse(d))
  .handler(async ({ data }) => {
    try {
      const r = await sendChat(data.model, data.messages);
      if (!r.ok) return { text: null, error: r.error as ChatError };
      if (!r.text) return { text: null, error: "empty" as ChatError };
      return { text: r.text, error: null };
    } catch (e) {
      console.error("chat failed", (e as { statusCode?: number })?.statusCode ?? "");
      return { text: null, error: classify(e) };
    }
  });
