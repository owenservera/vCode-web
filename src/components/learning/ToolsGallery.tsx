'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  FileText, Search, Globe, Terminal, Cpu, MessageSquare,
  Users, GitBranch, ClipboardCheck, Eye, Lock, Clock,
  Wrench, HelpCircle, Briefcase, Layers, ArrowUpDown,
} from 'lucide-react';

const categories = [
  {
    id: 'filesystem',
    label: 'File System',
    icon: FileText,
    color: 'from-emerald-500 to-teal-500',
    tools: [
      { name: 'FileReadTool', desc: 'Read files (text, images, PDFs, notebooks). Supports line ranges', readOnly: true },
      { name: 'FileWriteTool', desc: 'Create or overwrite files', readOnly: false },
      { name: 'FileEditTool', desc: 'Partial file modification via string replacement', readOnly: false },
      { name: 'GlobTool', desc: 'Find files matching glob patterns (e.g. **/*.ts)', readOnly: true },
      { name: 'GrepTool', desc: 'Content search using ripgrep (regex-capable)', readOnly: true },
      { name: 'NotebookEditTool', desc: 'Edit Jupyter notebook cells', readOnly: false },
      { name: 'TodoWriteTool', desc: 'Write to a structured todo/task file', readOnly: false },
    ],
  },
  {
    id: 'execution',
    label: 'Execution',
    icon: Terminal,
    color: 'from-amber-500 to-orange-500',
    tools: [
      { name: 'BashTool', desc: 'Execute shell commands in bash', readOnly: false },
      { name: 'PowerShellTool', desc: 'Execute PowerShell commands (Windows)', readOnly: false },
      { name: 'REPLTool', desc: 'Run code in a REPL session (Python, Node, etc.)', readOnly: false },
    ],
  },
  {
    id: 'agents',
    label: 'Agents & Teams',
    icon: Users,
    color: 'from-violet-500 to-purple-500',
    tools: [
      { name: 'AgentTool', desc: 'Spawn a sub-agent for complex tasks', readOnly: false },
      { name: 'SendMessageTool', desc: 'Send messages between agents', readOnly: false },
      { name: 'TeamCreateTool', desc: 'Create a team of parallel agents', readOnly: false },
      { name: 'TeamDeleteTool', desc: 'Remove a team agent', readOnly: false },
    ],
  },
  {
    id: 'mode',
    label: 'Mode & State',
    icon: Layers,
    color: 'from-cyan-500 to-sky-500',
    tools: [
      { name: 'EnterPlanModeTool', desc: 'Switch to planning mode (no execution)', readOnly: true },
      { name: 'ExitPlanModeTool', desc: 'Exit planning mode, resume execution', readOnly: false },
      { name: 'EnterWorktreeTool', desc: 'Isolate work in a git worktree', readOnly: false },
      { name: 'ExitWorktreeTool', desc: 'Exit worktree isolation', readOnly: false },
      { name: 'SleepTool', desc: 'Pause execution (proactive mode)', readOnly: true },
    ],
  },
  {
    id: 'web',
    label: 'Web',
    icon: Globe,
    color: 'from-rose-500 to-red-500',
    tools: [
      { name: 'WebFetchTool', desc: 'Fetch content from a URL', readOnly: true },
      { name: 'WebSearchTool', desc: 'Search the web', readOnly: true },
    ],
  },
  {
    id: 'mcp',
    label: 'MCP',
    icon: Cpu,
    color: 'from-fuchsia-500 to-pink-500',
    tools: [
      { name: 'MCPTool', desc: 'Invoke tools on connected MCP servers', readOnly: true },
      { name: 'ListMcpResourcesTool', desc: 'List resources exposed by MCP servers', readOnly: true },
      { name: 'ReadMcpResourceTool', desc: 'Read a specific MCP resource', readOnly: true },
      { name: 'McpAuthTool', desc: 'Handle MCP server authentication', readOnly: false },
      { name: 'ToolSearchTool', desc: 'Discover deferred tools from MCP servers', readOnly: true },
    ],
  },
  {
    id: 'tasks',
    label: 'Task Management',
    icon: ClipboardCheck,
    color: 'from-lime-500 to-green-500',
    tools: [
      { name: 'TaskCreateTool', desc: 'Create a new background task', readOnly: false },
      { name: 'TaskUpdateTool', desc: 'Update task status', readOnly: false },
      { name: 'TaskGetTool', desc: 'Get details of a specific task', readOnly: true },
      { name: 'TaskListTool', desc: 'List all tasks', readOnly: true },
      { name: 'TaskOutputTool', desc: 'Get output from a completed task', readOnly: true },
      { name: 'TaskStopTool', desc: 'Stop a running task', readOnly: false },
    ],
  },
  {
    id: 'utility',
    label: 'Utility',
    icon: Wrench,
    color: 'from-teal-500 to-emerald-500',
    tools: [
      { name: 'AskUserQuestionTool', desc: 'Prompt the user for input during execution', readOnly: true },
      { name: 'BriefTool', desc: 'Generate a brief/summary', readOnly: true },
      { name: 'ConfigTool', desc: 'Read or modify Claude Code configuration', readOnly: false },
      { name: 'LSPTool', desc: 'Language Server Protocol operations', readOnly: true },
      { name: 'SkillTool', desc: 'Execute a registered skill', readOnly: true },
      { name: 'ScheduleCronTool', desc: 'Create a scheduled cron trigger', readOnly: false },
      { name: 'RemoteTriggerTool', desc: 'Fire a remote trigger', readOnly: false },
      { name: 'SyntheticOutputTool', desc: 'Generate structured output', readOnly: true },
    ],
  },
];

