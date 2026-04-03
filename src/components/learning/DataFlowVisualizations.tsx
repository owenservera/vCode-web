'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

/* ------------------------------------------------------------------ */
/*  Data definitions for the SVG diagrams                              */
/* ------------------------------------------------------------------ */

interface FlowNode {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  file: string;
  sub?: string;
}

interface FlowEdge {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
  animated?: boolean;
}

const mainPipelineNodes: FlowNode[] = [
  { id: 'cli',     label: 'CLI Parser',     x: 120, y: 30,  w: 130, h: 50, color: '#10b981', file: 'main.tsx',           sub: 'Commander.js' },
  { id: 'init',    label: 'Init & Context',  x: 340, y: 30,  w: 130, h: 50, color: '#14b8a6', file: 'entrypoints/init.ts', sub: 'Parallel prefetch' },
  { id: 'state',   label: 'State Manager',  x: 560, y: 30,  w: 130, h: 50, color: '#8b5cf6', file: 'state/AppStateStore.ts', sub: 'AppState' },
  { id: 'qe',      label: 'Query Engine',   x: 230, y: 140, w: 180, h: 60, color: '#f59e0b', file: 'QueryEngine.ts',      sub: '~46 K lines' },
  { id: 'perm',    label: 'Permissions',    x: 490, y: 140, w: 130, h: 50, color: '#ef4444', file: 'hooks/toolPermission/', sub: '4 modes' },
  { id: 'api',     label: 'Anthropic API',  x: 120, y: 250, w: 150, h: 50, color: '#f97316', file: 'services/api/',       sub: 'Streaming' },
  { id: 'tools',   label: 'Tool Execution', x: 350, y: 250, w: 150, h: 50, color: '#a855f7', file: 'tools/',              sub: '40+ tools' },
  { id: 'ui',      label: 'Terminal UI',    x: 560, y: 250, w: 140, h: 50, color: '#0ea5e9', file: 'components/ + ink/',  sub: 'React + Ink' },
  { id: 'mem',     label: 'Memory',         x: 120, y: 360, w: 120, h: 45, color: '#84cc16', file: 'memdir/',             sub: 'CLAUDE.md' },
  { id: 'mcp',     label: 'MCP',            x: 310, y: 360, w: 120, h: 45, color: '#d946ef', file: 'services/mcp/',       sub: 'Client + Server' },
  { id: 'bridge',  label: 'IDE Bridge',     x: 500, y: 360, w: 130, h: 45, color: '#06b6d4', file: 'bridge/',             sub: 'VS Code / JetBrains' },
];

const mainPipelineEdges: FlowEdge[] = [
  { from: 'cli', to: 'init', label: 'startup' },
  { from: 'init', to: 'state', label: 'hydrate' },
  { from: 'cli', to: 'qe', label: 'prompt', animated: true },
  { from: 'state', to: 'qe', label: 'context' },
  { from: 'qe', to: 'perm', label: 'check', dashed: true },
  { from: 'perm', to: 'tools', label: 'approved' },
  { from: 'qe', to: 'api', label: 'stream req', animated: true },
  { from: 'api', to: 'qe', label: 'tool_use response' },
  { from: 'qe', to: 'tools', label: 'execute' },
  { from: 'tools', to: 'qe', label: 'result' },
  { from: 'qe', to: 'ui', label: 'render', animated: true },
  { from: 'state', to: 'mem', label: 'persist' },
  { from: 'qe', to: 'mcp', label: 'MCP tools' },
  { from: 'bridge', to: 'ui', label: 'diff display' },
  { from: 'bridge', to: 'qe', label: 'inbound msg', dashed: true },
];

/* State management diagram */
const stateNodes: FlowNode[] = [
  { id: 'appstate',  label: 'AppStateStore',  x: 200, y: 30,  w: 140, h: 45, color: '#8b5cf6', file: 'state/AppStateStore.ts' },
  { id: 'ctx',      label: 'Context Provs',   x: 420, y: 30,  w: 130, h: 45, color: '#14b8a6', file: 'context/' },
  { id: 'hooks',    label: 'React Hooks',     x: 620, y: 30,  w: 120, h: 45, color: '#f59e0b', file: 'hooks/ (~80)' },
  { id: 'tools_st', label: 'Tool Context',    x: 200, y: 130, w: 140, h: 45, color: '#a855f7', file: 'Tool.ts context' },
  { id: 'perms',    label: 'Permissions',     x: 420, y: 130, w: 130, h: 45, color: '#ef4444', file: 'hooks/toolPermission/' },
  { id: 'components', label: 'Components',    x: 620, y: 130, w: 120, h: 45, color: '#0ea5e9', file: 'components/ (~140)' },
  { id: 'selectors', label: 'Selectors',       x: 310, y: 230, w: 120, h: 45, color: '#84cc16', file: 'state/selectors.ts' },
  { id: 'observers', label: 'Change Obs',      x: 510, y: 230, w: 120, h: 45, color: '#d946ef', file: 'state/onChangeAppState.ts' },
];

