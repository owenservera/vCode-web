'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  PenTool, Search, Bug, GitBranch, ShieldCheck, Users, Globe, Settings,
  Brain, Puzzle, ChevronRight, Wrench, Terminal, Cpu, Layers,
  Zap, ArrowRight, X, FileText, MessageSquare, Eye, Lightbulb,
  Code2, Workflow, Box, Target, Sparkles,
} from 'lucide-react';

/* ═══════════════════════════════════════════════════════
   10 CORE USE CASES
   ═══════════════════════════════════════════════════════ */
const useCases = [
  {
    id: 'code-gen',
    name: 'Code Generation & Editing',
    icon: PenTool,
    color: 'from-emerald-500 to-teal-500',
    accent: 'bg-emerald-500',
    accentText: 'text-emerald-500',
    accentBg: 'bg-emerald-500/10',
    description: 'Write, create, and modify code across any language. From single-line fixes to entire module generation.',
    tools: [
      { name: 'FileWriteTool', type: 'write' },
      { name: 'FileEditTool', type: 'write' },
      { name: 'NotebookEditTool', type: 'write' },
      { name: 'BashTool', type: 'execute' },
      { name: 'REPLTool', type: 'execute' },
      { name: 'LSPTool', type: 'analyze' },
      { name: 'TodoWriteTool', type: 'write' },
    ],
    commands: ['/commit', '/commit-push-pr'],
    subsystems: ['QueryEngine', 'Permissions'],
    skills: ['batch', 'loop'],
    flow: [
      'User describes desired code',
      'Claude plans via QueryEngine',
      'Reads existing context (FileRead/Grep)',
      'Generates code (FileWrite/Edit)',
      'Permission check on writes',
      'Runs tests (Bash/REPL)',
      'Iterates until green',
    ],
  },
  {
    id: 'nav-understand',
    name: 'Code Navigation & Understanding',
    icon: Search,
    color: 'from-cyan-500 to-sky-500',
    accent: 'bg-cyan-500',
    accentText: 'text-cyan-500',
    accentBg: 'bg-cyan-500/10',
    description: 'Explore, search, and deeply understand large codebases — find files, trace dependencies, comprehend architecture.',
    tools: [
      { name: 'FileReadTool', type: 'read' },
      { name: 'GlobTool', type: 'search' },
      { name: 'GrepTool', type: 'search' },
      { name: 'LSPTool', type: 'analyze' },
      { name: 'BriefTool', type: 'analyze' },
    ],
    commands: ['/diff', '/context'],
    subsystems: ['Memory', 'Services/LSP'],
    skills: ['verify'],
    flow: [
      'User asks about codebase',
      'Glob discovers file structure',
      'Grep searches for patterns',
      'FileRead inspects specific files',
      'LSP provides symbol analysis',
      'Memory provides CLAUDE.md context',
      'Brief generates summary',
    ],
  },
  {
    id: 'debug',
    name: 'Debugging & Troubleshooting',
    icon: Bug,
    color: 'from-amber-500 to-orange-500',
    accent: 'bg-amber-500',
    accentText: 'text-amber-500',
    accentBg: 'bg-amber-500/10',
    description: 'Identify, diagnose, and resolve bugs. Read error messages, trace stack traces, test fixes interactively.',
    tools: [
      { name: 'BashTool', type: 'execute' },
      { name: 'REPLTool', type: 'execute' },
      { name: 'FileReadTool', type: 'read' },
      { name: 'GrepTool', type: 'search' },
      { name: 'FileEditTool', type: 'write' },
      { name: 'GlobTool', type: 'search' },
    ],
    commands: ['/bughunter', '/doctor'],
    subsystems: ['Skills', 'Services'],
    skills: ['debug', 'loop'],
    flow: [
      'User reports error or bug',
      'Claude reads error output',
      'Grep traces error in source',
      'LSP analyzes symbol references',
      'Formulates hypothesis',
      'Edits fix (FileEdit)',
      'Tests in REPL/Bash',
      'Iterates if needed (loop skill)',
    ],
  },
  {
    id: 'git-vc',
    name: 'Git & Version Control',
    icon: GitBranch,
    color: 'from-rose-500 to-red-500',
    accent: 'bg-rose-500',
    accentText: 'text-rose-500',
    accentBg: 'bg-rose-500/10',
    description: 'Full git workflow — commits, branches, PRs, diffs, rebases, and history navigation.',
    tools: [
      { name: 'BashTool', type: 'execute' },
      { name: 'EnterWorktreeTool', type: 'mode' },
      { name: 'ExitWorktreeTool', type: 'mode' },
    ],
    commands: ['/commit', '/commit-push-pr', '/branch', '/diff', '/pr_comments', '/rewind'],
    subsystems: ['Permissions'],
    skills: ['verify'],
    flow: [
      'User requests git operation',
      'BashTool executes git commands',
      '/diff previews changes',
      '/commit generates commit message',
      '/commit-push-pr pushes + creates PR',
      'Worktree isolates risky changes',
      '/pr_comments addresses reviews',
    ],
  },
  {
    id: 'review-quality',
    name: 'Code Review & Quality',
    icon: ShieldCheck,
    color: 'from-violet-500 to-purple-500',
    accent: 'bg-violet-500',
    accentText: 'text-violet-500',
    accentBg: 'bg-violet-500/10',
    description: 'AI-powered code reviews, security audits, architectural advice, and automated bug detection.',
    tools: [
      { name: 'FileReadTool', type: 'read' },
      { name: 'GrepTool', type: 'search' },
      { name: 'GlobTool', type: 'search' },
      { name: 'BashTool', type: 'execute' },
    ],
    commands: ['/review', '/security-review', '/advisor', '/bughunter'],
    subsystems: ['Permissions', 'Skills'],
    skills: ['verify'],
    flow: [
      'User triggers review command',
      'Bash reads git diff/staged files',
      'Claude analyzes each change',
      'Security patterns checked',
      'Architectural alignment verified',
      'Review rendered as JSX output',
      'Suggestions offered inline',
    ],
  },
  {
    id: 'multi-agent',
    name: 'Multi-Agent Collaboration',
    icon: Users,
    color: 'from-fuchsia-500 to-pink-500',
    accent: 'bg-fuchsia-500',
    accentText: 'text-fuchsia-500',
    accentBg: 'bg-fuchsia-500/10',
    description: 'Spawn sub-agents, create parallel teams, and coordinate complex multi-step tasks across agents.',
    tools: [
      { name: 'AgentTool', type: 'agent' },
      { name: 'SendMessageTool', type: 'agent' },
      { name: 'TeamCreateTool', type: 'agent' },
      { name: 'TeamDeleteTool', type: 'agent' },
      { name: 'TaskCreateTool', type: 'task' },
      { name: 'TaskUpdateTool', type: 'task' },
      { name: 'TaskGetTool', type: 'task' },
      { name: 'TaskListTool', type: 'task' },
      { name: 'TaskOutputTool', type: 'task' },
      { name: 'TaskStopTool', type: 'task' },
    ],
    commands: [],
    subsystems: ['Coordinator'],
    skills: ['batch'],
    flow: [
      'Complex task identified',
      'Claude spawns AgentTool(s)',
      'Each agent gets specific context',
      'Agents work in parallel',
      'TaskCreate/Update tracks progress',
      'SendMessage coordinates findings',
      'Results merged and synthesized',
    ],
  },
  {
    id: 'web-research',
    name: 'Web Research & Integration',
    icon: Globe,
    color: 'from-teal-500 to-emerald-500',
    accent: 'bg-teal-500',
    accentText: 'text-teal-500',
    accentBg: 'bg-teal-500/10',
    description: 'Search the web, fetch documentation, and integrate with external services via MCP protocol.',
    tools: [
      { name: 'WebFetchTool', type: 'web' },
      { name: 'WebSearchTool', type: 'web' },
      { name: 'MCPTool', type: 'mcp' },
      { name: 'ListMcpResourcesTool', type: 'mcp' },
      { name: 'ReadMcpResourceTool', type: 'mcp' },
      { name: 'McpAuthTool', type: 'mcp' },
      { name: 'ToolSearchTool', type: 'mcp' },
    ],
    commands: ['/mcp'],
    subsystems: ['MCP'],
    skills: [],
    flow: [
      'User asks about external topic',
      'WebSearch queries the web',
      'WebFetch retrieves page content',
      'MCP connects to external servers',
      'ToolSearch discovers available tools',
      'Results synthesized into answer',
      'MCP resources cached for reuse',
    ],
  },
  {
    id: 'config-setup',
    name: 'Project Configuration & Setup',
    icon: Settings,
    color: 'from-slate-500 to-gray-600',
    accent: 'bg-slate-500',
    accentText: 'text-slate-500',
    accentBg: 'bg-slate-500/10',
    description: 'Configure environments, manage permissions, switch models, and diagnose setup issues.',
    tools: [
      { name: 'ConfigTool', type: 'config' },
      { name: 'BashTool', type: 'execute' },
      { name: 'AskUserQuestionTool', type: 'interact' },
    ],
    commands: ['/config', '/permissions', '/model', '/effort', '/theme', '/vim', '/doctor', '/status', '/version', '/cost'],
    subsystems: ['Services', 'Memory'],
    skills: [],
    flow: [
      'User requests configuration change',
      'ConfigTool reads/writes settings',
      '/permissions manages tool rules',
      '/model switches active model',
      '/doctor runs diagnostics',
      '/cost displays token usage',
      'Settings persisted to disk',
    ],
  },
  {
    id: 'knowledge-mgmt',
    name: 'Knowledge & Context Management',
    icon: Brain,
    color: 'from-amber-400 to-yellow-500',
    accent: 'bg-amber-500',
    accentText: 'text-amber-500',
    accentBg: 'bg-amber-500/10',
    description: 'Manage persistent memory, session history, conversation context, and knowledge persistence across sessions.',
    tools: [
      { name: 'TodoWriteTool', type: 'write' },
      { name: 'FileReadTool', type: 'read' },
      { name: 'FileWriteTool', type: 'write' },
      { name: 'BriefTool', type: 'analyze' },
    ],
    commands: ['/compact', '/context', '/resume', '/session', '/share', '/clear', '/stats'],
    subsystems: ['Memory'],
    skills: [],
    flow: [
      'Conversations auto-extract memories',
      'CLAUDE.md stores project knowledge',
      'Memory system finds relevant context',
      '/compact compresses long sessions',
      '/resume restores past sessions',
      '/context visualizes what Claude knows',
      '/session manages multiple sessions',
    ],
  },
  {
    id: 'extensibility',
    name: 'Extensibility & Integration',
    icon: Puzzle,
    color: 'from-indigo-500 to-blue-500',
    accent: 'bg-indigo-500',
    accentText: 'text-indigo-500',
    accentBg: 'bg-indigo-500/10',
    description: 'Extend Claude Code via plugins, skills, MCP servers, IDE bridges, and automation triggers.',
    tools: [
      { name: 'SkillTool', type: 'extend' },
      { name: 'MCPTool', type: 'mcp' },
      { name: 'ToolSearchTool', type: 'mcp' },
      { name: 'RemoteTriggerTool', type: 'extend' },
      { name: 'ScheduleCronTool', type: 'extend' },
    ],
    commands: ['/mcp', '/plugin', '/skills', '/reload-plugins', '/bridge', '/ide', '/desktop', '/mobile', '/teleport'],
    subsystems: ['Bridge', 'MCP', 'Plugins', 'Skills', 'Voice'],
    skills: [],
    flow: [
      'User installs plugin via /plugin',
      'Plugin contributes tools/commands',
      'MCP servers add external tools',
      'Skills bundle reusable workflows',
      'Bridge connects to IDE (VS Code)',
      '/teleport moves across devices',
      'Cron enables scheduled triggers',
    ],
  },
];