export default function ToolsGallery() {
  const [activeCategory, setActiveCategory] = useState('filesystem');
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  const activeTools = categories.find((c) => c.id === activeCategory)?.tools || [];

  return (
    <section id="tools" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="text-xs font-mono text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full">
            Tools
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-4">Agent Tools Gallery</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Every capability Claude can invoke is a self-contained tool with input schema,
            permission model, and execution logic. <span className="font-mono text-xs">buildTool()</span> is the factory.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-lg'
                    : 'bg-card border border-border text-muted-foreground hover:text-foreground hover:bg-accent'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {cat.label}
                <span className={`text-xs ${isActive ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                  ({cat.tools.length})
                </span>
              </button>
            );
          })}
        </div>

        {/* Tool List */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid gap-3 sm:grid-cols-2"
        >
          {activeTools.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="bg-card border border-border rounded-xl p-4 hover:border-emerald-500/30 transition-colors"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <code className="text-sm font-mono font-medium text-emerald-500">{tool.name}</code>
                  <p className="text-sm text-muted-foreground mt-1">{tool.desc}</p>
                </div>
                <span
                  className={`shrink-0 text-[10px] font-mono px-2 py-0.5 rounded-full ${
                    tool.readOnly
                      ? 'bg-emerald-500/10 text-emerald-500'
                      : 'bg-amber-500/10 text-amber-500'
                  }`}
                >
                  {tool.readOnly ? 'READ' : 'WRITE'}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Tool Pattern */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-card border border-border rounded-2xl p-6"
        >
          <h3 className="text-base font-semibold mb-4 flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-emerald-500" />
            Tool Definition Pattern
          </h3>
          <pre className="text-xs sm:text-sm font-mono bg-muted/50 rounded-xl p-4 overflow-x-auto text-foreground/80">
{`export const MyTool = buildTool({
  name: 'MyTool',
  aliases: ['my_tool'],
  description: 'What this tool does',
  inputSchema: z.object({
    param: z.string(),
  }),
  async call(args, context, canUseTool, parentMessage, onProgress) {
    // Execute and return { data: result, newMessages?: [...] }
  },
  async checkPermissions(input, context) { /* Permission checks */ },
  isConcurrencySafe(input) { /* Can run in parallel? */ },
  isReadOnly(input) { /* Non-destructive? */ },
  prompt(options) { /* System prompt injection */ },
  renderToolUseMessage(input, options) { /* UI for invocation */ },
  renderToolResultMessage(content, progress, options) { /* UI for result */ },
})`}
          </pre>
        </motion.div>
      </div>
    </section>
  );
}