const stateEdges: FlowEdge[] = [
  { from: 'appstate', to: 'ctx', label: 'provide' },
  { from: 'ctx', to: 'hooks', label: 'consume' },
  { from: 'appstate', to: 'tools_st', label: 'inject' },
  { from: 'hooks', to: 'components', label: 'render' },
  { from: 'tools_st', to: 'perms', label: 'check' },
  { from: 'appstate', to: 'selectors', label: 'derive' },
  { from: 'appstate', to: 'observers', label: 'notify' },
  { from: 'observers', to: 'hooks', label: 'side-effect' },
];

/* ------------------------------------------------------------------ */
/*  Tiny reusable SVG helpers                                          */
/* ------------------------------------------------------------------ */

function getCenter(n: FlowNode) {
  return { cx: n.x + n.w / 2, cy: n.y + n.h / 2 };
}

function edgePath(from: FlowNode, to: FlowNode) {
  const f = getCenter(from);
  const t = getCenter(to);
  const dx = Math.abs(t.cx - f.cx);
  const dy = Math.abs(t.cy - f.cy);
  const midY = (f.cy + t.cy) / 2;

  if (dy < 20) {
    // horizontal-ish: straight line
    return `M${f.cx},${f.cy} L${t.cx},${t.cy}`;
  }
  // vertical-ish: smooth S-curve
  if (dx < 60) {
    return `M${f.cx},${f.cy + from.h / 2} C${f.cx},${midY} ${t.cx},${midY} ${t.cx},${t.cy - to.h / 2}`;
  }
  // diagonal: cubic bezier
  return `M${f.cx},${f.cy + from.h / 2} C${f.cx},${midY} ${t.cx},${midY} ${t.cx},${t.cy - to.h / 2}`;
}

/* ------------------------------------------------------------------ */
/*  Diagram component                                                  */
/* ------------------------------------------------------------------ */

