'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

interface CompNode {
  id: string;
  label: string;
  layer: 'entry' | 'core' | 'tools' | 'ui' | 'infra';
  deps: string[];
  file: string;
  size: 'xl' | 'lg' | 'md' | 'sm';
}

const components: CompNode[] = [
  { id: 'main',         label: 'main.tsx',          layer: 'entry', deps: ['repl'],                                          file: 'src/main.tsx',              size: 'lg' },
  { id: 'repl',         label: 'REPL',              layer: 'core',  deps: ['qe', 'state', 'cmds'],                         file: 'src/screens/REPL.tsx',       size: 'lg' },
  { id: 'qe',           label: 'QueryEngine',       layer: 'core',  deps: ['api', 'tools', 'perm', 'ctx'],                file: 'src/QueryEngine.ts',         size: 'xl' },
  { id: 'state',        label: 'AppState',          layer: 'core',  deps: ['ctx'],                                        file: 'src/state/AppStateStore.ts', size: 'md' },
  { id: 'ctx',          label: 'Context',           layer: 'core',  deps: ['mem'],                                        file: 'src/context.ts',             size: 'md' },
  { id: 'api',          label: 'Anthropic API',     layer: 'infra', deps: [],                                             file: 'src/services/api/',           size: 'lg' },
  { id: 'perm',         label: 'Permissions',       layer: 'infra', deps: [],                                             file: 'src/hooks/toolPermission/',  size: 'md' },
  { id: 'tools',        label: 'Tools',             layer: 'tools', deps: ['perm'],                                       file: 'src/tools/ (40+)',           size: 'xl' },
  { id: 'cmds',         label: 'Commands',          layer: 'tools', deps: ['tools'],                                      file: 'src/commands/ (85+)',        size: 'lg' },
  { id: 'hooks',        label: 'Hooks',             layer: 'ui',    deps: ['state', 'perm'],                              file: 'src/hooks/ (~80)',           size: 'lg' },
  { id: 'comps',        label: 'Components',        layer: 'ui',    deps: ['hooks', 'tools'],                             file: 'src/components/ (~140)',     size: 'xl' },
  { id: 'ink',          label: 'Ink Renderer',      layer: 'ui',    deps: ['comps'],                                      file: 'src/ink/',                   size: 'md' },
  { id: 'mem',          label: 'Memory',            layer: 'infra', deps: [],                                             file: 'src/memdir/',                 size: 'md' },
  { id: 'mcp',          label: 'MCP',               layer: 'infra', deps: [],                                             file: 'src/services/mcp/',           size: 'lg' },
  { id: 'bridge',       label: 'Bridge',            layer: 'infra', deps: ['qe', 'perm'],                                  file: 'src/bridge/',                 size: 'lg' },
  { id: 'plugins',      label: 'Plugins',           layer: 'tools', deps: ['tools', 'cmds'],                             file: 'src/plugins/',                size: 'md' },
  { id: 'skills',       label: 'Skills',            layer: 'tools', deps: ['tools'],                                      file: 'src/skills/',                 size: 'md' },
  { id: 'coordinator',  label: 'Coordinator',       layer: 'core',  deps: ['tools'],                                      file: 'src/coordinator/',            size: 'sm' },
];

const layerConfig: Record<string, { label: string; color: string; bg: string }> = {
  entry: { label: 'Entry Points', color: '#10b981', bg: 'rgba(16,185,129,0.08)' },
  core:  { label: 'Core Engine',  color: '#f59e0b', bg: 'rgba(245,158,11,0.08)' },
  tools: { label: 'Tools & Commands', color: '#a855f7', bg: 'rgba(168,85,247,0.08)' },
  ui:    { label: 'UI Layer',     color: '#0ea5e9', bg: 'rgba(14,165,233,0.08)' },
  infra: { label: 'Infrastructure', color: '#ef4444', bg: 'rgba(239,68,68,0.08)' },
};

const sizeMap = { xl: 44, lg: 36, md: 30, sm: 24 };

