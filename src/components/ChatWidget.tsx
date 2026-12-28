"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el asesor musical de MiPrimerTecladoMusical.com. Cuéntame para quién es el teclado (niño, adulto o estudiante), tu presupuesto y espacio disponible, y te recomiendo el modelo exacto en Amazon y cómo empezar a tocar.";

const INITIAL_SUGGESTIONS = [
  "¿Roland FP-10 o Yamaha P-145 para empezar piano?",
  "¿Mejor teclado de 61 teclas con sensibilidad para niños?",
  "¿Qué pedal de sustain y soporte necesito en casa?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("mptm-visitor");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      let vid = localStorage.getItem("mptm_visitor_id");
      if (!vid) {
        vid = `mptm-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("mptm_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore storage errors
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude responder en este momento. Intenta de nuevo en unos segundos o prueba nuestro Recomendador Interactivo en /recomendador/.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error temporal de conexión. Mientras tanto, elige tu instrumento exacto en nuestro Recomendador Interactivo de MiPrimerTecladoMusical.com.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open ? (
        <div className="flex h-[510px] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-[#100d0c]/20 bg-[#f5ede7] shadow-2xl">
          <div className="flex items-center justify-between bg-[#100d0c] px-4 py-3 text-[#ece0d8]">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#c8101a] text-sm font-black text-white">
                🎹
              </span>
              <div>
                <p className="text-sm font-black leading-tight tracking-tight">
                  Asesor MiPrimerTeclado
                </p>
                <p className="text-[11px] text-[#d4c4bb]">
                  En línea · Pianos, Teclados &amp; Aprendizaje
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar chat"
              className="rounded-lg px-2 py-1 text-xs text-[#ece0d8] hover:bg-white/10 cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#ece0d8] p-3.5 text-sm">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-wrap text-[13px] ${
                    m.role === "user"
                      ? "bg-[#100d0c] text-[#ece0d8]"
                      : "border border-[#100d0c]/12 bg-white text-[#100d0c]"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-[#100d0c]/12 bg-white px-3.5 py-2 text-xs text-[#4b3f3a]">
                  Analizando modelos y recomendaciones...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && messages.length <= 3 && (
            <div className="flex flex-wrap gap-1.5 border-t border-[#100d0c]/10 bg-[#f5ede7] px-3 py-2">
              {suggestions.slice(0, 3).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-[#100d0c]/15 bg-white px-2.5 py-1 text-[11px] font-bold text-[#100d0c] hover:border-[#c8101a] hover:text-[#c8101a] cursor-pointer text-left"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#100d0c]/12 bg-white p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe tu duda sobre teclados o piano..."
              className="flex-1 rounded-full border border-[#100d0c]/20 bg-[#f5ede7] px-3.5 py-2 text-xs font-semibold text-[#100d0c] placeholder:text-[#4b3f3a]/70 focus:outline-none focus:border-[#c8101a]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-full bg-[#c8101a] px-4 py-2 text-xs font-black text-white hover:bg-[#a90c15] disabled:opacity-50 cursor-pointer"
            >
              Enviar
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Abrir chat asesor de teclados musicales"
          className="flex items-center gap-2.5 rounded-full bg-[#c8101a] px-5 py-3.5 text-sm font-black text-white shadow-xl hover:bg-[#a90c15] hover:scale-105 transition-all cursor-pointer"
        >
          <span>🎹</span>
          <span>Asesor Musical IA</span>
        </button>
      )}
    </div>
  );
}
