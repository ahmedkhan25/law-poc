"use client";

import { useState } from "react";

type DocKey = "scheduling" | "discovery";

type Message = { role: "user" | "assistant"; content: string };

export default function DocChat({ doc }: { doc: DocKey }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  const onSend = async () => {
    const question = input.trim();
    if (!question) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", content: question }]);
    setSending(true);
    try {
      const res = await fetch(`/api/prompt-rag/${doc}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = await res.json();
      console.log("[DocChat] answer", data);
      const answer = data?.answer ?? "";
      setMessages((m) => [...m, { role: "assistant", content: String(answer) }]);
    } catch (e) {
      setMessages((m) => [...m, { role: "assistant", content: `Error: ${String(e)}` }]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="flex flex-col gap-3 h-[420px]">
      <div className="flex-1 overflow-auto rounded border bg-white p-3">
        {messages.length === 0 ? (
          <div className="text-sm text-neutral-500">Ask a question about this document</div>
        ) : (
          <div className="space-y-2">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "text-right" : "text-left"}>
                <span className="inline-block rounded px-2 py-1 text-sm bg-neutral-100">
                  {m.content}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") onSend(); }}
          placeholder="Type a message..."
          className="flex-1 rounded border px-3 py-2"
          disabled={sending}
        />
        <button onClick={onSend} disabled={sending} className="px-3 py-2 rounded bg-black text-white hover:bg-neutral-800">
          {sending ? "Sending…" : "Send"}
        </button>
      </div>
    </div>
  );
}