const toolTypeColors: Record<string, string> = {
  read: 'bg-cyan-500/10 text-cyan-500',
  write: 'bg-emerald-500/10 text-emerald-500',
  execute: 'bg-amber-500/10 text-amber-500',
  search: 'bg-sky-500/10 text-sky-500',
  analyze: 'bg-violet-500/10 text-violet-500',
  agent: 'bg-fuchsia-500/10 text-fuchsia-500',
  task: 'bg-pink-500/10 text-pink-500',
  web: 'bg-teal-500/10 text-teal-500',
  mcp: 'bg-rose-500/10 text-rose-500',
  mode: 'bg-slate-500/10 text-slate-500',
  config: 'bg-gray-500/10 text-gray-500',
  interact: 'bg-orange-500/10 text-orange-500',
  extend: 'bg-indigo-500/10 text-indigo-500',
};

/* ═══════════════════════════════════════════════════════
   USE CASE CARD
   ═══════════════════════════════════════════════════════ */
function UseCaseCard({
  useCase,
  index,
  isSelected,
  onClick,
}: {
  useCase: typeof useCases[0];
  index: number;
  isSelected: boolean;
  onClick: () => void;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });
  const Icon = useCase.icon;

  const totalCapabilities =
    useCase.tools.length +
    useCase.commands.length +
    useCase.subsystems.length +
    useCase.skills.length;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      onClick={onClick}
      className={`relative cursor-pointer group rounded-2xl border transition-all duration-300 overflow-hidden ${
        isSelected
          ? 'border-primary ring-2 ring-primary/20 shadow-xl shadow-primary/5'
          : 'border-border hover:border-border/80 hover:shadow-lg'
      }`}
    >
      {/* Gradient top bar */}
      <div className={`h-1 w-full bg-gradient-to-r ${useCase.color}`} />

      <div className="bg-card p-5">
        {/* Header */}
        <div className="flex items-start gap-3 mb-3">
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${useCase.color} flex items-center justify-center shadow-lg shrink-0`}>
            <Icon className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm leading-tight">{useCase.name}</h3>
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{useCase.description}</p>
          </div>
        </div>

        {/* Capability counts */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {useCase.tools.length > 0 && (
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500">
              {useCase.tools.length} tools
            </span>
          )}
          {useCase.commands.length > 0 && (
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500">
              {useCase.commands.length} commands
            </span>
          )}
          {useCase.subsystems.length > 0 && (
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-500">
              {useCase.subsystems.length} subsystems
            </span>
          )}
          {useCase.skills.length > 0 && (
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-500">
              {useCase.skills.length} skills
            </span>
          )}
        </div>

        {/* Bottom bar */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            {totalCapabilities} capabilities
          </span>
          <ChevronRight
            className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${
              isSelected ? 'rotate-90' : 'group-hover:translate-x-0.5'
            }`}
          />
        </div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════
   USE CASE DETAIL PANEL
   ═══════════════════════════════════════════════════════ */
