import { useEffect, useRef, useState } from \"react\";
import { motion, AnimatePresence } from \"framer-motion\";
import { MessageSquare, X, Send, Sparkles, Loader2 } from \"lucide-react\";
import { streamChat } from \"../services/api\";

const SUGGESTED = [
  \"Plan my next 2 hours\",
  \"How do I beat procrastination right now?\",
  \"Break my deadline task into sub-tasks\",
  \"Give me a 5-minute pep talk\",
];

export default function FloatingAssistant() {
  const [open, setOpen] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: \"Hey — I'm DeadlineAI. Ask me to plan, motivate, or rescue. What's on your mind?\" },
  ]);
  const [input, setInput] = useState(\"\");
  const [sending, setSending] = useState(false);
  const endRef = useRef();

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  async function send(text) {
    const msg = (text ?? input).trim();
    if (!msg || sending) return;
    setInput(\"\");
    setSending(true);
    setMessages((m) => [...m, { role: 'user', content: msg }, { role: 'assistant', content: '' }]);
    await streamChat(
      msg,
      sessionId,
      (delta) => {
        setMessages((m) => {
          const copy = [...m];
          copy[copy.length - 1] = { role: 'assistant', content: copy[copy.length - 1].content + delta };
          return copy;
        });
      },
      (sid) => { if (sid) setSessionId(sid); setSending(false); }
    );
  }

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        data-testid=\"floating-assistant-toggle\"
        className=\"fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-blaze hover:bg-blaze-hover text-white grid place-items-center shadow-lg glow-accent\"
      >
        {open ? <X className=\"w-5 h-5\" /> : <MessageSquare className=\"w-5 h-5\" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            className=\"fixed bottom-24 right-6 z-40 w-[min(420px,calc(100vw-2rem))] h-[560px] glass rounded-3xl flex flex-col overflow-hidden grain\"
            data-testid=\"floating-assistant-panel\"
          >
            <div className=\"px-5 py-4 border-b border-white/10 flex items-center gap-3\">
              <div className=\"w-9 h-9 rounded-xl bg-blaze grid place-items-center glow-accent\"><Sparkles className=\"w-4 h-4 text-white\" /></div>
              <div className=\"flex-1\">
                <p className=\"font-display text-base leading-tight\">DeadlineAI Assistant</p>
                <p className=\"text-xs text-white/45 font-mono uppercase tracking-[0.2em]\">Claude Sonnet 4.5 · streaming</p>
              </div>
            </div>

            <div className=\"flex-1 overflow-y-auto px-4 py-4 space-y-3\">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm whitespace-pre-wrap leading-relaxed ${m.role === 'user' ? 'bg-blaze text-white' : 'bg-white/[0.05] border border-white/10 text-white/90'}`} data-testid={`chat-msg-${i}`}>
                    {m.content || <span className=\"inline-flex items-center gap-2 text-white/40\"><Loader2 className=\"w-3 h-3 animate-spin\" />thinking…</span>}
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {messages.length <= 1 && (
              <div className=\"px-4 pb-3 flex flex-wrap gap-2\">
                {SUGGESTED.map((s) => (
                  <button key={s} onClick={() => send(s)} data-testid={`suggested-${s.slice(0,10)}`} className=\"text-xs px-3 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white/70\">
                    {s}
                  </button>
                ))}
              </div>
            )}

            <form onSubmit={(e) => { e.preventDefault(); send(); }} className=\"border-t border-white/10 p-3 flex items-center gap-2\">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder=\"Ask DeadlineAI…\"
                data-testid=\"chat-input\"
                className=\"flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-sm outline-none focus:border-blaze\"
              />
              <button type=\"submit\" disabled={sending} data-testid=\"chat-send\" className=\"w-10 h-10 rounded-full bg-blaze hover:bg-blaze-hover grid place-items-center disabled:opacity-50\">
                {sending ? <Loader2 className=\"w-4 h-4 animate-spin\" /> : <Send className=\"w-4 h-4\" />}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