function Diagram({
  nodes,
  edges,
  width = 800,
  height = 440,
  hoveredId,
  onHover,
  label,
}: {
  nodes: FlowNode[];
  edges: FlowEdge[];
  width?: number;
  height?: number;
  hoveredId: string | null;
  onHover: (id: string | null) => void;
  label: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6 }}
      className="bg-card border border-border rounded-2xl overflow-hidden"
    >
      <div className="px-5 pt-4 pb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          {label}
        </h3>
        <span className="text-[10px] text-muted-foreground">hover nodes</span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto px-2 pb-2"
        style={{ maxHeight: 440 }}
      >
        <defs>
          <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="currentColor" className="text-muted-foreground/60" />
          </marker>
          <marker id="arrowhead-active" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="currentColor" className="text-emerald-500" />
          </marker>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* edges */}
        {edges.map((e, i) => {
          const from = nodes.find((n) => n.id === e.from)!;
          const to = nodes.find((n) => n.id === e.to)!;
          const isActive = hoveredId && (hoveredId === e.from || hoveredId === e.to);
          return (
            <g key={i}>
              <path
                d={edgePath(from, to)}
                fill="none"
                stroke={isActive ? '#10b981' : 'currentColor'}
                strokeWidth={isActive ? 2 : 1}
                strokeDasharray={e.dashed ? '6 3' : undefined}
                className={isActive ? 'text-emerald-500' : 'text-muted-foreground/40'}
                markerEnd={isActive ? 'url(#arrowhead-active)' : 'url(#arrowhead)'}
              />
              {/* animated pulse on key edges */}
              {e.animated && (
                <circle r="3" fill="#10b981" opacity="0.8">
                  <animateMotion dur="3s" repeatCount="indefinite" path={edgePath(from, to)} />
                </circle>
              )}
              {/* edge label */}
              {e.label && isActive && (
                <text
                  x={(getCenter(from).cx + getCenter(to).cx) / 2}
                  y={(getCenter(from).cy + getCenter(to).cy) / 2 - 6}
                  textAnchor="middle"
                  className="fill-emerald-500"
                  fontSize="9"
                  fontWeight="500"
                >
                  {e.label}
                </text>
              )}
            </g>
          );
        })}

        {/* nodes */}
        {nodes.map((n) => {
          const isHovered = hoveredId === n.id;
          const isConnected = hoveredId && edges.some(
            (e) => (e.from === hoveredId && e.to === n.id) || (e.to === hoveredId && e.from === n.id)
          );
          const dimmed = hoveredId && !isHovered && !isConnected;

          return (
            <g
              key={n.id}
              onMouseEnter={() => onHover(n.id)}
              onMouseLeave={() => onHover(null)}
              className="cursor-pointer"
              style={{ opacity: dimmed ? 0.3 : 1, transition: 'opacity 0.2s' }}
            >
              <rect
                x={n.x}
                y={n.y}
                width={n.w}
                height={n.h}
                rx={10}
                fill={n.color}
                opacity={isHovered ? 0.2 : 0.08}
                stroke={n.color}
                strokeWidth={isHovered ? 2 : 1}
                className="transition-all duration-200"
                filter={isHovered ? 'url(#glow)' : undefined}
              />
              <text
                x={n.x + n.w / 2}
                y={n.y + (n.sub ? n.h / 2 - 4 : n.h / 2 + 1)}
                textAnchor="middle"
                className="fill-foreground"
                fontSize="12"
                fontWeight="600"
              >
                {n.label}
              </text>
              {n.sub && (
                <text
                  x={n.x + n.w / 2}
                  y={n.y + n.h / 2 + 11}
                  textAnchor="middle"
                  className="fill-muted-foreground"
                  fontSize="9"
                >
                  {n.sub}
                </text>
              )}
              {/* tooltip file ref */}
              {isHovered && (
                <g>
                  <rect
                    x={n.x + n.w / 2 - 60}
                    y={n.y + n.h + 6}
                    width={120}
                    height={22}
                    rx={6}
                    fill="#10b981"
                    opacity={0.15}
                  />
                  <text
                    x={n.x + n.w / 2}
                    y={n.y + n.h + 20}
                    textAnchor="middle"
                    className="fill-emerald-500"
                    fontSize="9"
                    fontFamily="monospace"
                  >
                    {n.file}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Permission flow mini-diagram                                       */
/* ------------------------------------------------------------------ */

const permSteps = [
  { id: 'tool', label: 'Tool Invoked',     color: '#a855f7', icon: '⚙️' },
  { id: 'ctx',  label: 'Permission Context', color: '#ef4444', icon: '🔒' },
  { id: 'mode', label: 'Mode Check',      color: '#f59e0b', icon: '📋' },
  { id: 'rule', label: 'Rule Match',      color: '#14b8a6', icon: '🔍' },
  { id: 'out',  label: 'Granted / Denied', color: '#10b981', icon: '✅' },
];

/* ------------------------------------------------------------------ */
/*  Main exported component                                           */
/* ------------------------------------------------------------------ */

export default function DataFlowVisualizations() {
  const [hoveredPipeline, setHoveredPipeline] = useState<string | null>(null);
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });
  const [activeTab, setActiveTab] = useState<'main' | 'state' | 'perm'>('main');

  return (
    <section id="dataflow" className="py-24 px-6 bg-muted/20">
      <div className="max-w-5xl mx-auto">
        {/* header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-10"
        >
          <span className="text-xs font-mono text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full">
            Visualizations
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-4">Data Flow &amp; Architecture</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Interactive diagrams showing how data flows through Claude Code.
            Hover over nodes to highlight connected paths and see source file references.
          </p>
        </motion.div>

        {/* Tab switcher */}
        <div className="flex justify-center gap-2 mb-8">
          {[
            { id: 'main' as const, label: 'Main Pipeline' },
            { id: 'state' as const, label: 'State Management' },
            { id: 'perm' as const, label: 'Permission Flow' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-card border border-border text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Diagrams */}
        <AnimatePresence mode="wait">
          {activeTab === 'main' && (
            <motion.div key="main" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Diagram
                label="Core Request Pipeline — Full Data Flow"
                nodes={mainPipelineNodes}
                edges={mainPipelineEdges}
                width={800}
                height={440}
                hoveredId={hoveredPipeline}
                onHover={setHoveredPipeline}
              />
              {/* legend */}
              <div className="mt-4 flex flex-wrap gap-4 justify-center text-[10px] text-muted-foreground">
                <span className="flex items-center gap-1">
                  <span className="w-4 border-t-2 border-muted-foreground/40 inline-block" /> data flow
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-4 border-t-2 border-dashed border-muted-foreground/40 inline-block" /> async / optional
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" /> animated pulse
                </span>
              </div>
            </motion.div>
          )}

          {activeTab === 'state' && (
            <motion.div key="state" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Diagram
                label="State Management — React Context + Custom Store"
                nodes={stateNodes}
                edges={stateEdges}
                width={800}
                height={310}
                hoveredId={hoveredState}
                onHover={setHoveredState}
              />
            </motion.div>
          )}

          {activeTab === 'perm' && (
            <motion.div key="perm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="bg-card border border-border rounded-2xl p-6">
                <h3 className="text-sm font-semibold mb-6 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-rose-500" />
                  Permission Decision Flow
                </h3>
                {/* horizontal stepper */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-0 justify-between">
                  {permSteps.map((step, i) => (
                    <div key={step.id} className="flex items-center gap-3 sm:gap-0">
                      <div className="flex flex-col items-center">
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center text-lg shadow-sm"
                          style={{ backgroundColor: step.color + '18', border: `1px solid ${step.color}40` }}
                        >
                          {step.icon}
                        </div>
                        <span className="text-[10px] font-medium mt-1.5 text-center max-w-[80px] leading-tight">
                          {step.label}
                        </span>
                      </div>
                      {i < permSteps.length - 1 && (
                        <div className="hidden sm:block w-8 lg:w-16 h-px bg-gradient-to-r from-border to-border relative mx-1 mb-4">
                          <span className="absolute right-0 -top-[5px] text-muted-foreground/60 text-xs">›</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Permission modes grid */}
                <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { mode: 'default', desc: 'Prompt user per operation', color: 'bg-emerald-500/10 text-emerald-500', example: 'Bash(rm -rf)' },
                    { mode: 'plan', desc: 'Show plan, batch approve', color: 'bg-amber-500/10 text-amber-500', example: 'approve all steps' },
                    { mode: 'bypassPermissions', desc: 'Auto-approve everything', color: 'bg-rose-500/10 text-rose-500', example: 'trusted env only' },
                    { mode: 'auto', desc: 'ML classifier decides', color: 'bg-violet-500/10 text-violet-500', example: 'experimental' },
                  ].map((m) => (
                    <div key={m.mode} className="p-3 rounded-xl border border-border bg-background/50">
                      <code className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${m.color}`}>{m.mode}</code>
                      <p className="text-[11px] text-muted-foreground mt-1.5">{m.desc}</p>
                      <code className="text-[9px] font-mono text-muted-foreground/60 block mt-1">{m.example}</code>
                    </div>
                  ))}
                </div>

                {/* Rule examples */}
                <div className="mt-6 p-4 bg-muted/30 rounded-xl">
                  <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">Permission Rule Patterns</div>
                  <div className="space-y-1.5">
                    {[
                      'Bash(git *)          → Allow all git commands',
                      'Bash(npm test)       → Allow specific command',
                      'FileEdit(/src/*)     → Allow edits under src/',
                      'FileRead(*)          → Allow reading any file',
                      'WebFetch(https://*)  → Allow HTTPS URLs only',
                    ].map((rule) => (
                      <div key={rule} className="text-[11px] font-mono text-foreground/70 flex items-center gap-2">
                        <span className="w-1 h-1 bg-emerald-500 rounded-full shrink-0" />
                        {rule}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Build system visualization */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 bg-card border border-border rounded-2xl p-6"
        >
          <h3 className="text-sm font-semibold mb-5 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            Build Pipeline &amp; Feature Flags
          </h3>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              {
                phase: '1. Source',
                desc: 'TypeScript source with feature() gates inline',
                color: 'border-l-sky-500',
                items: ['src/**/*.ts(x)', 'bun:bundle imports'],
              },
              {
                phase: '2. Bun Bundle',
                desc: 'Dead-code elimination strips inactive features',
                color: 'border-l-amber-500',
                items: ['feature(X) = false → stripped', 'esbuild minification'],
              },
              {
                phase: '3. Single Binary',
                desc: 'Self-contained executable with no external deps',
                color: 'border-l-emerald-500',
                items: ['Parallel prefetch optimization', 'Lazy dynamic imports'],
              },
            ].map((step) => (
              <div key={step.phase} className={`p-4 rounded-xl border border-border ${step.color} border-l-4`}>
                <div className="text-xs font-bold mb-1">{step.phase}</div>
                <p className="text-[11px] text-muted-foreground mb-2">{step.desc}</p>
                {step.items.map((item) => (
                  <div key={item} className="text-[10px] font-mono text-foreground/60 flex items-center gap-1.5">
                    <span className="w-0.5 h-0.5 bg-muted-foreground rounded-full" />
                    {item}
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Feature flag chips */}
          <div className="mt-5 flex flex-wrap gap-2">
            {[
              { flag: 'PROACTIVE', on: true, note: 'autonomous mode' },
              { flag: 'BRIDGE_MODE', on: true, note: 'IDE integration' },
              { flag: 'VOICE_MODE', on: false, note: 'voice I/O' },
              { flag: 'COORDINATOR_MODE', on: false, note: 'multi-agent' },
              { flag: 'DAEMON', on: false, note: 'background' },
              { flag: 'KAIROS', on: false, note: 'subsystem' },
              { flag: 'AGENT_TRIGGERS', on: false, note: 'automation' },
            ].map((f) => (
              <span
                key={f.flag}
                className={`text-[10px] font-mono px-2 py-1 rounded-md border ${
                  f.on
                    ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30'
                    : 'bg-muted/50 text-muted-foreground border-border'
                }`}
                title={f.note}
              >
                {f.flag}
                <span className="ml-1 opacity-50">{f.on ? '●' : '○'}</span>
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
