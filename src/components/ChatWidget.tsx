import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react';
import { MessageCircle, Send, Sparkles, X } from 'lucide-react';

type ChatLink = { label: string; url: string };
type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
  links?: ChatLink[];
  greeting?: boolean;
};

const initialMessage: ChatMessage = {
  role: 'assistant',
  content: 'Hi! I’m Fiza Web Studio’s assistant. Ask me about services, packages, or articles.\n\nSalam! Aap services, packages, ya website projects ke baare mein pooch sakte hain.',
  greeting: true,
};

const suggestedQuestions = [
  'What services do you offer?',
  'Do you build Shopify stores?',
  'How does pricing work?',
];

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([initialMessage]);
  const [draft, setDraft] = useState('');
  const [isSending, setIsSending] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    chatScrollRef.current?.scrollTo({
      top: chatScrollRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [messages, isSending]);

  const sendMessage = async (value: string) => {
    const question = value.trim();
    if (!question || isSending || question.length > 1600) return;

    const userMessage: ChatMessage = { role: 'user', content: question };
    const priorMessages = messages
      .filter((message) => !message.greeting)
      .map(({ role, content }) => ({ role, content }));
    const conversation = [...priorMessages, { role: 'user' as const, content: question }].slice(-10);
    setMessages((current) => [...current, userMessage].slice(-10));
    setDraft('');
    setIsSending(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: conversation, pageUrl: window.location.href }),
      });
      const result: { answer?: string; links?: ChatLink[]; error?: string } = await response
        .json()
        .catch(() => ({ error: 'I couldn’t get a reply right now. Please try again.' }));
      if (!response.ok || typeof result.answer !== 'string') {
        throw new Error(result.error || 'I couldn’t get a reply right now. Please try again.');
      }

      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: result.answer,
        links: result.links || [],
      };
      setMessages((current) => [
        ...current,
        assistantMessage,
      ].slice(-10));
    } catch (requestError) {
      const errorText = requestError instanceof Error
        ? requestError.message.slice(0, 500)
        : 'I couldn’t get a reply right now. Please try again.';
      const errorMessage: ChatMessage = {
        role: 'assistant',
        content: errorText,
        links: [{ label: 'Contact Fiza', url: '/contact/' }],
      };
      setMessages((current) => [
        ...current,
        errorMessage,
      ].slice(-10));
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(draft);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      void sendMessage(draft);
    }
  };

  return (
    <div className="fixed bottom-5 right-4 z-[70] sm:bottom-6 sm:right-6">
      {isOpen && (
        <section
          role="dialog"
          aria-label="Fiza Web Studio chat assistant"
          className="absolute bottom-[4.5rem] right-0 flex h-[min(34rem,calc(100dvh-7rem))] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-2xl shadow-ink-900/20 sm:w-96"
        >
          <header className="flex items-center justify-between gap-3 bg-[#15151a] px-4 py-3.5 text-white">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-500 text-white">
                <Sparkles size={19} aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-sm font-bold">Fiza Web Studio</h2>
                <p className="mt-0.5 text-xs text-white/70">Website assistant · English &amp; Roman Urdu</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400"
              aria-label="Close chat"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </header>

          <div ref={chatScrollRef} aria-live="polite" className="flex-1 space-y-4 overflow-y-auto bg-[#fcf9f1]/55 p-4">
            {messages.map((message, index) => (
              <div key={`${message.role}-${index}`} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[88%] rounded-2xl px-3.5 py-3 text-sm leading-relaxed ${
                  message.role === 'user'
                    ? 'rounded-br-md bg-accent-500 text-white'
                    : 'rounded-bl-md border border-ink-100 bg-white text-ink-800 shadow-sm'
                }`}>
                  <p className="whitespace-pre-wrap">{message.content}</p>
                  {!!message.links?.length && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {message.links.map((link) => (
                        <a
                          key={`${link.url}-${link.label}`}
                          href={link.url.startsWith('/') && !link.url.startsWith('//') ? link.url : '/contact/'}
                          className="inline-flex rounded-full border border-accent-500/20 bg-accent-500/10 px-2.5 py-1 text-xs font-semibold text-accent-700 transition-colors hover:bg-accent-500/15"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {messages.length === 1 && (
              <div className="flex flex-wrap gap-2">
                {suggestedQuestions.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => void sendMessage(question)}
                    disabled={isSending}
                    className="rounded-full border border-ink-200 bg-white px-3 py-1.5 text-left text-xs font-medium text-ink-700 transition-colors hover:border-accent-500 hover:text-accent-600 disabled:opacity-50"
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}

            {isSending && (
              <p className="text-xs font-medium text-ink-500" role="status" aria-live="polite">
                Fiza’s assistant is typing…
              </p>
            )}
          </div>

          <form onSubmit={handleSubmit} className="border-t border-ink-100 bg-white p-3">
            <div className="flex items-end gap-2 rounded-xl border border-ink-200 bg-ink-50/70 p-2 focus-within:border-accent-500 focus-within:ring-2 focus-within:ring-accent-500/15">
              <textarea
                ref={inputRef}
                value={draft}
                onChange={(event) => setDraft(event.target.value.slice(0, 1600))}
                onKeyDown={handleKeyDown}
                rows={1}
                maxLength={1600}
                placeholder="Ask a question…"
                aria-label="Your message"
                className="max-h-24 min-h-9 flex-1 resize-none bg-transparent px-1.5 py-2 text-sm text-ink-900 outline-none placeholder:text-ink-400"
              />
              <button
                type="submit"
                disabled={!draft.trim() || isSending}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-500 text-white transition-colors hover:bg-accent-600 disabled:cursor-not-allowed disabled:opacity-45"
                aria-label="Send message"
              >
                <Send size={16} aria-hidden="true" />
              </button>
            </div>
            <p className="mt-2 px-1 text-[10px] leading-relaxed text-ink-400">
              Answers use published site information. Unanswered questions may be emailed to Fiza for follow-up.
            </p>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-500 text-white shadow-lg shadow-accent-500/30 transition-all hover:-translate-y-0.5 hover:bg-accent-600 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent-500/25"
        aria-label={isOpen ? 'Close chat assistant' : 'Open chat assistant'}
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={22} aria-hidden="true" /> : <MessageCircle size={23} aria-hidden="true" />}
      </button>
    </div>
  );
}
