"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Bot, Send, User } from "lucide-react";
import { sendAssistantMessage } from "@/actions/assistant";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useStudentStore } from "@/lib/stores/student-store";
import { cn } from "@/lib/utils";

type Msg = { role: "user" | "assistant"; content: string };

const STARTERS = [
  "What scholarships fit a 3.5 CGPA in China?",
  "How do I find a PhD supervisor in Japan?",
  "Which UK universities accept IELTS 6.5?",
];

export default function AssistantPage() {
  const student = useStudentStore();
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm your GlobalScholar AI advisor. Ask me about universities, scholarships, professors, or your application strategy.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [actions, setActions] = useState<{ label: string; href: string }[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);

  async function send(text?: string) {
    const msg = (text ?? input).trim();
    if (!msg || loading) return;
    setInput("");
    const userMsg: Msg = { role: "user", content: msg };
    setMessages((m) => [...m, userMsg]);
    setLoading(true);
    try {
      const res = await sendAssistantMessage({
        message: msg,
        history: messages.map((m) => ({ role: m.role, content: m.content })),
        student_cgpa: student.cgpa,
        student_interests: student.interests,
      });
      setMessages((m) => [...m, { role: "assistant", content: res.reply }]);
      setActions(res.suggested_actions ?? []);
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content: "I couldn't reach the server. Make sure the API is running on port 8000.",
        },
      ]);
    } finally {
      setLoading(false);
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-8rem)] flex-col py-10">
      <PageHeader
        title="AI Scholarship Assistant"
        description="Get personalized guidance powered by your profile and our global database."
      />

      <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
        <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6" style={{ maxHeight: "55vh" }}>
          <AnimatePresence initial={false}>
            {messages.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "flex gap-3",
                  m.role === "user" ? "flex-row-reverse" : "",
                )}
              >
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                    m.role === "user" ? "bg-muted" : "bg-primary/10 text-primary",
                  )}
                >
                  {m.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </span>
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                    m.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted/60 text-foreground",
                  )}
                >
                  {m.content}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {loading && (
            <p className="text-sm text-muted-foreground animate-pulse">Thinking...</p>
          )}
          <div ref={bottomRef} />
        </div>

        {actions.length > 0 && (
          <div className="flex flex-wrap gap-2 border-t border-border px-4 py-3">
            {actions.map((a) => (
              <Link
                key={a.href}
                href={a.href}
                className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium hover:border-primary/50"
              >
                {a.label}
              </Link>
            ))}
          </div>
        )}

        {messages.length <= 1 && (
          <div className="flex flex-wrap gap-2 border-t border-border px-4 py-3">
            {STARTERS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => send(s)}
                className="rounded-full bg-muted/80 px-3 py-1.5 text-xs text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        <div className="flex gap-2 border-t border-border p-4">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything about studying abroad..."
            rows={2}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            className="min-h-0 resize-none"
          />
          <Button variant="gradient" size="icon" className="shrink-0 self-end" onClick={() => send()} disabled={loading}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