function UseCaseDetail({
  useCase,
  onClose,
}: {
  useCase: typeof useCases[0];
  onClose: () => void;
}) {
  const Icon = useCase.icon;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.98 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 backdrop-blur-sm overflow-y-auto py-8 px-4"
        onClick={onClose}
      >
        <motion.div
          onClick={(e) => e.stopPropagation()}
          className="bg-background border border-border rounded-2xl shadow-2xl max-w-4xl w-full overflow-hidden my-auto"
        >
          {/* Header */}
          <div className="relative">
            <div className={`h-2 w-full bg-gradient-to-r ${useCase.color}`} />
            <div className="p-6 pb-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${useCase.color} flex items-center justify-center shadow-lg shrink-0`}>
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">{useCase.name}</h2>
                    <p className="text-sm text-muted-foreground mt-1 max-w-xl">{useCase.description}</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="shrink-0 w-8 h-8 rounded-lg bg-muted flex items-center justify-center hover:bg-accent transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="px-6 pb-6 space-y-6">
            {/* Capability Summary Bar */}
            <div className="grid grid-cols-4 gap-3">
              {[
                { label: 'Tools', count: useCase.tools.length, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
                { label: 'Commands', count: useCase.commands.length, color: 'text-amber-500', bg: 'bg-amber-500/10' },
                { label: 'Subsystems', count: useCase.subsystems.length, color: 'text-violet-500', bg: 'bg-violet-500/10' },
                { label: 'Skills', count: useCase.skills.length, color: 'text-cyan-500', bg: 'bg-cyan-500/10' },
              ].map((stat) => (
                <div key={stat.label} className={`${stat.bg} rounded-xl p-3 text-center`}>
                  <div className={`text-2xl font-bold ${stat.color}`}>{stat.count}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Two column: Tools + Commands */}
            <div className="grid gap-6 md:grid-cols-2">
              {/* Mapped Tools */}
              <div className="bg-card border border-border rounded-xl p-4">
                <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                  <Wrench className="h-4 w-4 text-emerald-500" />
                  Mapped Tools
                </h3>
                <div className="space-y-1.5 max-h-64 overflow-y-auto">
                  {useCase.tools.map((tool) => (
                    <div key={tool.name} className="flex items-center justify-between gap-2">
                      <code className="text-xs font-mono text-foreground/80 truncate">{tool.name}</code>
                      <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full shrink-0 ${toolTypeColors[tool.type] || 'bg-muted text-muted-foreground'}`}>
                        {tool.type}
                      </span>
                    </div>
                  ))}
                  {useCase.tools.length === 0 && (
                    <p className="text-xs text-muted-foreground italic">No direct tools — uses natural language prompts</p>
                  )}
                </div>
              </div>

              {/* Mapped Commands */}
              <div className="bg-card border border-border rounded-xl p-4">
                <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-amber-500" />
                  Mapped Commands
                </h3>
                <div className="space-y-1.5 max-h-64 overflow-y-auto">
                  {useCase.commands.map((cmd) => (
                    <div key={cmd} className="flex items-center gap-2">
                      <code className="text-xs font-mono text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded whitespace-nowrap">
                        {cmd}
                      </code>
                    </div>
                  ))}
                  {useCase.commands.length === 0 && (
                    <p className="text-xs text-muted-foreground italic">No direct commands — agent-driven behavior</p>
                  )}
                </div>

                {/* Subsystems */}
                {useCase.subsystems.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-border">
                    <h4 className="text-xs font-semibold mb-2 flex items-center gap-2">
                      <Cpu className="h-3.5 w-3.5 text-violet-500" />
                      Involved Subsystems
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {useCase.subsystems.map((sub) => (
                        <span key={sub} className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-500">
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Skills */}
                {useCase.skills.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-border">
                    <h4 className="text-xs font-semibold mb-2 flex items-center gap-2">
                      <Sparkles className="h-3.5 w-3.5 text-cyan-500" />
                      Leveraged Skills
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {useCase.skills.map((skill) => (
                        <span key={skill} className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-500">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Workflow / Data Flow */}
            <div className="bg-card border border-border rounded-xl p-5">
              <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
                <Workflow className="h-4 w-4 text-emerald-500" />
                Typical Workflow
              </h3>
              <div className="space-y-0">
                {useCase.flow.map((step, i) => (
                  <div key={i} className="flex items-start gap-3">
                    {/* Step number + connector */}
                    <div className="flex flex-col items-center">
                      <div className={`w-6 h-6 rounded-full ${useCase.accent} flex items-center justify-center shrink-0`}>
                        <span className="text-[10px] font-bold text-white">{i + 1}</span>
                      </div>
                      {i < useCase.flow.length - 1 && (
                        <div className="w-0.5 h-8 bg-border" />
                      )}
                    </div>
                    <div className="pt-0.5 pb-3">
                      <p className="text-sm text-foreground/80">{step}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ═══════════════════════════════════════════════════════
   CAPABILITY MATRIX
   ═══════════════════════════════════════════════════════ */
function CapabilityMatrix() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  // Cross-cutting capabilities that appear in multiple use cases
  const crossCutting = [
    {
      capability: 'FileReadTool',
      useCases: ['Code Navigation', 'Debugging', 'Code Review', 'Knowledge Mgmt'],
      icon: FileText,
      color: 'bg-cyan-500',
    },
    {
      capability: 'BashTool',
      useCases: ['Code Generation', 'Debugging', 'Git & VCS', 'Code Review', 'Config & Setup'],
      icon: Terminal,
      color: 'bg-amber-500',
    },
    {
      capability: 'GrepTool',
      useCases: ['Code Navigation', 'Debugging', 'Code Review'],
      icon: Search,
      color: 'bg-sky-500',
    },
    {
      capability: 'FileEditTool',
      useCases: ['Code Generation', 'Debugging'],
      icon: PenTool,
      color: 'bg-emerald-500',
    },
    {
      capability: 'GlobTool',
      useCases: ['Code Navigation', 'Debugging', 'Code Review'],
      icon: Layers,
      color: 'bg-teal-500',
    },
    {
      capability: 'MCPTool',
      useCases: ['Web Research', 'Extensibility'],
      icon: Cpu,
      color: 'bg-rose-500',
    },
    {
      capability: 'QueryEngine',
      useCases: ['Code Generation', 'Code Review', 'Debugging'],
      icon: Zap,
      color: 'bg-orange-500',
    },
    {
      capability: 'Permissions',
      useCases: ['Code Generation', 'Git & VCS', 'Code Review'],
      icon: ShieldCheck,
      color: 'bg-violet-500',
    },
  ];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="mt-20"
    >
      <div className="text-center mb-10">
        <h3 className="text-xl font-bold mb-2 flex items-center justify-center gap-2">
          <Target className="h-5 w-5 text-emerald-500" />
          Cross-Cutting Capability Matrix
        </h3>
        <p className="text-sm text-muted-foreground max-w-lg mx-auto">
          Core capabilities that span multiple use cases — the building blocks of Claude Code&apos;s versatility.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {crossCutting.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.capability}
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.06 }}
              className="bg-card border border-border rounded-xl p-4"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-7 h-7 rounded-lg ${item.color} flex items-center justify-center`}>
                  <Icon className="h-3.5 w-3.5 text-white" />
                </div>
                <code className="text-xs font-mono font-medium truncate">{item.capability}</code>
              </div>
              <div className="flex flex-wrap gap-1">
                {item.useCases.map((uc) => (
                  <span key={uc} className="text-[10px] px-1.5 py-0.5 rounded-full bg-muted text-muted-foreground">
                    {uc}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════
   CAPABILITY DISTRIBUTION CHART
   ═══════════════════════════════════════════════════════ */
function DistributionChart() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const totalTools = useCases.reduce((sum, uc) => sum + uc.tools.length, 0);
  const totalCommands = useCases.reduce((sum, uc) => sum + uc.commands.length, 0);
  const totalSubsystems = useCases.reduce((sum, uc) => sum + uc.subsystems.length, 0);
  const totalSkills = useCases.reduce((sum, uc) => sum + uc.skills.length, 0);

  const distribution = [
    { label: 'Code Generation', tools: 7, commands: 2, subsystems: 2, skills: 2 },
    { label: 'Navigation', tools: 5, commands: 2, subsystems: 2, skills: 1 },
    { label: 'Debugging', tools: 6, commands: 2, subsystems: 2, skills: 2 },
    { label: 'Git & VCS', tools: 3, commands: 6, subsystems: 1, skills: 1 },
    { label: 'Code Review', tools: 4, commands: 4, subsystems: 2, skills: 1 },
    { label: 'Multi-Agent', tools: 10, commands: 0, subsystems: 1, skills: 1 },
    { label: 'Web Research', tools: 7, commands: 1, subsystems: 1, skills: 0 },
    { label: 'Config & Setup', tools: 3, commands: 10, subsystems: 2, skills: 0 },
    { label: 'Knowledge Mgmt', tools: 4, commands: 7, subsystems: 1, skills: 0 },
    { label: 'Extensibility', tools: 5, commands: 9, subsystems: 5, skills: 0 },
  ];

  const maxTotal = Math.max(...distribution.map((d) => d.tools + d.commands + d.subsystems + d.skills));

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="mt-16 bg-card border border-border rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-base font-semibold flex items-center gap-2">
          <Box className="h-4 w-4 text-emerald-500" />
          Capability Distribution per Use Case
        </h3>
        <div className="flex gap-3 text-[10px]">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500" />Tools</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500" />Commands</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-violet-500" />Systems</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-cyan-500" />Skills</span>
        </div>
      </div>

      <div className="space-y-3">
        {distribution.map((d, i) => {
          const total = d.tools + d.commands + d.subsystems + d.skills;
          const pct = (total / maxTotal) * 100;
          return (
            <div key={d.label} className="flex items-center gap-3">
              <span className="text-xs text-muted-foreground w-28 shrink-0 truncate">{d.label}</span>
              <div className="flex-1 h-6 bg-muted/50 rounded-lg overflow-hidden flex relative">
                <motion.div
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${(d.tools / maxTotal) * 100}%` } : {}}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                  className="h-full bg-emerald-500 rounded-l-lg"
                />
                <motion.div
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${(d.commands / maxTotal) * 100}%` } : {}}
                  transition={{ duration: 0.6, delay: i * 0.05 + 0.1 }}
                  className="h-full bg-amber-500"
                />
                <motion.div
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${(d.subsystems / maxTotal) * 100}%` } : {}}
                  transition={{ duration: 0.6, delay: i * 0.05 + 0.2 }}
                  className="h-full bg-violet-500"
                />
                <motion.div
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${(d.skills / maxTotal) * 100}%` } : {}}
                  transition={{ duration: 0.6, delay: i * 0.05 + 0.3 }}
                  className="h-full bg-cyan-500 rounded-r-lg"
                />
              </div>
              <span className="text-xs font-mono text-muted-foreground w-8 text-right">{total}</span>
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div className="mt-6 pt-4 border-t border-border grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="text-center">
          <div className="text-lg font-bold text-emerald-500">{totalTools}</div>
          <div className="text-[10px] text-muted-foreground">Tool mappings</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-amber-500">{totalCommands}</div>
          <div className="text-[10px] text-muted-foreground">Command mappings</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-violet-500">{totalSubsystems}</div>
          <div className="text-[10px] text-muted-foreground">Subsystem references</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-cyan-500">{totalSkills}</div>
          <div className="text-[10px] text-muted-foreground">Skill references</div>
        </div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════
   MAIN EXPORT
   ═══════════════════════════════════════════════════════ */
export default function UseCaseMapping() {
  const [selectedUseCase, setSelectedUseCase] = useState<string | null>(null);
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  const activeDetail = useCases.find((uc) => uc.id === selectedUseCase);

  return (
    <section id="usecases" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <span className="text-xs font-mono text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full">
            Use Cases
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-4">Use Case → Capability Map</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Every interaction with Claude Code falls into one of these 10 core use cases.
            Click any card to see the full capability mapping — tools, commands, subsystems, skills,
            and the typical workflow sequence.
          </p>
        </motion.div>

        {/* Use Case Cards Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {useCases.map((uc, i) => (
            <UseCaseCard
              key={uc.id}
              useCase={uc}
              index={i}
              isSelected={selectedUseCase === uc.id}
              onClick={() => setSelectedUseCase(selectedUseCase === uc.id ? null : uc.id)}
            />
          ))}
        </div>

        {/* Distribution Chart */}
        <DistributionChart />

        {/* Cross-Cutting Matrix */}
        <CapabilityMatrix />
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {activeDetail && (
          <UseCaseDetail
            useCase={activeDetail}
            onClose={() => setSelectedUseCase(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
