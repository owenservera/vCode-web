'use client';

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  FolderOpen,
  FileCode2,
  ChevronRight,
  Folder,
  FileText,
  Cpu,
  Box,
  Puzzle,
  Brain,
  Radio,
  Shield,
  Database,
  GitBranch,
} from 'lucide-react';

interface TreeNode {
  name: string;
  path: string;
  type: 'dir' | 'file';
  icon?: React.ComponentType<{ className?: string }>;
  description?: string;
  children?: TreeNode[];
  highlight?: boolean;
}

const directoryTree: TreeNode[] = [
  {
    name: 'src/',
    path: 'src/',
    type: 'dir',
    icon: FolderOpen,
    highlight: true,
    description: 'Main source directory — the heart of Claude Code',
    children: [
      {
        name: 'main.tsx',
        path: 'src/main.tsx',
        type: 'file',
        icon: Cpu,
        description: 'Entrypoint — Commander.js CLI parser + React/Ink renderer',
        highlight: true,
      },
      {
        name: 'QueryEngine.ts',
        path: 'src/QueryEngine.ts',
        type: 'file',
        icon: Brain,
        description: 'Core LLM API caller (~46K lines) — streaming, tool loops, retries',
        highlight: true,
      },
      {
        name: 'Tool.ts',
        path: 'src/Tool.ts',
        type: 'file',
        icon: Box,
        description: 'Tool type definitions (~29K lines) — buildTool factory, permissions',
        highlight: true,
      },
      {
        name: 'commands.ts',
        path: 'src/commands.ts',
        type: 'file',
        icon: FileText,
        description: 'Command registry (~25K lines) — conditional per-environment imports',
      },
      {
        name: 'tools/',
        path: 'src/tools/',
        type: 'dir',
        icon: Puzzle,
        description: '40+ agent tool implementations (BashTool, FileEditTool, etc.)',
        highlight: true,
      },
      {
        name: 'commands/',
        path: 'src/commands/',
        type: 'dir',
        icon: FileCode2,
        description: '85+ slash commands (/commit, /review, /mcp, etc.)',
        highlight: true,
      },
      {
        name: 'components/',
        path: 'src/components/',
        type: 'dir',
        icon: Box,
        description: '~140 Ink UI components (React for terminal)',
      },
      {
        name: 'services/',
        path: 'src/services/',
        type: 'dir',
        icon: Radio,
        description: 'External integrations — API, MCP, OAuth, LSP, analytics',
        highlight: true,
      },
      {
        name: 'hooks/',
        path: 'src/hooks/',
        type: 'dir',
        icon: FileCode2,
        description: '~80 React hooks — permissions, IDE, input, notifications',
      },
      {
        name: 'bridge/',
        path: 'src/bridge/',
        type: 'dir',
        icon: GitBranch,
        description: 'IDE integration — bidirectional VS Code / JetBrains bridge',
        highlight: true,
      },
      {
        name: 'state/',
        path: 'src/state/',
        type: 'dir',
        icon: Database,
        description: 'State management — AppStateStore, selectors, change observers',
      },
      {
        name: 'plugins/',
        path: 'src/plugins/',
        type: 'dir',
        icon: Puzzle,
        description: 'Plugin system — loader, marketplace, bundled plugins',
      },
      {
        name: 'skills/',
        path: 'src/skills/',
        type: 'dir',
        icon: Brain,
        description: '16 bundled skills — reusable workflow templates',
      },
      {
        name: 'memdir/',
        path: 'src/memdir/',
        type: 'dir',
        icon: Database,
        description: 'Persistent memory — CLAUDE.md, memory scanning, team memory',
      },
      {
        name: 'coordinator/',
        path: 'src/coordinator/',
        type: 'dir',
        icon: Cpu,
        description: 'Multi-agent orchestration — agent swarms, team management',
      },
      {
        name: 'ink/',
        path: 'src/ink/',
        type: 'dir',
        icon: Folder,
        description: 'Ink renderer wrapper — layout engine, reconciler, terminal I/O',
      },
      {
        name: 'keybindings/',
        path: 'src/keybindings/',
        type: 'dir',
        icon: FileCode2,
        description: 'Keybinding configuration — parser, resolver, default bindings',
      },
      {
        name: 'voice/',
        path: 'src/voice/',
        type: 'dir',
        icon: Radio,
        description: 'Voice input/output — STT streaming, keyterms (VOICE_MODE flag)',
      },
      {
        name: 'vim/',
        path: 'src/vim/',
        type: 'dir',
        icon: FileCode2,
        description: 'Vim mode — operators, motions, text objects, transitions',
      },
      {
        name: 'screens/',
        path: 'src/screens/',
        type: 'dir',
        icon: Box,
        description: 'Full-screen UIs — REPL, Doctor, ResumeConversation',
      },
    ],
  },
  {
    name: 'mcp-server/',
    path: 'mcp-server/',
    type: 'dir',
    icon: Radio,
    description: 'Standalone MCP server for codebase exploration',
  },
  {
    name: 'docs/',
    path: 'docs/',
    type: 'dir',
    icon: FileText,
    description: 'Architecture, tools, commands, subsystems guides',
  },
  {
    name: 'prompts/',
    path: 'prompts/',
    type: 'dir',
    icon: FileText,
    description: '16 build-out prompts for reconstructing the codebase',
  },
  {
    name: 'scripts/',
    path: 'scripts/',
    type: 'dir',
    icon: FileCode2,
    description: 'Build scripts, shims, test runners',
  },
];

