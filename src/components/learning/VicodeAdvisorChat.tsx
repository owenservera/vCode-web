'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  Send,
  Bot,
  User,
  Download,
  Loader2,
  Sparkles,
  Package,
  Wrench,
  Terminal,
  Lightbulb,
  FileText,
  ArrowDown,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Skeleton } from '@/components/ui/skeleton';
import { ScrollArea } from '@/components/ui/scroll-area';

/* ═══════════════════════════════════════════════════════
   DATA TYPES
   ═══════════════════════════════════════════════════════ */
interface AdvisorResponse {
  success: boolean;
  analysis?: string;
  useCases?: Array<{
    id: string;
    name: string;
    description: string;
    relevance: string;
  }>;
  matchedTools?: Array<{
    name: string;
    type: string;
    description: string;
  }>;
  matchedCommands?: string[];
  instructions?: string;
  packageId?: string;
  fileCount?: number;
  sizeKB?: number;
  error?: string;
}

interface ChatMessage {
  role: 'user' | 'ai';
  content: string;
  timestamp: Date;
  response?: AdvisorResponse;
}

/* ═══════════════════════════════════════════════════════
   UTILITY: TOOL TYPE BADGE COLORS
   ═══════════════════════════════════════════════════════ */
const toolTypeColors: Record<string, string> = {
  read: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  write: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  execute: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  search: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
  analyze: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
  agent: 'bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/20',
  task: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
  web: 'bg-teal-500/10 text-teal-400 border-teal-500/20',
  mcp: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
  mode: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
  config: 'bg-gray-500/10 text-gray-400 border-gray-500/20',
  interact: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  extend: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
};

/* ═══════════════════════════════════════════════════════
   SUGGESTION CHIPS
   ═══════════════════════════════════════════════════════ */
const suggestions = [
  "I'm building a React SaaS app and need help with code generation and reviews",
  'Working on a Python ML pipeline — need debugging and web research capabilities',
  'Building a CLI tool — want to understand the tool system and permissions model',
  'Multi-agent system for automating workflows across services',
];

/* ═══════════════════════════════════════════════════════
   MARKDOWN-LIKE RENDERER
   ═══════════════════════════════════════════════════════ */
function SimpleMarkdown({ text }: { text: string }) {
  if (!text) return null;

  const lines = text.split('\n');
  const elements: React.ReactNode[] = [];
  let inList = false;

  lines.forEach((line, i) => {
    // Bold: **text**
    const formatted = line.replace(/\*\*(.+?)\*\*/g, (_, t) => `<strong>${t}</strong>`);
    // Inline code: `text`
    const withCode = formatted.replace(/`(.+?)`/g, (_, t) => `<code class="text-xs font-mono bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded">${t}</code>`);

    // List items
    if (line.startsWith('- ') || line.startsWith('* ')) {
      if (!inList) {
        elements.push(
          <ul key={`ul-${i}`} className="list-disc list-inside space-y-1 ml-2 mb-2">
            <li key={`li-${i}`} dangerouslySetInnerHTML={{ __html: withCode.slice(2) }} />
          </ul>
        );
        inList = true;
      } else {
        const lastUl = elements[elements.length - 1];
        elements[elements.length - 1] = (
          <ul key={`ul-${i}`} className="list-disc list-inside space-y-1 ml-2 mb-2">
            {lastUl}
            <li key={`li-${i}`} dangerouslySetInnerHTML={{ __html: withCode.slice(2) }} />
          </ul>
        );
      }
    } else {
      inList = false;
      if (line.trim() === '') {
        elements.push(<div key={`br-${i}`} className="h-2" />);
      } else {
        elements.push(
          <p key={`p-${i}`} className="leading-relaxed" dangerouslySetInnerHTML={{ __html: withCode }} />
        );
      }
    }
  });

  return <div className="space-y-0.5">{elements}</div>;
}

/* ═══════════════════════════════════════════════════════
   TYPING INDICATOR
   ═══════════════════════════════════════════════════════ */
