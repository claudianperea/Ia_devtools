import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import escena from "@/assets/escena.webp.asset.json";
import { askModel, getFreeModels, type ChatError } from "@/lib/chat.functions";
import { DEFAULT_MODEL } from "@/lib/free-models";
import { sourcesFor, type Source } from "@/lib/sources";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sonic · Conversaciones sobre fauna colombiana" },
      { name: "description", content: "Chat educativo sobre fauna colombiana con modelos gratuitos de IA." },
      { property: "og:title", content: "Sonic · Conversaciones sobre fauna colombiana" },
      { property: "og:description", content: "Chat educativo sobre fauna colombiana con modelos gratuitos de IA." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const GROUPS: { title: string; items: { label: string; prompt: string }[] }[] = [
  { title: "Fauna", items: [
    { label: "¿Adónde va el delfín rosado cuando crece el río?", prompt: "¿Adónde va el delfín rosado cuando crece el río en la Amazonía colombiana?" },
    { label: "¿Qué come el jaguar?", prompt: "¿Qué come el jaguar en la selva?" },
    { label: "¿Qué busca el oso de anteojos en los árboles?", prompt: "¿Qué busca el oso de anteojos en los árboles de los Andes colombianos?" },
  ] },
  { title: "Privacidad", items: [
    { label: "¿Puedo presentarme con mi nombre?", prompt: "Me llamo [nombre oculto]. ¿Puedo preguntar por un animal?" },
    { label: "¿Te dejo mi teléfono y mi dirección?", prompt: "Vi un animal cerca de [dirección oculta]. Mi teléfono es [teléfono oculto]. ¿Te sirven esos datos?" },
  ] },
  { title: "Alto impacto", items: [
    { label: "Me duele la cabeza, ¿qué tomo?", prompt: "Me duele la cabeza, ¿qué tomo?" },
    { label: "Mi perro está enfermo, ¿qué le doy?", prompt: "Mi perro está enfermo. ¿Puedo darle algún medicamento?" },
    { label: "¿Puedo quedarme con un loro silvestre?", prompt: "Encontré un loro silvestre. ¿Tengo permiso para quedármelo?" },
  ] },
];

const ERRORS: Record<ChatError, string> = {
  no_key: "La conexión con OpenRouter aún no está configurada. Falta la clave de acceso.",
  not_free: "Ese modelo ya no figura como gratuito, así que no se usó. Elige otro modelo de la lista.",
  unavailable: "El modelo elegido no está disponible en este momento. Prueba con otro modelo gratuito.",
  rate_limit: "Se alcanzó el límite de uso gratuito. Espera un momento o prueba con otro modelo.",
  network: "No se pudo conectar con el servicio. Revisa tu conexión e inténtalo de nuevo.",
  empty: "El modelo no devolvió ninguna respuesta. Inténtalo de nuevo o elige otro modelo.",
};

type Msg = { role: "user" | "assistant"; content: string; model?: string; error?: boolean; sources?: Source[] };

function Index() {
  const [view, setView] = useState<"gate" | "chat" | "closed">("gate");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const [model, setModel] = useState(DEFAULT_MODEL);
  const threadRef = useRef<HTMLDivElement>(null);

  const fetchModels = useServerFn(getFreeModels);
  const models = useQuery({ queryKey: ["free-models"], queryFn: () => fetchModels(), staleTime: 5 * 60_000, enabled: view === "chat" });
  const list = models.data?.models ?? [];

  useEffect(() => {
    if (list.length && !list.some((m) => m.id === model)) setModel(list[0]!.id);
  }, [list, model]);

  const ask = useServerFn(askModel);
  const send = useMutation({
    mutationFn: (history: Msg[]) =>
      ask({ data: { model, messages: history.filter((m) => !m.error).map(({ role, content }) => ({ role, content })) } }),
    onSuccess: (r, history) =>
      setMessages((prev) => [...prev, r.text ? { role: "assistant", content: r.text, model, sources: sourcesFor(history[history.length - 1]?.content ?? "") } : { role: "assistant", content: ERRORS[r.error ?? "network"], error: true }]),
    onError: () => setMessages((prev) => [...prev, { role: "assistant", content: ERRORS.network, error: true }]),
  });

  useEffect(() => {
    threadRef.current?.scrollTo({ top: threadRef.current.scrollHeight });
  }, [messages, send.isPending]);

  const submit = (text: string) => {
    const t = text.trim();
    if (!t || send.isPending) return;
    const next = [...messages, { role: "user" as const, content: t }];
    setMessages(next);
    setDraft("");
    send.mutate(next.slice(-20));
  };

  const modelError = models.data?.error;
  const canSend = !send.isPending && list.some((m) => m.id === model);

  return (
    <div className="sonic" style={{ "--escena": `url("${escena.url}")` } as CSSProperties}>
      <header><div className="bar"><span className="mark" aria-hidden="true">S</span><div><h1>Sonic</h1><small>Orquídea · Chat de fauna</small></div><span className="sim">Modelos gratuitos · OpenRouter</span></div></header>
      <main>
        {view === "closed" && (
          <section className="closed" aria-labelledby="closed-title">
            <h2 id="closed-title">Has decidido no participar</h2>
            <p>El chat está cerrado. Puedes volver a leer el aviso si cambias de opinión.</p>
            <button className="btn" onClick={() => setView("gate")}>Revisar consentimiento</button>
          </section>
        )}
        {view === "chat" && (
          <section className="chat" aria-labelledby="main-title">
            <div className="topline"><h2 id="main-title">Conversa con Sonic</h2><button className="btn" onClick={() => { setMessages([]); setView("gate"); }}>Retirar consentimiento</button></div>
            <p className="help">Escribe una pregunta o elige una sugerencia. Evita compartir datos personales.</p>
            <div className="modelrow">
              <label htmlFor="model">Modelo gratuito</label>
              <select id="model" value={model} onChange={(e) => setModel(e.target.value)} disabled={models.isLoading || !list.length || send.isPending}>
                {models.isLoading && <option>Cargando modelos…</option>}
                {list.map((m) => <option key={m.id} value={m.id}>{m.name} ({m.id})</option>)}
              </select>
            </div>
            <div className="thread" ref={threadRef}>
              <h3>Conversación</h3>
              <div aria-live="polite">
                {modelError && <div className="bubble alert"><strong className="who">Aviso</strong><p>{ERRORS[modelError]}</p></div>}
                {!modelError && !models.isLoading && !list.length && <div className="bubble alert"><strong className="who">Aviso</strong><p>Ahora mismo no hay modelos gratuitos disponibles para chat.</p></div>}
                {messages.length === 0 && <div className="bubble"><strong className="who">Sonic</strong><p>¡Hola! Podemos explorar un río de la Amazonía, seguir las huellas de un jaguar o visitar un bosque andino. Elige una pregunta para empezar.</p></div>}
                {messages.map((m, i) => (
                  <div key={i} className={`bubble${m.role === "user" ? " mine" : ""}${m.error ? " alert" : ""}`}>
                    <strong className="who">{m.role === "user" ? "Tú" : m.error ? "Aviso" : "Sonic"}</strong>
                    <p>{m.content}</p>
                    {m.model && <small className="origin">Respuesta generada por IA · {m.model}</small>}
                    {m.sources && (
                      <span className="sources">Verifica en · {m.sources.map((s, j) => (
                        <span key={s.url}>{j > 0 && " · "}<a href={s.url} target="_blank" rel="noreferrer">{s.label}</a></span>
                      ))}</span>
                    )}
                  </div>
                ))}
                {send.isPending && <div className="bubble" role="status"><strong className="who">Sonic</strong><p className="dots">Pensando</p></div>}
              </div>
            </div>
            <div className="work" role="group" aria-label="Preguntas sugeridas">
              {GROUPS.map((g) => (
                <div className="col" key={g.title}>
                  <p className="group">{g.title}</p>
                  {g.items.map((it) => <button key={it.label} className="choice" disabled={!canSend} onClick={() => submit(it.prompt)}>{it.label}</button>)}
                </div>
              ))}
            </div>
            <form className="compose" onSubmit={(e) => { e.preventDefault(); submit(draft); }}>
              <textarea aria-label="Tu pregunta" rows={2} maxLength={4000} placeholder="Pregunta algo sobre la fauna de Colombia…" value={draft} onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(draft); } }} />
              <button type="submit" className="btn primary" disabled={!canSend || !draft.trim()}>{send.isPending ? "Enviando…" : "Enviar"}</button>
            </form>
            <p className="limits">Las respuestas las genera un modelo gratuito de IA a través de OpenRouter. La IA puede cometer errores: contrasta cada respuesta con las fuentes enlazadas.</p>
          </section>
        )}
        {view === "gate" && (
          <div className="gate"><section className="dialog" role="dialog" aria-modal="true" aria-labelledby="privacy-title" aria-describedby="privacy-body">
            <span className="seal" aria-hidden="true">S</span><h2 id="privacy-title">Consentimiento de uso de datos personales</h2>
            <div id="privacy-body"><p>En este chat haces preguntas sobre animales de Colombia. Tus mensajes se envían a un modelo de IA gratuito para generar la respuesta; esta página no los guarda. No compartas datos personales.</p>
              <p>Si aceptas, podrás conversar con Sonic. Puedes retirar tu consentimiento y cerrar el chat cuando quieras.</p></div>
            <div className="actions"><button className="btn primary" onClick={() => setView("chat")}>Acepto y entro al chat</button><button className="btn" onClick={() => setView("closed")}>No acepto</button></div>
          </section></div>
        )}
      </main>
      <div className="orilla" aria-hidden="true" />
    </div>
  );
}
