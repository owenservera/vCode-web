'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  GitBranch, FileCode, Settings, Brain, MessageSquare,
  Cpu, Search, Shield, Palette, Terminal, Wrench, Users, Globe, Lock,
  Zap, Eye, ArrowRight, Puzzle, Monitor,
} from 'lucide-react';

const commandGroups = [
  {
    label: 'Git & Version Control',
    icon: GitBranch,
    commands: [
      { name: '/commit', desc: 'Create a git commit with AI-generated message' },
      { name: '/commit-push-pr', desc: 'Commit, push, and create a PR in one step' },
      { name: '/branch', desc: 'Create or switch git branches' },
      { name: '/diff', desc: 'View file changes (staged, unstaged, or against ref)' },
      { name: '/pr_comments', desc: 'View and address PR review comments' },
      { name: '/rewind', desc: 'Revert to a previous state' },
    ],
  },
  {
    label: 'Code Quality',
    icon: Shield,
    commands: [
      { name: '/review', desc: 'AI-powered code review of staged/unstaged changes' },
      { name: '/security-review', desc: 'Security-focused code review' },
      { name: '/advisor', desc: 'Get architectural or design advice' },
      { name: '/bughunter', desc: 'Find potential bugs in the codebase' },
    ],
  },
  {
    label: 'Session & Context',
    icon: Brain,
    commands: [
      { name: '/compact', desc: 'Compress conversation context' },
      { name: '/context', desc: 'Visualize current context (files, memory, etc.)' },
      { name: '/resume', desc: 'Restore a previous conversation session' },
      { name: '/session', desc: 'Manage sessions (list, switch, delete)' },
      { name: '/share', desc: 'Share a session via link' },
      { name: '/clear', desc: 'Clear conversation history' },
    ],
  },
  {
    label: 'Config & Settings',
    icon: Settings,
    commands: [
      { name: '/config', desc: 'View or modify Claude Code settings' },
      { name: '/permissions', desc: 'Manage tool permission rules' },
      { name: '/theme', desc: 'Change the terminal color theme' },
      { name: '/model', desc: 'Switch the active model' },
      { name: '/effort', desc: 'Adjust response effort level' },
      { name: '/vim', desc: 'Toggle vim mode for input' },
    ],
  },
  {
    label: 'Diagnostics & Status',
    icon: Eye,
    commands: [
      { name: '/doctor', desc: 'Run environment diagnostics' },
      { name: '/status', desc: 'Show system and session status' },
      { name: '/cost', desc: 'Display token usage and estimated cost' },
      { name: '/version', desc: 'Show Claude Code version' },
      { name: '/stats', desc: 'Show session statistics' },
    ],
  },
  {
    label: 'MCP & Plugins',
    icon: Puzzle,
    commands: [
      { name: '/mcp', desc: 'Manage MCP server connections' },
      { name: '/plugin', desc: 'Install, remove, or manage plugins' },
      { name: '/skills', desc: 'View and manage skills' },
      { name: '/reload-plugins', desc: 'Reload all installed plugins' },
    ],
  },
  {
    label: 'IDE & Desktop',
    icon: Monitor,
    commands: [
      { name: '/bridge', desc: 'Manage IDE bridge connections' },
      { name: '/ide', desc: 'Open in IDE' },
      { name: '/desktop', desc: 'Hand off to the desktop app' },
      { name: '/mobile', desc: 'Hand off to the mobile app' },
      { name: '/teleport', desc: 'Transfer session to another device' },
    ],
  },
];



function CommandGroup({ group, index }: { group: typeof commandGroups[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });
  const Icon = group.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.06 }}
      className="bg-card border border-border rounded-2xl p-5 hover:border-border/80 transition-colors"
    >
      <div className="flex items-center gap-2 mb-4">
        <Icon className="h-4 w-4 text-emerald-500" />
        <h3 className="font-semibold text-sm">{group.label}</h3>
        <span className="text-xs text-muted-foreground ml-auto">{group.commands.length}</span>
      </div>
      <div className="space-y-2">
        {group.commands.map((cmd) => (
          <div key={cmd.name} className="flex items-start gap-3">
            <code className="text-xs font-mono text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded whitespace-nowrap mt-0.5">
              {cmd.name}
            </code>
            <span className="text-sm text-muted-foreground">{cmd.desc}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function CommandsReference() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <section id="commands" className="py-24 px-6 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="text-xs font-mono text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full">
            Commands
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-4">Slash Commands</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            85+ user-facing commands invoked with <code className="font-mono text-emerald-500">/</code> prefix
            in the REPL. Three types: PromptCommand, LocalCommand, LocalJSXCommand.
          </p>
        </motion.div>

        {/* Command Types */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10">
          {[
            {
              type: 'PromptCommand',
              desc: 'Sends a formatted prompt to the LLM with injected tools',
              examples: '/review, /commit',
              color: 'bg-emerald-500/10 text-emerald-500',
            },
            {
              type: 'LocalCommand',
              desc: 'Runs in-process, returns plain text',
              examples: '/cost, /version',
              color: 'bg-amber-500/10 text-amber-500',
            },
            {
              type: 'LocalJSXCommand',
              desc: 'Runs in-process, returns React JSX',
              examples: '/doctor, /install',
              color: 'bg-violet-500/10 text-violet-500',
            },
          ].map((ct) => (
            <div key={ct.type} className="bg-card border border-border rounded-xl p-4">
              <code className={`text-xs font-mono px-2 py-0.5 rounded ${ct.color}`}>{ct.type}</code>
              <p className="text-sm text-muted-foreground mt-2">{ct.desc}</p>
              <p className="text-xs text-muted-foreground mt-1">{ct.examples}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {commandGroups.map((group, i) => (
            <CommandGroup key={group.label} group={group} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