function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -5 }}
      className="flex items-start gap-3 max-w-[80%]"
    >
      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shrink-0 shadow-lg">
        <Bot className="h-4 w-4 text-white" />
      </div>
      <div className="bg-card border border-border rounded-2xl rounded-bl-md px-4 py-3">
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-emerald-500"
              animate={{
                y: [0, -6, 0],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: i * 0.15,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════
   AI RESPONSE CARD
   ═══════════════════════════════════════════════════════ */
function AIResponseCard({ response }: { response: AdvisorResponse }) {
  if (!response.success || !response.analysis) return null;

  return (
    <div className="space-y-4 mt-3">
      {/* Analysis Section */}
      <div className="bg-muted/30 rounded-xl p-4 border border-border/50">
        <div className="flex items-center gap-2 mb-2">
          <Lightbulb className="h-4 w-4 text-amber-400" />
          <span className="text-sm font-semibold text-foreground">Analysis</span>
        </div>
        <div className="text-sm text-muted-foreground">
          <SimpleMarkdown text={response.analysis} />
        </div>
      </div>

      {/* Matched Use Cases Grid */}
      {response.useCases && response.useCases.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="h-4 w-4 text-emerald-400" />
            <span className="text-sm font-semibold text-foreground">Matched Capabilities</span>
            <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
              {response.useCases.length}
            </Badge>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {response.useCases.map((uc, i) => (
              <motion.div
                key={uc.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-card border border-border rounded-xl p-3 hover:border-emerald-500/30 transition-colors"
              >
                <h4 className="text-sm font-medium text-foreground mb-1">{uc.name}</h4>
                <p className="text-xs text-muted-foreground line-clamp-2">{uc.relevance}</p>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Matched Tools */}
      {response.matchedTools && response.matchedTools.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Wrench className="h-4 w-4 text-emerald-400" />
            <span className="text-sm font-semibold text-foreground">Matched Tools</span>
            <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
              {response.matchedTools.length}
            </Badge>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {response.matchedTools.map((tool) => (
              <div
                key={tool.name}
                className={`inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-lg border ${
                  toolTypeColors[tool.type] || 'bg-muted text-muted-foreground border-border'
                }`}
                title={tool.description}
              >
                {tool.name}
                <span className="opacity-60 text-[10px]">{tool.type}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Matched Commands */}
      {response.matchedCommands && response.matchedCommands.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Terminal className="h-4 w-4 text-amber-400" />
            <span className="text-sm font-semibold text-foreground">Matched Commands</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {response.matchedCommands.map((cmd) => (
              <code
                key={cmd}
                className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-lg"
              >
                {cmd}
              </code>
            ))}
          </div>
        </div>
      )}

      {/* Usage Instructions */}
      {response.instructions && (
        <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="h-4 w-4 text-emerald-400" />
            <span className="text-sm font-semibold text-emerald-400">Usage Instructions</span>
          </div>
          <div className="text-sm text-muted-foreground">
            <SimpleMarkdown text={response.instructions} />
          </div>
        </div>
      )}

      {/* Download Package Section */}
      {response.packageId && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent border border-emerald-500/20 rounded-xl p-4"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Package className="h-5 w-5 text-emerald-400" />
                <span className="text-sm font-semibold text-foreground">Custom Package Ready</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                {response.fileCount && (
                  <span className="flex items-center gap-1">
                    <FileText className="h-3 w-3" />
                    {response.fileCount} files
                  </span>
                )}
                {response.sizeKB && (
                  <span className="flex items-center gap-1">
                    <ArrowDown className="h-3 w-3" />
                    {(response.sizeKB / 1024).toFixed(1)} MB
                  </span>
                )}
                <code className="text-[10px] font-mono text-emerald-400/70 bg-emerald-500/5 px-1.5 py-0.5 rounded">
                  {response.packageId}
                </code>
              </div>
            </div>
            <a
              href={`/api/vicode-advisor/download?packageId=${response.packageId}`}
              className="shrink-0"
            >
              <Button
                className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-500/20 rounded-xl px-5 gap-2 transition-all hover:shadow-emerald-500/30"
              >
                <Download className="h-4 w-4" />
                Download Package
              </Button>
            </a>
          </div>
        </motion.div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   LOADING SKELETON
   ═══════════════════════════════════════════════════════ */
function ResponseLoadingSkeleton() {
  return (
    <div className="space-y-3 mt-3">
      <div className="bg-muted/30 rounded-xl p-4 border border-border/50">
        <div className="flex items-center gap-2 mb-3">
          <Skeleton className="h-4 w-4 rounded" />
          <Skeleton className="h-4 w-16 rounded" />
        </div>
        <Skeleton className="h-3 w-full rounded mb-2" />
        <Skeleton className="h-3 w-4/5 rounded mb-2" />
        <Skeleton className="h-3 w-3/5 rounded" />
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        {[1, 2].map((i) => (
          <div key={i} className="bg-card border border-border rounded-xl p-3">
            <Skeleton className="h-4 w-24 rounded mb-2" />
            <Skeleton className="h-3 w-full rounded" />
          </div>
        ))}
      </div>
      <Skeleton className="h-10 w-48 rounded-xl" />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════ */
export default function VicodeAdvisorChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showScrollBtn, setShowScrollBtn] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  const scrollToBottom = useCallback(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (messages.length > 0) {
      scrollToBottom();
    }
  }, [messages, scrollToBottom]);

  // Track scroll position for "scroll to bottom" button
  const handleScroll = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const isNearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 60;
    setShowScrollBtn(!isNearBottom);
  }, []);

  const sendMessage = async (messageText: string) => {
    if (!messageText.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      role: 'user',
      content: messageText.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Reset textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }

    try {
      const res = await fetch('/api/vicode-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: messageText.trim() }),
      });

      const data: AdvisorResponse = await res.json();

      const aiMessage: ChatMessage = {
        role: 'ai',
        content: data.success
          ? `Based on your project description, I've identified ${data.useCases?.length || 0} relevant capabilities and prepared a custom package.`
          : data.error || 'Sorry, I encountered an error analyzing your project. Please try again.',
        timestamp: new Date(),
        response: data,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch {
      const errorMessage: ChatMessage = {
        role: 'ai',
        content: 'Network error — please check your connection and try again.',
        timestamp: new Date(),
        response: { success: false, error: 'Network error' },
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const handleSuggestionClick = (text: string) => {
    sendMessage(text);
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    // Auto-resize
    const ta = e.target;
    ta.style.height = 'auto';
    ta.style.height = `${Math.min(ta.scrollHeight, 160)}px`;
  };

  return (
    <section id="advisor" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <span className="text-xs font-mono text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full">
            AI Advisor
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-3">
            <span className="bg-gradient-to-r from-emerald-400 via-emerald-300 to-teal-400 bg-clip-text text-transparent">
              vCode Project Advisor
            </span>
          </h2>
          <p className="text-lg text-muted-foreground mb-2">
            Describe your project and get a custom package of Claude Code capabilities
          </p>
          <p className="text-sm text-muted-foreground/70 max-w-2xl mx-auto leading-relaxed">
            Tell us about your project, tech stack, and what you need help with. The advisor will
            analyze which Claude Code source files and capabilities are most relevant, then
            package them into a ready-to-download archive with usage instructions.
          </p>
        </motion.div>

        {/* Chat Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="bg-muted/20 border border-border rounded-2xl overflow-hidden shadow-xl shadow-black/5"
        >
          {/* Chat Header */}
          <div className="flex items-center gap-3 px-5 py-4 border-b border-border bg-card/50">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg">
              <Bot className="h-5 w-5 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-foreground">Project Advisor</h3>
              <div className="flex items-center gap-1.5">
                <span className={`h-1.5 w-1.5 rounded-full ${isLoading ? 'bg-amber-400 animate-pulse' : 'bg-emerald-400'}`} />
                <span className="text-xs text-muted-foreground">
                  {isLoading ? 'Analyzing your project...' : 'Ready to help'}
                </span>
              </div>
            </div>
          </div>

          {/* Chat Messages */}
          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="relative max-h-[500px] overflow-y-auto px-5 py-4 space-y-4"
            style={{ scrollbarWidth: 'thin' }}
          >
            {messages.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
                  <Sparkles className="h-7 w-7 text-emerald-500" />
                </div>
                <p className="text-sm text-muted-foreground max-w-sm">
                  Describe your project below, and I&apos;ll identify the most relevant Claude Code
                  capabilities and prepare a custom source package for you.
                </p>
              </motion.div>
            )}

            <AnimatePresence mode="popLayout">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}
                >
                  {msg.role === 'ai' && (
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shrink-0 shadow-lg mt-0.5">
                      <Bot className="h-4 w-4 text-white" />
                    </div>
                  )}

                  <div
                    className={`max-w-[80%] ${
                      msg.role === 'user'
                        ? 'bg-primary text-primary-foreground rounded-2xl rounded-br-md px-4 py-3'
                        : 'bg-card border border-border rounded-2xl rounded-bl-md px-4 py-3'
                    }`}
                  >
                    {msg.role === 'user' ? (
                      <p className="text-sm leading-relaxed">{msg.content}</p>
                    ) : (
                      <>
                        {msg.response?.error && !msg.response?.success ? (
                          <div className="text-sm text-destructive flex items-center gap-2">
                            <span>{msg.content}</span>
                          </div>
                        ) : (
                          <>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {msg.content}
                            </p>
                            {msg.response && <AIResponseCard response={msg.response} />}
                          </>
                        )}
                      </>
                    )}
                  </div>

                  {msg.role === 'user' && (
                    <div className="w-8 h-8 rounded-xl bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                      <User className="h-4 w-4 text-primary-foreground" />
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            <AnimatePresence>
              {isLoading && (
                <TypingIndicator />
              )}
            </AnimatePresence>

            {/* Loading skeleton appears inline when waiting for response */}
            {isLoading && messages.length > 0 && messages[messages.length - 1].role === 'user' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-3"
              >
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shrink-0 shadow-lg">
                  <Loader2 className="h-4 w-4 text-white animate-spin" />
                </div>
                <div className="bg-card border border-border rounded-2xl rounded-bl-md px-4 py-3 max-w-[80%]">
                  <ResponseLoadingSkeleton />
                </div>
              </motion.div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Scroll to bottom button */}
          <AnimatePresence>
            {showScrollBtn && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={scrollToBottom}
                className="absolute bottom-24 right-8 z-10 w-8 h-8 rounded-full bg-card border border-border shadow-lg flex items-center justify-center hover:bg-accent transition-colors"
              >
                <ArrowDown className="h-4 w-4 text-muted-foreground" />
              </motion.button>
            )}
          </AnimatePresence>

          {/* Input Area */}
          <div className="border-t border-border bg-card/50 px-4 py-3">
            <form onSubmit={handleSubmit} className="relative">
              <div className="flex items-end gap-2">
                <Textarea
                  ref={textareaRef}
                  value={input}
                  onChange={handleTextareaChange}
                  onKeyDown={handleKeyDown}
                  placeholder="Describe your project, tech stack, and what you need Claude Code to help with..."
                  disabled={isLoading}
                  rows={1}
                  className="flex-1 resize-none border-border/60 bg-muted/20 focus-visible:border-emerald-500/50 focus-visible:ring-emerald-500/20 rounded-xl px-4 py-3 text-sm min-h-[44px] max-h-[160px] leading-relaxed placeholder:text-muted-foreground/50"
                />
                <Button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  size="icon"
                  className="shrink-0 w-11 h-11 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-500/20 disabled:opacity-40 disabled:shadow-none transition-all"
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </form>

            {/* Suggestion Chips */}
            {messages.length === 0 && !isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-3 flex flex-wrap gap-2"
              >
                {suggestions.map((suggestion, i) => (
                  <button
                    key={i}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="text-xs text-muted-foreground bg-muted/50 hover:bg-muted hover:text-foreground border border-border/60 hover:border-border rounded-lg px-3 py-1.5 transition-all truncate max-w-full text-left"
                  >
                    {suggestion}
                  </button>
                ))}
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
