'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Zap, Eye, Repeat, MessageSquare, FileText, Settings, Shield } from 'lucide-react';

const pipelineSteps = [
  {
    icon: MessageSquare,
    label: 'User Input',
    description: 'CLI parser (Commander.js) receives terminal input',
    color: 'from-emerald-500 to-emerald-600',
    detail: 'src/main.tsx',
  },
  {
    icon: Settings,
    label: 'Init & Context',
    description: 'Parallel prefetch: MDM, Keychain, GrowthBook, OAuth',
    color: 'from-teal-500 to-cyan-500',
    detail: 'src/entrypoints/init.ts',
  },
  {
    icon: Zap,
    label: 'Query Engine',
    description: 'Streaming LLM API calls with tool-call loops',
    color: 'from-amber-500 to-orange-500',
    detail: 'src/QueryEngine.ts (~46K lines)',
  },
  {
    icon: Eye,
    label: 'Permission Check',
    description: 'Every tool invocation passes through permission gates',
    color: 'from-rose-500 to-red-500',
    detail: 'src/hooks/toolPermission/',
  },
  {
    icon: Repeat,
    label: 'Tool Execution',
    description: 'Execute tool → feed result → continue loop',
    color: 'from-violet-500 to-purple-500',
    detail: 'src/tools/ (40+ tools)',
  },
  {
    icon: FileText,
    label: 'Terminal UI',
    description: 'React + Ink renders output to the terminal',
    color: 'from-sky-500 to-blue-500',
    detail: 'src/components/ (~140 components)',
  },
];

function PipelineStep({ step, index }: { step: typeof pipelineSteps[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const Icon = step.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="relative"
    >
      <div className="flex items-start gap-4 lg:gap-6">
        {/* Connector */}
        <div className="flex flex-col items-center">
          <div
            className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg shrink-0`}
          >
            <Icon className="h-5 w-5 text-white" />
          </div>
          {index < pipelineSteps.length - 1 && (
            <div className="w-0.5 h-16 lg:h-20 bg-gradient-to-b from-border to-transparent mt-2" />
          )}
        </div>

        {/* Content */}
        <div className="pb-8">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded-md">
              Step {index + 1}
            </span>
          </div>
          <h3 className="text-lg font-semibold mb-1">{step.label}</h3>
          <p className="text-sm text-muted-foreground mb-2">{step.description}</p>
          <code className="text-xs font-mono text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded">
            {step.detail}
          </code>
        </div>
      </div>
    </motion.div>
  );
}

const dataFlow = [
  { from: 'User Prompt', to: 'QueryEngine', label: 'send message' },
  { from: 'QueryEngine', to: 'Anthropic API', label: 'streaming request' },
  { from: 'Anthropic API', to: 'QueryEngine', label: 'tool-use response' },
  { from: 'QueryEngine', to: 'Tool', label: 'execute tool' },
  { from: 'Tool', to: 'QueryEngine', label: 'tool result' },
  { from: 'QueryEngine', to: 'Terminal UI', label: 'render output' },
];

export default function ArchitectureSection() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true });

  return (
    <section id="architecture" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 20 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full">
            Architecture
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-4">Core Pipeline</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Claude Code follows a pipeline model — from user input through the LLM loop
            to tool execution and terminal rendering.
          </p>
        </motion.div>

        {/* Pipeline Visualization */}
        <div className="max-w-2xl mx-auto mb-20">
          {pipelineSteps.map((step, i) => (
            <PipelineStep key={step.label} step={step} index={i} />
          ))}
        </div>

        {/* Data Flow Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card border border-border rounded-2xl p-6 sm:p-8"
        >
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <ArrowRight className="h-5 w-5 text-emerald-500" />
            Tool-Call Loop Data Flow
          </h3>
          <div className="space-y-3">
            {dataFlow.map((flow, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-3 text-sm"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <code className="font-mono text-xs bg-muted px-2 py-1 rounded text-foreground whitespace-nowrap">
                    {flow.from}
                  </code>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                  <code className="font-mono text-xs bg-muted px-2 py-1 rounded text-foreground whitespace-nowrap">
                    {flow.to}
                  </code>
                </div>
                <span className="text-xs text-muted-foreground truncate">{flow.label}</span>
              </motion.div>
            ))}
          </div>

          {/* Loop indicator */}
          <div className="mt-6 p-4 bg-amber-500/5 border border-amber-500/20 rounded-xl">
            <p className="text-sm text-amber-600 dark:text-amber-400 flex items-center gap-2">
              <Repeat className="h-4 w-4 shrink-0" />
              <span>
                <strong>The loop continues</strong> — when Claude requests another tool, the cycle
                repeats: execute → feed result → stream → render.
              </span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
