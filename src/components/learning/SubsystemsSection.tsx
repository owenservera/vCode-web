'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Cable, Plug, Shield, Puzzle, Brain, Cpu, Radio, Database, Layers,
} from 'lucide-react';

const subsystems = [
  {
    icon: Cable,
    name: 'Bridge',
    subtitle: 'IDE Integration',
    location: 'src/bridge/',
    files: '~31 files',
    flag: 'BRIDGE_MODE',
    description:
      'Bidirectional communication layer connecting Claude Code CLI with IDE extensions (VS Code, JetBrains). Handles session management, message routing, permission proxy, and JWT authentication.',
    keyFiles: [
      'bridgeMain.ts — Main bridge loop',
      'bridgeMessaging.ts — Message protocol',
      'bridgePermissionCallbacks.ts — Permission routing',
      'replBridge.ts — REPL session connection',
      'jwtUtils.ts — JWT authentication',
    ],
    protocol: 'v1: WebSocket/SSE + v2: SSE + CCRClient',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: Plug,
    name: 'MCP',
    subtitle: 'Model Context Protocol',
    location: 'src/services/mcp/',
    files: '~20 files',
    flag: null,
    description:
      'Claude Code acts as both an MCP client (consuming tools/resources from servers) and MCP server (exposing its own tools). Handles tool discovery, resource browsing, and dynamic loading.',
    keyFiles: [
      'client.ts — MCP client core',
      'MCPConnectionManager.tsx — Connection lifecycle',
      'config.ts — Server configuration',
      'auth.ts — MCP authentication',
      'vscodeSdkMcp.ts — VS Code SDK integration',
    ],
    protocol: 'Stdio + SSE transports, tool discovery',
    color: 'from-violet-500 to-purple-500',
  },
  {
    icon: Shield,
    name: 'Permissions',
    subtitle: 'Permission System',
    location: 'src/hooks/toolPermission/',
    files: '~6 files',
    flag: null,
    description:
      'Every tool invocation passes through a centralized permission check. Supports multiple modes: default (prompt), plan (batch), bypassPermissions (auto-approve), and auto (ML classifier).',
    keyFiles: [
      'PermissionContext.ts — Permission context',
      'handlers/interactiveHandler.ts — User prompts',
      'handlers/coordinatorHandler.ts — Agent perms',
      'handlers/swarmWorkerHandler.ts — Worker perms',
      'permissionLogging.ts — Audit logging',
    ],
    protocol: 'Modes: default | plan | bypassPermissions | auto',
    color: 'from-rose-500 to-red-500',
  },
  {
    icon: Puzzle,
    name: 'Plugins',
    subtitle: 'Plugin System',
    location: 'src/plugins/ + src/services/plugins/',
    files: '~30 files',
    flag: null,
    description:
      'Installable plugins that extend Claude Code capabilities. Plugins can contribute tools, commands, hooks, and prompts. Supports marketplace browsing, auto-update, and LSP integration.',
    keyFiles: [
      'PluginInstallationManager.ts — Install/remove',
      'pluginLoader.ts — Runtime loading',
      'builtinPlugins.ts — Built-in plugins',
      'bundled/ — Bundled plugin code',
      'loadPluginCommands.ts — Command contribution',
    ],
    protocol: 'Discovery → Install → Load → Execute → Auto-update',
    color: 'from-amber-500 to-orange-500',
  },
  {
    icon: Brain,
    name: 'Skills',
    subtitle: 'Skill System',
    location: 'src/skills/',
    files: '~20 files',
    flag: null,
    description:
      'Reusable, named workflows that bundle prompts and tool configurations for specific tasks. 16 bundled skills cover batch operations, debugging, verification, and more.',
    keyFiles: [
      'bundled/batch.ts — Batch file operations',
      'bundled/verify.ts — Code verification',
      'bundled/debug.ts — Debugging workflows',
      'bundled/loop.ts — Iterative refinement',
      'mcpSkillBuilders.ts — Skills from MCP',
    ],
    protocol: '16 bundled skills + custom user skills',
    color: 'from-cyan-500 to-sky-500',
  },
  {
    icon: Database,
    name: 'Memory',
    subtitle: 'Memory System',
    location: 'src/memdir/',
    files: '~8 files',
    flag: null,
    description:
      'Persistent memory system based on CLAUDE.md files. Includes project memory, user memory, auto-extracted memories from conversations, and team memory synchronization.',
    keyFiles: [
      'memdir.ts — Memory directory manager',
      'memoryScan.ts — Auto-scan for memories',
      'findRelevantMemories.ts — Context-relevant lookup',
      'memoryAge.ts — Memory aging/cleanup',
      'teamMemPrompts.ts — Team memory prompts',
    ],
    protocol: 'CLAUDE.md hierarchy + auto-extraction',
    color: 'from-lime-500 to-green-500',
  },
  {
    icon: Cpu,
    name: 'Coordinator',
    subtitle: 'Multi-Agent',
    location: 'src/coordinator/',
    files: '~2 files',
    flag: 'COORDINATOR_MODE',
    description:
      'Orchestrates multiple agents working in parallel. Supports agent swarms via AgentTool, team-level parallel work via TeamCreateTool, and inter-agent communication via SendMessageTool.',
    keyFiles: [
      'coordinatorMode.ts — Coordinator lifecycle',
      'AgentTool/runAgent.ts — Sub-agent spawning',
      'AgentTool/builtInAgents.ts — Built-in agents',
      'TeamCreateTool — Team management',
      'SendMessageTool — Inter-agent messaging',
    ],
    protocol: 'Agent swarms + team parallelism',
    color: 'from-fuchsia-500 to-pink-500',
  },
  {
    icon: Radio,
    name: 'Voice',
    subtitle: 'Voice System',
    location: 'src/voice/ + src/services/',
    files: '~5 files',
    flag: 'VOICE_MODE',
    description:
      'Voice input/output support for hands-free interaction. Includes speech-to-text streaming, domain-specific vocabulary (keyterms), and integration with voice hooks.',
    keyFiles: [
      'voiceModeEnabled.ts — Feature gate',
      'services/voice.ts — Core voice processing',
      'services/voiceStreamSTT.ts — STT streaming',
      'services/voiceKeyterms.ts — Domain vocabulary',
      'commands/voice/ — /voice command',
    ],
    protocol: 'STT streaming + TTS output',
    color: 'from-indigo-500 to-blue-500',
  },
  {
    icon: Layers,
    name: 'Services',
    subtitle: 'Service Layer',
    location: 'src/services/',
    files: '~60 files',
    flag: null,
    description:
      'External integrations and core infrastructure. Includes Anthropic API client, OAuth, LSP manager, GrowthBook analytics, conversation compression, and token estimation.',
    keyFiles: [
      'api/client.ts — Anthropic SDK client',
      'oauth/ — OAuth 2.0 flow',
      'lsp/ — LSP manager',
      'analytics/ — GrowthBook + telemetry',
      'compact/ — Context compression',
    ],
    protocol: '15+ service modules',
    color: 'from-teal-500 to-emerald-500',
  },
];

