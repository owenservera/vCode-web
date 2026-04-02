'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  GraduationCap, Wrench, Layers, Cable, Puzzle, Brain,
  CheckCircle2, Circle, ChevronDown, ChevronUp,
} from 'lucide-react';

const learningPaths = [
  {
    id: 'tools',
    title: 'How Does a Tool Work End-to-End?',
    difficulty: 'Beginner',
    icon: Wrench,
    steps: [
      { step: 1, action: 'Read src/Tool.ts', desc: 'Understand the buildTool interface and tool lifecycle' },
      { step: 2, action: 'Pick FileReadTool', desc: 'Study src/tools/FileReadTool/ — a simple read-only tool' },
      { step: 3, action: 'Trace tool loop', desc: 'See how QueryEngine.ts calls tools during the tool-call loop' },
      { step: 4, action: 'Permission check', desc: 'See how src/hooks/toolPermission/ handles permission gates' },
    ],
    outcome: 'You\'ll understand how any tool is defined, validated, permission-checked, and executed.',
  },
  {
    id: 'ui',
    title: 'How Does the UI Work?',
    difficulty: 'Beginner',
    icon: Layers,
    steps: [
      { step: 1, action: 'Read REPL.tsx', desc: 'Start at src/screens/REPL.tsx — the main interactive screen' },
      { step: 2, action: 'Explore components', desc: 'Browse src/components/ — pick a few interesting ones' },
      { step: 3, action: 'Input handling', desc: 'See src/hooks/useTextInput.ts — how user input is captured' },
      { step: 4, action: 'Ink renderer', desc: 'Check src/ink/ — the React-for-terminal renderer wrapper' },
    ],
    outcome: 'You\'ll understand how a React app renders to a terminal instead of the DOM.',
  },
  {
    id: 'bridge',
    title: 'How Does IDE Integration Work?',
    difficulty: 'Intermediate',
    icon: Cable,
    steps: [
      { step: 1, action: 'Bridge entry', desc: 'Start at src/bridge/bridgeMain.ts — the main bridge loop' },
      { step: 2, action: 'Message protocol', desc: 'Follow bridgeMessaging.ts for serialize/deserialize' },
      { step: 3, action: 'Permission proxy', desc: 'See bridgePermissionCallbacks.ts — how permissions route to IDE' },
      { step: 4, action: 'REPL bridge', desc: 'Check replBridge.ts for REPL session bridging' },
    ],
    outcome: 'You\'ll understand the bidirectional IDE ↔ CLI communication architecture.',
  },
  {
    id: 'plugins',
    title: 'How Do Plugins Extend Claude Code?',
    difficulty: 'Intermediate',
    icon: Puzzle,
    steps: [
      { step: 1, action: 'Plugin API', desc: 'Read src/types/plugin.ts — the plugin interface surface' },
      { step: 2, action: 'Plugin loader', desc: 'See src/services/plugins/ — how plugins are discovered and loaded' },
      { step: 3, action: 'Built-in examples', desc: 'Check src/plugins/builtinPlugins.ts — ship-with plugins' },
      { step: 4, action: 'Bundled plugins', desc: 'Look at src/plugins/bundled/ — actual plugin code' },
    ],
    outcome: 'You\'ll understand the plugin lifecycle and how to create your own extensions.',
  },
  {
    id: 'mcp',
    title: 'How Does MCP Work?',
    difficulty: 'Intermediate',
    icon: Brain,
    steps: [
      { step: 1, action: 'MCP client', desc: 'Read src/services/mcp/ — the MCP client implementation' },
      { step: 2, action: 'MCP tools', desc: 'See src/tools/MCPTool/ — how MCP tools are invoked' },
      { step: 3, action: 'MCP server', desc: 'Check src/entrypoints/mcp.ts — Claude Code AS an MCP server' },
      { step: 4, action: 'Skill builders', desc: 'Look at src/skills/mcpSkillBuilders.ts — skills from MCP resources' },
    ],
    outcome: 'You\'ll understand the Model Context Protocol client and server roles.',
  },
];

function PathCard({ path, index }: { path: typeof learningPaths[0]; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });
  const Icon = path.icon;

  const diffColor =
    path.difficulty === 'Beginner'
      ? 'bg-emerald-500/10 text-emerald-500'
      : 'bg-amber-500/10 text-amber-500';

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08 }}
      className="bg-card border border-border rounded-2xl overflow-hidden group hover:border-emerald-500/30 transition-colors"
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left p-5"
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0 group-hover:bg-emerald-500/20 transition-colors">
            <Icon className="h-5 w-5 text-emerald-500" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-sm sm:text-base">{path.title}</h3>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${diffColor}`}>
                {path.difficulty}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2">
              {path.outcome}
            </p>
          </div>
          <div className="shrink-0 text-muted-foreground">
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </div>
        </div>
      </button>

      {expanded && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="overflow-hidden"
        >
          <div className="px-5 pb-5">
            <div className="border-t border-border pt-4 space-y-3">
              {path.steps.map((s) => (
                <div key={s.step} className="flex items-start gap-3">
                  <div className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-bold shrink-0 mt-0.5">
                    {s.step}
                  </div>
                  <div>
                    <code className="text-xs font-mono text-emerald-500">{s.action}</code>
                    <p className="text-sm text-muted-foreground">{s.desc}</p>
                  </div>
                </div>
              ))}
              <div className="mt-3 p-3 bg-emerald-500/5 border border-emerald-500/20 rounded-xl">
                <p className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                  <GraduationCap className="h-3.5 w-3.5 shrink-0" />
                  <strong>Outcome:</strong> {path.outcome}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

export default function LearningPaths() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <section id="paths" className="py-24 px-6 bg-muted/20">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="text-xs font-mono text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full">
            Learning Paths
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-4">Study Paths</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Guided paths through the codebase — each focused on understanding a specific subsystem.
            Click to expand the step-by-step instructions.
          </p>
        </motion.div>

        <div className="grid gap-4">
          {learningPaths.map((path, i) => (
            <PathCard key={path.id} path={path} index={i} />
          ))}
        </div>

        {/* Grep Patterns */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-card border border-border rounded-2xl p-6"
        >
          <h3 className="text-base font-semibold mb-4">Useful Grep Patterns</h3>
          <div className="space-y-2">
            {[
              { pattern: 'rg "buildTool\\(" src/tools/', desc: 'Find all tool definitions' },
              { pattern: 'rg "satisfies Command" src/commands/', desc: 'Find all command definitions' },
              { pattern: 'rg "feature\\(" src/', desc: 'Find feature flag usage' },
              { pattern: 'rg "^export function use" src/hooks/', desc: 'Find all React hooks' },
              { pattern: 'rg "checkPermissions" src/tools/', desc: 'Find permission rule patterns' },
            ].map((item) => (
              <div key={item.pattern} className="flex items-start gap-3 p-2 rounded-lg hover:bg-muted/30 transition-colors">
                <code className="text-xs font-mono text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded whitespace-nowrap">
                  {item.pattern}
                </code>
                <span className="text-xs text-muted-foreground mt-0.5">{item.desc}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