export default function ComponentMap() {
  const [selected, setSelected] = useState<string | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  const selectedComp = selected ? components.find((c) => c.id === selected) : null;
  const connectedIds = selected
    ? new Set([
        selected,
        ...components.filter((c) => c.id === selected).flatMap((c) => c.deps),
        ...components.filter((c) => c.deps.includes(selected)).map((c) => c.id),
      ])
    : null;

  const layers = ['entry', 'core', 'tools', 'ui', 'infra'] as const;

  // layout: assign x,y positions per layer
  const nodePositions: Record<string, { x: number; y: number }> = {};
  const layerY: Record<string, number> = { entry: 30, core: 120, tools: 210, ui: 300, infra: 390 };
  const layerWidth = 800;

  layers.forEach((layer) => {
    const nodes = components.filter((c) => c.layer === layer);
    const totalWidth = nodes.reduce((sum, n) => sum + sizeMap[n.size] + 16, 0) - 16;
    let cx = (layerWidth - totalWidth) / 2;
    nodes.forEach((n) => {
      nodePositions[n.id] = { x: cx, y: layerY[layer] };
      cx += sizeMap[n.size] + 16;
    });
  });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.6 }}
      id="compmap"
      className="py-24 px-6"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-xs font-mono text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full">
            Relationships
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-4">Component Dependency Map</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Click any node to see its dependencies and dependents highlighted.
            Layers show the architectural separation of concerns.
          </p>
        </div>

        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <svg viewBox={`0 0 ${layerWidth} 440`} className="w-full h-auto">
            <defs>
              <marker id="dep-arrow" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0 0, 6 2.5, 0 5" fill="#10b981" />
              </marker>
              <marker id="dep-arrow-dim" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0 0, 6 2.5, 0 5" fill="currentColor" className="text-muted-foreground/30" />
              </marker>
            </defs>

            {/* layer bands */}
            {layers.map((layer) => {
              const cfg = layerConfig[layer];
              return (
                <g key={layer}>
                  <rect
                    x={0} y={layerY[layer] - 18}
                    width={layerWidth} height={sizeMap.md + 36}
                    fill={cfg.bg}
                    rx={8}
                  />
                  <text
                    x={16} y={layerY[layer] - 5}
                    className="fill-muted-foreground"
                    fontSize="10"
                    fontWeight="600"
                    opacity={0.7}
                  >
                    {cfg.label}
                  </text>
                </g>
              );
            })}

            {/* dependency edges */}
            {components.flatMap((comp) =>
              comp.deps.map((depId) => {
                const from = nodePositions[comp.id];
                const to = nodePositions[depId];
                if (!from || !to) return null;
                const isHighlighted = connectedIds?.has(comp.id) && connectedIds?.has(depId);
                const r = sizeMap[comp.size] / 2;

                return (
                  <line
                    key={`${comp.id}-${depId}`}
                    x1={from.x + r}
                    y1={from.y}
                    x2={to.x + sizeMap[depId] / 2}
                    y2={to.y}
                    stroke={isHighlighted ? '#10b981' : 'currentColor'}
                    className={isHighlighted ? '' : 'text-muted-foreground/20'}
                    strokeWidth={isHighlighted ? 1.5 : 0.5}
                    markerEnd={isHighlighted ? 'url(#dep-arrow)' : 'url(#dep-arrow-dim)'}
                  />
                );
              })
            )}

            {/* nodes */}
            {components.map((comp) => {
              const pos = nodePositions[comp.id];
              if (!pos) return null;
              const r = sizeMap[comp.size] / 2;
              const cfg = layerConfig[comp.layer];
              const isSelected = selected === comp.id;
              const isConnected = connectedIds?.has(comp.id);
              const dimmed = connectedIds && !isConnected;

              return (
                <g
                  key={comp.id}
                  onClick={() => setSelected(selected === comp.id ? null : comp.id)}
                  className="cursor-pointer"
                  style={{ opacity: dimmed ? 0.2 : 1, transition: 'opacity 0.2s' }}
                >
                  <circle
                    cx={pos.x + r}
                    cy={pos.y}
                    r={r}
                    fill={isSelected ? cfg.color : cfg.bg}
                    stroke={cfg.color}
                    strokeWidth={isSelected ? 2.5 : 1.5}
                    className="transition-all duration-200"
                  />
                  <text
                    x={pos.x + r}
                    y={pos.y + (comp.size === 'xl' ? 0.5 : comp.size === 'sm' ? -0.5 : 0.5)}
                    textAnchor="middle"
                    className="fill-foreground"
                    fontSize={comp.size === 'xl' ? 9 : comp.size === 'sm' ? 7 : 8}
                    fontWeight={comp.size === 'xl' ? '700' : '500'}
                  >
                    {comp.label}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Selected detail panel */}
          <AnimatePresence>
            {selectedComp && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden border-t border-border"
              >
                <div className="p-5 bg-muted/20">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <span className="text-sm font-bold">{selectedComp.label}</span>
                      <code className="text-[10px] font-mono text-emerald-500 ml-2 bg-emerald-500/10 px-2 py-0.5 rounded">
                        {selectedComp.file}
                      </code>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded" style={{
                      backgroundColor: layerConfig[selectedComp.layer].bg,
                      color: layerConfig[selectedComp.layer].color,
                    }}>
                      {layerConfig[selectedComp.layer].label}
                    </span>
                  </div>
                  {selectedComp.deps.length > 0 ? (
                    <div>
                      <span className="text-[10px] text-muted-foreground font-semibold uppercase">Depends on</span>
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {selectedComp.deps.map((depId) => {
                          const dep = components.find((c) => c.id === depId);
                          return dep ? (
                            <button
                              key={depId}
                              onClick={() => setSelected(depId)}
                              className="text-[10px] font-mono px-2 py-0.5 rounded border border-border hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-colors"
                            >
                              {dep.label}
                            </button>
                          ) : null;
                        })}
                      </div>
                    </div>
                  ) : (
                    <span className="text-[10px] text-muted-foreground">No dependencies (leaf node)</span>
                  )}
                  {components.filter((c) => c.deps.includes(selectedComp.id)).length > 0 && (
                    <div className="mt-2">
                      <span className="text-[10px] text-muted-foreground font-semibold uppercase">Used by</span>
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {components.filter((c) => c.deps.includes(selectedComp.id)).map((c) => (
                          <button
                            key={c.id}
                            onClick={() => setSelected(c.id)}
                            className="text-[10px] font-mono px-2 py-0.5 rounded border border-border hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-colors"
                          >
                            {c.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Layer legend */}
        <div className="mt-4 flex flex-wrap gap-3 justify-center">
          {Object.entries(layerConfig).map(([key, cfg]) => (
            <span key={key} className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cfg.color, opacity: 0.7 }} />
              {cfg.label}
            </span>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