function TreeNodeComponent({
  node,
  depth = 0,
}: {
  node: TreeNode;
  depth?: number;
}) {
  const [expanded, setExpanded] = useState(depth < 1);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });
  const Icon = node.icon || (node.type === 'dir' ? Folder : FileText);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -10 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: depth * 0.02 }}
    >
      <button
        onClick={() => node.children && setExpanded(!expanded)}
        className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left text-sm transition-colors group ${
          node.highlight
            ? 'hover:bg-emerald-500/10'
            : 'hover:bg-accent'
        } ${depth > 0 ? 'ml-4' : ''}`}
      >
        {node.type === 'dir' && (
          <ChevronRight
            className={`h-3.5 w-3.5 text-muted-foreground shrink-0 transition-transform duration-200 ${
              expanded ? 'rotate-90' : ''
            }`}
          />
        )}
        {node.type === 'file' && <span className="w-3.5" />}

        <Icon
          className={`h-4 w-4 shrink-0 ${
            node.highlight
              ? 'text-emerald-500'
              : node.type === 'dir'
              ? 'text-amber-500'
              : 'text-muted-foreground'
          }`}
        />

        <span className={`font-mono ${node.highlight ? 'text-emerald-500 font-medium' : 'text-foreground'}`}>
          {node.name}
        </span>

        {node.description && (
          <span className="hidden sm:inline text-xs text-muted-foreground truncate ml-2">
            — {node.description}
          </span>
        )}
      </button>

      <AnimatePresence>
        {expanded && node.children && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            {node.children.map((child) => (
              <TreeNodeComponent key={child.path} node={child} depth={depth + 1} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function ModuleExplorer() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <section id="modules" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="text-xs font-mono text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full">
            File Explorer
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-4">Module Map</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Interactive directory tree of the entire codebase. Click folders to expand.
            <span className="text-emerald-500 font-medium"> Green-highlighted</span> items are the most critical files.
          </p>
        </motion.div>

        <div className="bg-card border border-border rounded-2xl p-4 sm:p-6 max-h-[600px] overflow-y-auto">
          {directoryTree.map((node) => (
            <TreeNodeComponent key={node.path} node={node} />
          ))}
        </div>

        {/* Key Files Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8"
        >
          <h3 className="text-lg font-semibold mb-4">Key Files by Size</h3>
          <div className="grid gap-3">
            {[
              { file: 'QueryEngine.ts', lines: '~46K', desc: 'Core LLM engine — streaming, tool loops, retries, token counting' },
              { file: 'Tool.ts', lines: '~29K', desc: 'Tool types, buildTool factory, permission models' },
              { file: 'commands.ts', lines: '~25K', desc: 'Command registry, conditional per-environment imports' },
              { file: 'main.tsx', lines: '—', desc: 'CLI parser + React/Ink renderer; startup parallelization' },
              { file: 'context.ts', lines: '—', desc: 'System/user context collection — OS, shell, git, user info' },
            ].map((item) => (
              <div key={item.file} className="flex items-start gap-4 p-3 bg-card border border-border rounded-xl">
                <code className="font-mono text-sm text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded whitespace-nowrap">
                  {item.file}
                </code>
                <span className="text-xs font-mono text-muted-foreground whitespace-nowrap">{item.lines}</span>
                <span className="text-sm text-muted-foreground">{item.desc}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
