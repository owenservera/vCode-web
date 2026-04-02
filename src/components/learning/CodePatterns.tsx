'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Sparkles, Code2, Zap, Package, Lock } from 'lucide-react';

const patterns = [
  {
    name: 'buildTool() Factory',
    icon: Package,
    description: 'Every tool uses this pattern to create a self-contained module with schema, permissions, execution logic, and UI components.',
    code: `export const MyTool = buildTool({
  name: 'MyTool',
  inputSchema: z.object({
    param: z.string(),
  }),
  async call(args, context) {
    return { data: result };
  },
  async checkPermissions(input, context) {
    return { granted: true };
  },
})`,
    highlight: 'buildTool',
  },
  {
    name: 'Feature Flag Gates',
    icon: Lock,
    description: 'Dead code elimination at build time via Bun\'s bun:bundle. Inactive features are completely stripped from the binary.',
    code: `import { feature } from 'bun:bundle'

if (feature('VOICE_MODE')) {
  const voiceCommand = require(
    './commands/voice/index.js'
  ).default
}

// Notable flags:
// PROACTIVE, BRIDGE_MODE, DAEMON,
// VOICE_MODE, COORDINATOR_MODE`,
    highlight: 'feature',
  },
  {
    name: 'Parallel Prefetch',
    icon: Zap,
    description: 'Startup optimization — MDM settings, Keychain reads, and API preconnect fire in parallel as side-effects before heavy module evaluation.',
    code: `// main.tsx — Fire before imports
startMdmRawRead()
startKeychainPrefetch()

// Later in init
await Promise.all([
  mdmRawRead,
  keychainPrefetch,
  apiPreconnect,
])`,
    highlight: 'Promise.all',
  },
  {
    name: 'Lazy Dynamic Imports',
    icon: Sparkles,
    description: 'Heavy modules (OpenTelemetry ~400KB, gRPC ~700KB) are loaded via dynamic import() only when first needed.',
    code: `// Loaded on demand
const { OpenTelemetry } = await import(
  './heavy-module.js'
)

// ESM convention: .js for .ts files
import { something } from './utils.js'
// Actually imports utils.ts`,
    highlight: 'import(',
  },
  {
    name: 'Agent Swarms',
    icon: Code2,
    description: 'Sub-agents spawn via AgentTool, with coordinator/ handling orchestration. TeamCreateTool enables team-level parallel work.',
    code: `// Spawn a sub-agent
const result = await AgentTool.call({
  agentType: 'generalPurpose',
  prompt: 'Analyze this module...',
  tools: ['FileRead', 'Grep'],
}, context)

// Team parallelism
await TeamCreateTool.call({
  name: 'refactor-team',
  agents: [...],
})`,
    highlight: 'AgentTool',
  },
  {
    name: 'Index Re-exports',
    icon: Package,
    description: 'Most directories have an index.ts that re-exports the public API — a clean barrel export pattern.',
    code: `// src/tools/BashTool/index.ts
export { BashTool } from './BashTool.js'

// src/commands/review/index.ts
export { default } from './review.js'

// Clean imports elsewhere
import { BashTool } from './tools/BashTool/index.js'`,
    highlight: 'export',
  },
];

function PatternCard({ pattern, index }: { pattern: typeof patterns[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const Icon = pattern.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="bg-card border border-border rounded-2xl overflow-hidden group hover:border-border/80 transition-all"
    >
      <div className="p-5">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
            <Icon className="h-4 w-4 text-emerald-500" />
          </div>
          <h3 className="font-semibold">{pattern.name}</h3>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{pattern.description}</p>
      </div>
      <div className="bg-muted/30 px-5 pb-5">
        <pre className="text-xs font-mono bg-background/50 rounded-xl p-4 overflow-x-auto text-foreground/70 leading-relaxed">
          {pattern.code}
        </pre>
      </div>
    </motion.div>
  );
}

export default function CodePatterns() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <section id="patterns" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="text-xs font-mono text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full">
            Patterns
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-4">Code Patterns</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Key design patterns used throughout the codebase — from tool factories to build-time feature flags.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2">
          {patterns.map((pattern, i) => (
            <PatternCard key={pattern.name} pattern={pattern} index={i} />
          ))}
        </div>

        {/* Feature Flags Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-card border border-border rounded-2xl p-6"
        >
          <h3 className="text-base font-semibold mb-4 flex items-center gap-2">
            <Lock className="h-4 w-4 text-amber-500" />
            Notable Feature Flags
          </h3>
          <div className="grid gap-2 sm:grid-cols-2">
            {[
              { flag: 'PROACTIVE', desc: 'Proactive agent mode (autonomous actions)' },
              { flag: 'BRIDGE_MODE', desc: 'IDE bridge integration (VS Code, JetBrains)' },
              { flag: 'DAEMON', desc: 'Background daemon mode' },
              { flag: 'VOICE_MODE', desc: 'Voice input/output' },
              { flag: 'COORDINATOR_MODE', desc: 'Multi-agent coordinator' },
              { flag: 'KAIROS', desc: 'Kairos subsystem' },
              { flag: 'AGENT_TRIGGERS', desc: 'Triggered agent actions' },
              { flag: 'WORKFLOW_SCRIPTS', desc: 'Workflow automation scripts' },
            ].map((item) => (
              <div key={item.flag} className="flex items-start gap-3 p-2">
                <code className="text-xs font-mono text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded whitespace-nowrap">
                  {item.flag}
                </code>
                <span className="text-xs text-muted-foreground">{item.desc}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