function SubsystemCard({ subsystem, index }: { subsystem: typeof subsystems[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const Icon = subsystem.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-border/80 transition-all duration-300 hover:shadow-lg"
    >
      {/* Header */}
      <div className="p-5 pb-0">
        <div className="flex items-start gap-3 mb-3">
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${subsystem.color} flex items-center justify-center shadow-lg`}>
            <Icon className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-base">{subsystem.name}</h3>
              {subsystem.flag && (
                <span className="text-[10px] font-mono px-1.5 py-0.5 bg-amber-500/10 text-amber-500 rounded">
                  {subsystem.flag}
                </span>
              )}
            </div>
            <p className="text-xs text-muted-foreground">{subsystem.subtitle}</p>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 mb-3">
          <code className="text-xs font-mono text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded">
            {subsystem.location}
          </code>
          <span className="text-xs text-muted-foreground">{subsystem.files}</span>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">{subsystem.description}</p>
      </div>

      {/* Key Files */}
      <div className="px-5 pb-5">
        <div className="bg-muted/30 rounded-xl p-3">
          <div className="text-xs font-medium text-muted-foreground mb-2">Key Files</div>
          <ul className="space-y-1">
            {subsystem.keyFiles.map((file) => (
              <li key={file} className="text-xs font-mono text-foreground/80 flex items-center gap-2">
                <span className="w-1 h-1 bg-emerald-500 rounded-full shrink-0" />
                {file}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

export default function SubsystemsSection() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <section id="subsystems" className="py-24 px-6 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="text-xs font-mono text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full">
            Subsystems
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-4">Deep Dives</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Claude Code is composed of interconnected subsystems — each with its own
            architecture, protocols, and feature gates.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {subsystems.map((subsystem, i) => (
            <SubsystemCard key={subsystem.name} subsystem={subsystem} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
