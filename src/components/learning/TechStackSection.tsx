'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const techStack = [
  {
    category: 'Core',
    items: [
      { name: 'Bun', desc: 'JavaScript runtime & bundler', color: 'bg-pink-500/10 text-pink-500' },
      { name: 'TypeScript', desc: 'Strict mode, 512K+ lines', color: 'bg-sky-500/10 text-sky-500' },
      { name: 'React 19', desc: 'UI rendering framework', color: 'bg-cyan-500/10 text-cyan-500' },
      { name: 'Ink', desc: 'React renderer for the terminal', color: 'bg-violet-500/10 text-violet-500' },
    ],
  },
  {
    category: 'CLI & Parsing',
    items: [
      { name: 'Commander.js', desc: 'CLI argument parser', color: 'bg-emerald-500/10 text-emerald-500' },
      { name: 'Chalk', desc: 'Terminal string styling', color: 'bg-amber-500/10 text-amber-500' },
      { name: 'figures', desc: 'Terminal symbols & icons', color: 'bg-lime-500/10 text-lime-500' },
    ],
  },
  {
    category: 'Validation & Schema',
    items: [
      { name: 'Zod v4', desc: 'Schema validation (input schemas, config)', color: 'bg-violet-500/10 text-violet-500' },
      { name: 'YAML', desc: 'Config file parsing', color: 'bg-orange-500/10 text-orange-500' },
    ],
  },
  {
    category: 'Search & Code',
    items: [
      { name: 'ripgrep', desc: 'Fast content search (GrepTool)', color: 'bg-emerald-500/10 text-emerald-500' },
      { name: 'highlight.js', desc: 'Syntax highlighting', color: 'bg-sky-500/10 text-sky-500' },
      { name: 'diff', desc: 'File diff computation', color: 'bg-rose-500/10 text-rose-500' },
    ],
  },
  {
    category: 'API & Protocols',
    items: [
      { name: 'Anthropic SDK', desc: 'Claude API client', color: 'bg-amber-500/10 text-amber-500' },
      { name: 'MCP SDK', desc: 'Model Context Protocol', color: 'bg-fuchsia-500/10 text-fuchsia-500' },
      { name: 'LSP', desc: 'Language Server Protocol', color: 'bg-teal-500/10 text-teal-500' },
      { name: 'OAuth 2.0', desc: 'Authentication flow', color: 'bg-cyan-500/10 text-cyan-500' },
    ],
  },
  {
    category: 'Telemetry',
    items: [
      { name: 'OpenTelemetry', desc: 'Distributed tracing & metrics', color: 'bg-emerald-500/10 text-emerald-500' },
      { name: 'GrowthBook', desc: 'Feature flags & A/B testing', color: 'bg-violet-500/10 text-violet-500' },
    ],
  },
  {
    category: 'Terminal & UI',
    items: [
      { name: 'xterm.js', desc: 'Terminal emulator in browser', color: 'bg-sky-500/10 text-sky-500' },
      { name: 'node-pty', desc: 'Pseudo-terminal for shell exec', color: 'bg-lime-500/10 text-lime-500' },
      { name: 'ws', desc: 'WebSocket for IDE bridge', color: 'bg-rose-500/10 text-rose-500' },
    ],
  },
  {
    category: 'Utilities',
    items: [
      { name: 'execa', desc: 'Process execution', color: 'bg-amber-500/10 text-amber-500' },
      { name: 'axios', desc: 'HTTP client', color: 'bg-cyan-500/10 text-cyan-500' },
      { name: ' Fuse.js', desc: 'Fuzzy search', color: 'bg-teal-500/10 text-teal-500' },
      { name: 'marked', desc: 'Markdown rendering', color: 'bg-orange-500/10 text-orange-500' },
    ],
  },
];

const designPatterns = [
  { name: 'Pipeline Model', desc: 'User Input → CLI → Query Engine → LLM → Tool Loop → UI' },
  { name: 'Tool Factory', desc: 'buildTool() creates self-contained tool modules' },
  { name: 'Feature Flags', desc: 'bun:bundle for dead-code elimination at build time' },
  { name: 'Lazy Loading', desc: 'Dynamic import() for heavy modules (OTel ~400KB, gRPC ~700KB)' },
  { name: 'Parallel Prefetch', desc: 'Side-effects fire before heavy module evaluation' },
  { name: 'Agent Swarms', desc: 'Multi-agent orchestration via coordinator + teams' },
  { name: 'Permission Gates', desc: 'Every tool invocation passes through centralized check' },
  { name: 'Plugin Architecture', desc: 'Extensible via installable plugins with marketplace' },
  { name: 'ESM Convention', desc: '.js extensions for .ts files (Bun convention)' },
  { name: 'React Hooks', desc: '~80 custom hooks for permissions, IDE, input, notifications' },
];

export default function TechStackSection() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <section id="techstack" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="text-xs font-mono text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full">
            Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-4">Tech Stack & Patterns</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            The technologies and design patterns that power Claude Code.
          </p>
        </motion.div>

        {/* Tech Stack Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-16">
          {techStack.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: gi * 0.05 }}
              className="bg-card border border-border rounded-2xl p-4"
            >
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                {group.category}
              </h3>
              <div className="space-y-2">
                {group.items.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${item.color}`}>
                      {item.name}
                    </span>
                    <span className="text-xs text-muted-foreground truncate">{item.desc}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Design Patterns */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-lg font-semibold mb-6 text-center">Design Patterns</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {designPatterns.map((pattern, i) => (
              <motion.div
                key={pattern.name}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="flex items-start gap-3 bg-card border border-border rounded-xl p-3"
              >
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0 mt-2" />
                <div>
                  <code className="text-sm font-medium">{pattern.name}</code>
                  <p className="text-xs text-muted-foreground">{pattern.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
