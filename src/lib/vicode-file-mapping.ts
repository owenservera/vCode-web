/**
 * Vicode File Mapping Knowledge Base
 *
 * Comprehensive mapping from vicode capabilities (tools, subsystems, skills, use cases)
 * to actual source file paths in the vicode repository at /home/z/my-project/vicode-repo/src/.
 *
 * This mapping is used by the AI advisor to resolve which source files are relevant
 * to a user's project, so they can be packaged into a downloadable .tar archive.
 */

// ─── Tool Name → File Paths ────────────────────────────────────────────────────
// Each tool maps to all source files in its directory.

export const fileMap: Record<string, string[]> = {
  // ── Core File Operations ──
  FileEditTool: [
    'tools/FileEditTool/FileEditTool.ts',
    'tools/FileEditTool/constants.ts',
    'tools/FileEditTool/prompt.ts',
    'tools/FileEditTool/types.ts',
    'tools/FileEditTool/UI.tsx',
    'tools/FileEditTool/utils.ts',
  ],
  FileWriteTool: [
    'tools/FileWriteTool/FileWriteTool.ts',
    'tools/FileWriteTool/prompt.ts',
    'tools/FileWriteTool/UI.tsx',
  ],
  FileReadTool: [
    'tools/FileReadTool/FileReadTool.ts',
    'tools/FileReadTool/prompt.ts',
    'tools/FileReadTool/UI.tsx',
    'tools/FileReadTool/imageProcessor.ts',
    'tools/FileReadTool/limits.ts',
  ],

  // ── Shell / Execution ──
  BashTool: [
    'tools/BashTool/BashTool.tsx',
    'tools/BashTool/bashCommandHelpers.ts',
    'tools/BashTool/bashPermissions.ts',
    'tools/BashTool/bashSecurity.ts',
    'tools/BashTool/commandSemantics.ts',
    'tools/BashTool/destructiveCommandWarning.ts',
    'tools/BashTool/modeValidation.ts',
    'tools/BashTool/pathValidation.ts',
    'tools/BashTool/prompt.ts',
    'tools/BashTool/readOnlyValidation.ts',
    'tools/BashTool/sedEditParser.ts',
    'tools/BashTool/sedValidation.ts',
    'tools/BashTool/shouldUseSandbox.ts',
    'tools/BashTool/toolName.ts',
    'tools/BashTool/UI.tsx',
    'tools/BashTool/utils.ts',
    'tools/BashTool/BashToolResultMessage.tsx',
    'tools/BashTool/commentLabel.ts',
  ],
  PowerShellTool: [
    'tools/PowerShellTool/PowerShellTool.tsx',
    'tools/PowerShellTool/commandSemantics.ts',
    'tools/PowerShellTool/commonParameters.ts',
    'tools/PowerShellTool/destructiveCommandWarning.ts',
    'tools/PowerShellTool/gitSafety.ts',
    'tools/PowerShellTool/modeValidation.ts',
    'tools/PowerShellTool/pathValidation.ts',
    'tools/PowerShellTool/powershellPermissions.ts',
    'tools/PowerShellTool/powershellSecurity.ts',
    'tools/PowerShellTool/prompt.ts',
    'tools/PowerShellTool/readOnlyValidation.ts',
    'tools/PowerShellTool/toolName.ts',
    'tools/PowerShellTool/UI.tsx',
    'tools/PowerShellTool/clmTypes.ts',
  ],

  // ── Search & Navigation ──
  GrepTool: [
    'tools/GrepTool/GrepTool.ts',
    'tools/GrepTool/prompt.ts',
    'tools/GrepTool/UI.tsx',
  ],
  GlobTool: [
    'tools/GlobTool/GlobTool.ts',
    'tools/GlobTool/prompt.ts',
    'tools/GlobTool/UI.tsx',
  ],
  FileSearchTool: [
    'tools/GlobTool/GlobTool.ts',
    'tools/GlobTool/prompt.ts',
    'tools/GlobTool/UI.tsx',
  ],

  // ── Web & Network ──
  WebFetchTool: [
    'tools/WebFetchTool/WebFetchTool.ts',
    'tools/WebFetchTool/prompt.ts',
    'tools/WebFetchTool/UI.tsx',
    'tools/WebFetchTool/utils.ts',
    'tools/WebFetchTool/preapproved.ts',
  ],
  WebSearchTool: [
    'tools/WebSearchTool/WebSearchTool.ts',
    'tools/WebSearchTool/prompt.ts',
    'tools/WebSearchTool/UI.tsx',
  ],

  // ── Notebook / IDE ──
  NotebookEditTool: [
    'tools/NotebookEditTool/NotebookEditTool.ts',
    'tools/NotebookEditTool/prompt.ts',
    'tools/NotebookEditTool/UI.tsx',
    'tools/NotebookEditTool/constants.ts',
  ],

  // ── LSP / Language Server ──
  LSPTool: [
    'tools/LSPTool/LSPTool.ts',
    'tools/LSPTool/prompt.ts',
    'tools/LSPTool/UI.tsx',
    'tools/LSPTool/formatters.ts',
    'tools/LSPTool/schemas.ts',
    'tools/LSPTool/symbolContext.ts',
  ],

  // ── Agent / Multi-Agent ──
  AgentTool: [
    'tools/AgentTool/AgentTool.tsx',
    'tools/AgentTool/agentColorManager.ts',
    'tools/AgentTool/agentDisplay.ts',
    'tools/AgentTool/agentMemory.ts',
    'tools/AgentTool/agentMemorySnapshot.ts',
    'tools/AgentTool/agentToolUtils.ts',
    'tools/AgentTool/builtInAgents.ts',
    'tools/AgentTool/constants.ts',
    'tools/AgentTool/forkSubagent.ts',
    'tools/AgentTool/loadAgentsDir.ts',
    'tools/AgentTool/prompt.ts',
    'tools/AgentTool/resumeAgent.ts',
    'tools/AgentTool/runAgent.ts',
    'tools/AgentTool/UI.tsx',
    'tools/AgentTool/built-in/generalPurposeAgent.ts',
    'tools/AgentTool/built-in/exploreAgent.ts',
    'tools/AgentTool/built-in/planAgent.ts',
    'tools/AgentTool/built-in/verificationAgent.ts',
    'tools/AgentTool/built-in/statuslineSetup.ts',
    'tools/AgentTool/built-in/claudeCodeGuideAgent.ts',
  ],

  // ── Task Management ──
  TaskCreateTool: [
    'tools/TaskCreateTool/TaskCreateTool.ts',
    'tools/TaskCreateTool/prompt.ts',
    'tools/TaskCreateTool/constants.ts',
  ],
  TaskGetTool: [
    'tools/TaskGetTool/TaskGetTool.ts',
    'tools/TaskGetTool/prompt.ts',
    'tools/TaskGetTool/constants.ts',
  ],
  TaskListTool: [
    'tools/TaskListTool/TaskListTool.ts',
    'tools/TaskListTool/prompt.ts',
    'tools/TaskListTool/constants.ts',
  ],
  TaskUpdateTool: [
    'tools/TaskUpdateTool/TaskUpdateTool.ts',
    'tools/TaskUpdateTool/prompt.ts',
  ],
  TaskOutputTool: [
    'tools/TaskOutputTool/TaskOutputTool.tsx',
    'tools/TaskOutputTool/constants.ts',
  ],
  TaskStopTool: [
    'tools/TaskStopTool/TaskStopTool.ts',
    'tools/TaskStopTool/prompt.ts',
    'tools/TaskStopTool/UI.tsx',
  ],

  // ── Todo / Planning ──
  TodoWriteTool: [
    'tools/TodoWriteTool/TodoWriteTool.ts',
    'tools/TodoWriteTool/prompt.ts',
    'tools/TodoWriteTool/constants.ts',
  ],
  EnterPlanModeTool: [
    'tools/EnterPlanModeTool/EnterPlanModeTool.ts',
    'tools/EnterPlanModeTool/prompt.ts',
    'tools/EnterPlanModeTool/UI.tsx',
    'tools/EnterPlanModeTool/constants.ts',
  ],
  ExitPlanModeTool: [
    'tools/ExitPlanModeTool/ExitPlanModeV2Tool.ts',
    'tools/ExitPlanModeTool/prompt.ts',
    'tools/ExitPlanModeTool/UI.tsx',
    'tools/ExitPlanModeTool/constants.ts',
  ],

  // ── Git / Worktree ──
  EnterWorktreeTool: [
    'tools/EnterWorktreeTool/EnterWorktreeTool.ts',
    'tools/EnterWorktreeTool/prompt.ts',
    'tools/EnterWorktreeTool/UI.tsx',
    'tools/EnterWorktreeTool/constants.ts',
  ],
  ExitWorktreeTool: [
    'tools/ExitWorktreeTool/ExitWorktreeTool.ts',
    'tools/ExitWorktreeTool/prompt.ts',
    'tools/ExitWorktreeTool/UI.tsx',
    'tools/ExitWorktreeTool/constants.ts',
  ],

  // ── MCP (Model Context Protocol) ──
  MCPTool: [
    'tools/MCPTool/MCPTool.ts',
    'tools/MCPTool/prompt.ts',
    'tools/MCPTool/UI.tsx',
    'tools/MCPTool/classifyForCollapse.ts',
  ],
  McpAuthTool: [
    'tools/McpAuthTool/McpAuthTool.ts',
  ],
  ListMcpResourcesTool: [
    'tools/ListMcpResourcesTool/ListMcpResourcesTool.ts',
    'tools/ListMcpResourcesTool/prompt.ts',
    'tools/ListMcpResourcesTool/UI.tsx',
  ],
  ReadMcpResourceTool: [
    'tools/ReadMcpResourceTool/ReadMcpResourceTool.ts',
    'tools/ReadMcpResourceTool/prompt.ts',
    'tools/ReadMcpResourceTool/UI.tsx',
  ],

  // ── Communication / Collaboration ──
  SendMessageTool: [
    'tools/SendMessageTool/SendMessageTool.ts',
    'tools/SendMessageTool/prompt.ts',
    'tools/SendMessageTool/UI.tsx',
    'tools/SendMessageTool/constants.ts',
  ],
  AskUserQuestionTool: [
    'tools/AskUserQuestionTool/AskUserQuestionTool.tsx',
    'tools/AskUserQuestionTool/prompt.ts',
  ],
  TeamCreateTool: [
    'tools/TeamCreateTool/TeamCreateTool.ts',
    'tools/TeamCreateTool/prompt.ts',
    'tools/TeamCreateTool/UI.tsx',
    'tools/TeamCreateTool/constants.ts',
  ],
  TeamDeleteTool: [
    'tools/TeamDeleteTool/TeamDeleteTool.ts',
    'tools/TeamDeleteTool/prompt.ts',
    'tools/TeamDeleteTool/UI.tsx',
    'tools/TeamDeleteTool/constants.ts',
  ],

  // ── Scheduling ──
  ScheduleCronTool: [
    'tools/ScheduleCronTool/CronCreateTool.ts',
    'tools/ScheduleCronTool/CronDeleteTool.ts',
    'tools/ScheduleCronTool/CronListTool.ts',
    'tools/ScheduleCronTool/prompt.ts',
    'tools/ScheduleCronTool/UI.tsx',
  ],

  // ── Skills & Configuration ──
  SkillTool: [
    'tools/SkillTool/SkillTool.ts',
    'tools/SkillTool/prompt.ts',
    'tools/SkillTool/UI.tsx',
    'tools/SkillTool/constants.ts',
  ],
  ConfigTool: [
    'tools/ConfigTool/ConfigTool.ts',
    'tools/ConfigTool/prompt.ts',
    'tools/ConfigTool/UI.tsx',
    'tools/ConfigTool/constants.ts',
    'tools/ConfigTool/supportedSettings.ts',
  ],

  // ── Utility Tools ──
  ToolSearchTool: [
    'tools/ToolSearchTool/ToolSearchTool.ts',
    'tools/ToolSearchTool/prompt.ts',
    'tools/ToolSearchTool/constants.ts',
  ],
  RemoteTriggerTool: [
    'tools/RemoteTriggerTool/RemoteTriggerTool.ts',
    'tools/RemoteTriggerTool/prompt.ts',
    'tools/RemoteTriggerTool/UI.tsx',
  ],
  BriefTool: [
    'tools/BriefTool/BriefTool.ts',
    'tools/BriefTool/prompt.ts',
    'tools/BriefTool/UI.tsx',
    'tools/BriefTool/upload.ts',
    'tools/BriefTool/attachments.ts',
  ],
  SyntheticOutputTool: [
    'tools/SyntheticOutputTool/SyntheticOutputTool.ts',
  ],
  SleepTool: [
    'tools/SleepTool/prompt.ts',
  ],
  REPLTool: [
    'tools/REPLTool/primitiveTools.ts',
    'tools/REPLTool/constants.ts',
  ],
};

// ─── Subsystem Name → File Paths ───────────────────────────────────────────────

export const subsystemFileMap: Record<string, string[]> = {
  // ── IDE Bridge (31 files) ──
  'ide-bridge': [
    'bridge/bridgeMessaging.ts',
    'bridge/pollConfigDefaults.ts',
    'bridge/replBridgeHandle.ts',
    'bridge/jwtUtils.ts',
    'bridge/flushGate.ts',
    'bridge/sessionRunner.ts',
    'bridge/pollConfig.ts',
    'bridge/bridgeStatusUtil.ts',
    'bridge/envLessBridgeConfig.ts',
    'bridge/bridgeEnabled.ts',
    'bridge/bridgePermissionCallbacks.ts',
    'bridge/bridgeDebug.ts',
    'bridge/inboundAttachments.ts',
    'bridge/remoteBridgeCore.ts',
    'bridge/bridgeMain.ts',
    'bridge/trustedDevice.ts',
    'bridge/replBridge.ts',
    'bridge/inboundMessages.ts',
    'bridge/bridgeConfig.ts',
    'bridge/stub.ts',
    'bridge/capacityWake.ts',
    'bridge/codeSessionApi.ts',
    'bridge/types.ts',
    'bridge/bridgeUI.ts',
    'bridge/createSession.ts',
    'bridge/initReplBridge.ts',
    'bridge/replBridgeTransport.ts',
    'bridge/workSecret.ts',
    'bridge/debugUtils.ts',
    'bridge/bridgePointer.ts',
    'bridge/sessionIdCompat.ts',
    'bridge/bridgeApi.ts',
  ],

  // ── MCP Service (23 files) ──
  'mcp-service': [
    'services/mcp/channelAllowlist.ts',
    'services/mcp/vscodeSdkMcp.ts',
    'services/mcp/xaaIdpLogin.ts',
    'services/mcp/SdkControlTransport.ts',
    'services/mcp/officialRegistry.ts',
    'services/mcp/config.ts',
    'services/mcp/auth.ts',
    'services/mcp/channelNotification.ts',
    'services/mcp/headersHelper.ts',
    'services/mcp/channelPermissions.ts',
    'services/mcp/client.ts',
    'services/mcp/oauthPort.ts',
    'services/mcp/utils.ts',
    'services/mcp/claudeai.ts',
    'services/mcp/envExpansion.ts',
    'services/mcp/types.ts',
    'services/mcp/useManageMCPConnections.ts',
    'services/mcp/elicitationHandler.ts',
    'services/mcp/InProcessTransport.ts',
    'services/mcp/normalization.ts',
    'services/mcp/mcpStringUtils.ts',
    'services/mcp/MCPConnectionManager.tsx',
    'services/mcp/xaa.ts',
  ],

  // ── Tool Permission System (5 files) ──
  'tool-permissions': [
    'hooks/toolPermission/permissionLogging.ts',
    'hooks/toolPermission/PermissionContext.ts',
    'hooks/toolPermission/handlers/interactiveHandler.ts',
    'hooks/toolPermission/handlers/swarmWorkerHandler.ts',
    'hooks/toolPermission/handlers/coordinatorHandler.ts',
  ],

  // ── Plugin System ──
  'plugin-system': [
    'plugins/builtinPlugins.ts',
    'plugins/bundled/index.ts',
    'services/plugins/pluginCliCommands.ts',
    'services/plugins/PluginInstallationManager.ts',
    'services/plugins/pluginOperations.ts',
  ],

  // ── Multi-Agent Coordinator ──
  'multi-agent': [
    'coordinator/coordinatorMode.ts',
    'tools/AgentTool/AgentTool.tsx',
    'tools/AgentTool/agentMemory.ts',
    'tools/AgentTool/agentMemorySnapshot.ts',
    'tools/AgentTool/builtInAgents.ts',
    'tools/AgentTool/forkSubagent.ts',
    'tools/AgentTool/runAgent.ts',
    'tools/AgentTool/built-in/generalPurposeAgent.ts',
    'tools/AgentTool/built-in/exploreAgent.ts',
    'tools/AgentTool/built-in/planAgent.ts',
    'tools/AgentTool/built-in/verificationAgent.ts',
    'tools/AgentTool/built-in/claudeCodeGuideAgent.ts',
    'tools/TeamCreateTool/TeamCreateTool.ts',
    'tools/TeamCreateTool/prompt.ts',
    'tools/TeamCreateTool/UI.tsx',
    'tools/TeamCreateTool/constants.ts',
    'tools/TeamDeleteTool/TeamDeleteTool.ts',
    'tools/TeamDeleteTool/prompt.ts',
    'tools/TeamDeleteTool/UI.tsx',
    'tools/TeamDeleteTool/constants.ts',
    'tools/SendMessageTool/SendMessageTool.ts',
    'tools/SendMessageTool/prompt.ts',
    'tools/SendMessageTool/UI.tsx',
    'tools/SendMessageTool/constants.ts',
    'tools/shared/spawnMultiAgent.ts',
    'remote/RemoteSessionManager.ts',
    'remote/SessionsWebSocket.ts',
    'remote/sdkMessageAdapter.ts',
    'remote/remotePermissionBridge.ts',
    'tasks/InProcessTeammateTask/InProcessTeammateTask.tsx',
    'tasks/InProcessTeammateTask/types.ts',
    'tasks/RemoteAgentTask/RemoteAgentTask.tsx',
    'tasks/LocalAgentTask/LocalAgentTask.tsx',
    'tasks/LocalShellTask/LocalShellTask.tsx',
    'tasks/LocalShellTask/killShellTasks.ts',
    'tasks/LocalShellTask/guards.ts',
  ],

  // ── Voice System ──
  'voice-system': [
    'voice/voiceModeEnabled.ts',
    'services/voice.ts',
    'services/voiceStreamSTT.ts',
    'services/voiceKeyterms.ts',
    'hooks/useVoice.ts',
    'hooks/useVoiceEnabled.ts',
    'hooks/useVoiceIntegration.tsx',
  ],

  // ── LSP / Language Server Integration ──
  'lsp-integration': [
    'services/lsp/LSPClient.ts',
    'services/lsp/passiveFeedback.ts',
    'services/lsp/LSPDiagnosticRegistry.ts',
    'services/lsp/config.ts',
    'services/lsp/manager.ts',
    'services/lsp/LSPServerManager.ts',
    'services/lsp/LSPServerInstance.ts',
    'tools/LSPTool/LSPTool.ts',
    'tools/LSPTool/prompt.ts',
    'tools/LSPTool/UI.tsx',
    'tools/LSPTool/formatters.ts',
    'tools/LSPTool/schemas.ts',
    'tools/LSPTool/symbolContext.ts',
  ],

  // ── Memory System ──
  'memory-system': [
    'memdir/paths.ts',
    'memdir/memoryTypes.ts',
    'memdir/memdir.ts',
    'memdir/findRelevantMemories.ts',
    'memdir/memoryScan.ts',
    'memdir/teamMemPaths.ts',
    'memdir/memoryAge.ts',
    'memdir/teamMemPrompts.ts',
    'services/SessionMemory/sessionMemory.ts',
    'services/SessionMemory/sessionMemoryUtils.ts',
    'services/SessionMemory/prompts.ts',
    'services/extractMemories/extractMemories.ts',
    'services/extractMemories/prompts.ts',
    'services/autoDream/autoDream.ts',
    'services/autoDream/consolidationPrompt.ts',
    'services/autoDream/config.ts',
    'services/autoDream/consolidationLock.ts',
  ],

  // ── API Client / Claude Integration ──
  'api-client': [
    'services/api/claude.ts',
    'services/api/client.ts',
    'services/api/bootstrap.ts',
    'services/api/withRetry.ts',
    'services/api/errors.ts',
    'services/api/errorUtils.ts',
    'services/api/logging.ts',
    'services/api/sessionIngress.ts',
    'services/api/usage.ts',
    'services/api/emptyUsage.ts',
    'services/api/dumpPrompts.ts',
    'services/api/firstTokenDate.ts',
    'services/api/promptCacheBreakDetection.ts',
    'services/api/filesApi.ts',
    'services/api/grove.ts',
    'services/api/referral.ts',
    'services/api/adminRequests.ts',
    'services/api/metricsOptOut.ts',
    'services/api/ultrareviewQuota.ts',
    'services/api/overageCreditGrant.ts',
    'services/tokenEstimation.ts',
    'services/claudeAiLimits.ts',
    'services/claudeAiLimitsHook.ts',
    'services/mockRateLimits.ts',
    'services/rateLimitMessages.ts',
    'services/rateLimitMocking.ts',
  ],

  // ── OAuth / Auth ──
  'auth-system': [
    'services/oauth/crypto.ts',
    'services/oauth/getOauthProfile.ts',
    'services/oauth/client.ts',
    'services/oauth/index.ts',
    'services/oauth/auth-code-listener.ts',
  ],

  // ── Analytics & Telemetry ──
  'analytics': [
    'services/analytics/firstPartyEventLogger.ts',
    'services/analytics/metadata.ts',
    'services/analytics/config.ts',
    'services/analytics/firstPartyEventLoggingExporter.ts',
    'services/analytics/growthbook.ts',
    'services/analytics/index.ts',
    'services/analytics/datadog.ts',
    'services/analytics/sink.ts',
    'services/analytics/sinkKillswitch.ts',
    'services/diagnosticTracking.ts',
  ],

  // ── Context Compaction ──
  'context-compaction': [
    'services/compact/compact.ts',
    'services/compact/autoCompact.ts',
    'services/compact/microCompact.ts',
    'services/compact/apiMicrocompact.ts',
    'services/compact/sessionMemoryCompact.ts',
    'services/compact/compactWarningState.ts',
    'services/compact/compactWarningHook.ts',
    'services/compact/postCompactCleanup.ts',
    'services/compact/timeBasedMCConfig.ts',
    'services/compact/grouping.ts',
    'services/compact/prompt.ts',
  ],

  // ── Hook System ──
  'hook-system': [
    'hooks/hooksSettings.ts',
    'utils/hooks/hooksSettings.ts',
    'utils/hooks/hookHelpers.ts',
    'utils/hooks/registerSkillHooks.ts',
    'utils/hooks/ssrfGuard.ts',
    'utils/hooks/postSamplingHooks.ts',
    'utils/hooks/sessionHooks.ts',
    'utils/hooks/execPromptHook.ts',
    'utils/hooks/apiQueryHookHelper.ts',
    'utils/hooks/fileChangedWatcher.ts',
    'utils/hooks/skillImprovement.ts',
    'utils/hooks/AsyncHookRegistry.ts',
    'utils/hooks/hooksConfigManager.ts',
    'utils/hooks/hooksConfigSnapshot.ts',
    'utils/hooks/execHttpHook.ts',
    'utils/hooks/hookEvents.ts',
    'utils/hooks/execAgentHook.ts',
    'utils/hooks/registerFrontmatterHooks.ts',
    'services/tools/toolHooks.ts',
    'services/tools/toolExecution.ts',
    'services/tools/toolOrchestration.ts',
    'services/tools/StreamingToolExecutor.ts',
  ],

  // ── Remote / SSH ──
  'remote-system': [
    'remote/RemoteSessionManager.ts',
    'remote/SessionsWebSocket.ts',
    'remote/sdkMessageAdapter.ts',
    'remote/remotePermissionBridge.ts',
    'upstreamproxy/upstreamproxy.ts',
    'upstreamproxy/relay.ts',
    'hooks/useRemoteSession.ts',
    'hooks/useSSHSession.ts',
    'hooks/useDirectConnect.ts',
  ],

  // ── Vim Integration ──
  'vim-integration': [
    'vim/motions.ts',
    'vim/operators.ts',
    'vim/transitions.ts',
    'vim/textObjects.ts',
    'vim/types.ts',
    'commands/vim/vim.ts',
    'commands/vim/index.ts',
    'hooks/useVimInput.ts',
  ],

  // ── Git Operations Tracking ──
  'git-operations': [
    'tools/shared/gitOperationTracking.ts',
    'commands/branch/branch.ts',
    'commands/branch/index.ts',
    'commands/commit.ts',
  ],

  // ── Settings Sync ──
  'settings-sync': [
    'services/settingsSync/index.ts',
    'services/settingsSync/types.ts',
    'services/remoteManagedSettings/syncCacheState.ts',
    'services/remoteManagedSettings/syncCache.ts',
    'services/remoteManagedSettings/index.ts',
    'services/remoteManagedSettings/types.ts',
    'services/remoteManagedSettings/securityCheck.tsx',
  ],
};

// ─── Skill Name → File Paths ───────────────────────────────────────────────────

export const skillFileMap: Record<string, string[]> = {
  // ── Core Skills ──
  debug: [
    'skills/bundled/debug.ts',
  ],
  loop: [
    'skills/bundled/loop.ts',
  ],
  batch: [
    'skills/bundled/batch.ts',
  ],
  verify: [
    'skills/bundled/verify.ts',
  ],
  verifyContent: [
    'skills/bundled/verifyContent.ts',
  ],
  stuck: [
    'skills/bundled/stuck.ts',
  ],
  simplify: [
    'skills/bundled/simplify.ts',
  ],

  // ── Memory / Context Skills ──
  remember: [
    'skills/bundled/remember.ts',
  ],

  // ── Automation Skills ──
  scheduleRemoteAgents: [
    'skills/bundled/scheduleRemoteAgents.ts',
  ],
  claudeInChrome: [
    'skills/bundled/claudeInChrome.ts',
  ],
  claudeApi: [
    'skills/bundled/claudeApi.ts',
    'skills/bundled/claudeApiContent.ts',
  ],
  skillify: [
    'skills/bundled/skillify.ts',
  ],
  updateConfig: [
    'skills/bundled/updateConfig.ts',
  ],
  keybindings: [
    'skills/bundled/keybindings.ts',
  ],

  // ── Utility Skills ──
  loremIpsum: [
    'skills/bundled/loremIpsum.ts',
  ],

  // ── Skill Infrastructure ──
  'skill-infra': [
    'skills/bundledSkills.ts',
    'skills/bundled/index.ts',
    'skills/mcpSkillBuilders.ts',
    'skills/loadSkillsDir.ts',
  ],
};

// ─── Top-level Core Files ──────────────────────────────────────────────────────

export const coreFiles: string[] = [
  'Tool.ts',
  'commands.ts',
  'query.ts',
  'tasks.ts',
  'context.ts',
  'history.ts',
  'setup.ts',
  'main.tsx',
  'cost-tracker.ts',
  'cli/print.ts',
  'cli/update.ts',
  'cli/remoteIO.ts',
  'cli/exit.ts',
  'cli/structuredIO.ts',
  'cli/ndjsonSafeStringify.ts',
  'cli/transports/SSETransport.ts',
  'cli/transports/ccrClient.ts',
  'cli/transports/WebSocketTransport.ts',
  'cli/transports/HybridTransport.ts',
  'cli/transports/transportUtils.ts',
  'cli/transports/SerialBatchEventUploader.ts',
  'cli/transports/WorkerStateUploader.ts',
  'cli/handlers/mcp.tsx',
  'cli/handlers/util.tsx',
  'cli/handlers/auth.ts',
  'cli/handlers/agents.ts',
  'cli/handlers/autoMode.ts',
  'cli/handlers/plugins.ts',
  'state/AppStateStore.ts',
  'state/AppState.tsx',
  'state/onChangeAppState.ts',
  'state/selectors.ts',
  'state/store.ts',
  'state/teammateViewHelpers.ts',
  'screens/REPL.tsx',
  'screens/ResumeConversation.tsx',
  'screens/Doctor.tsx',
  'interactiveHelpers.tsx',
  'dialogLaunchers.tsx',
  'hooks/useSettings.ts',
  'hooks/useSettingsChange.ts',
  'hooks/useMergedTools.ts',
  'hooks/useMergedCommands.ts',
  'hooks/useCanUseTool.tsx',
];

// ─── Utility & Shared Files ────────────────────────────────────────────────────

export const utilityFiles: string[] = [
  'tools/utils.ts',
  'tools/shared/gitOperationTracking.ts',
  'tools/shared/spawnMultiAgent.ts',
  'tools/testing/TestingPermissionTool.tsx',
  'utils/readEditContext.ts',
  'utils/sdkEventQueue.ts',
  'utils/semver.ts',
  'utils/analyzeContext.ts',
  'utils/sessionState.ts',
  'utils/collapseHookSummaries.ts',
  'utils/QueryGuard.ts',
  'utils/imageValidation.ts',
  'utils/fpsTracker.ts',
  'utils/stats.ts',
  'utils/sideQuery.ts',
  'utils/cwd.ts',
  'utils/jetbrains.ts',
  'utils/userPromptKeywords.ts',
  'utils/classifierApprovals.ts',
  'utils/agentId.ts',
  'utils/slowOperations.ts',
  'utils/fileHistory.ts',
  'utils/mcpValidation.ts',
  'utils/systemPromptType.ts',
  'utils/generatedFiles.ts',
  'utils/privacyLevel.ts',
  'utils/crypto.ts',
  'utils/exampleCommands.ts',
  'utils/claudeCodeHints.ts',
  'utils/earlyInput.ts',
  'utils/queueProcessor.ts',
  'utils/fileStateCache.ts',
  'utils/lazySchema.ts',
  'utils/toolSchemaCache.ts',
  'utils/processUserInput/processSlashCommand.tsx',
  'utils/processUserInput/processTextPrompt.ts',
  'utils/processUserInput/processUserInput.ts',
  'utils/processUserInput/processBashCommand.tsx',
  'utils/bash/parser.ts',
  'utils/bash/treeSitterAnalysis.ts',
  'utils/bash/ParsedCommand.ts',
  'utils/bash/bashParser.ts',
  'utils/bash/shellCompletion.ts',
  'utils/bash/ast.ts',
  'utils/bash/shellPrefix.ts',
  'utils/bash/commands.ts',
  'utils/bash/bashPipeCommand.ts',
  'utils/bash/shellQuote.ts',
  'utils/bash/heredoc.ts',
  'utils/bash/registry.ts',
  'utils/bash/shellQuoting.ts',
  'utils/bash/prefix.ts',
  'utils/bash/ShellSnapshot.ts',
  'utils/bash/specs/time.ts',
  'utils/bash/specs/sleep.ts',
  'utils/bash/specs/timeout.ts',
  'utils/bash/specs/pyright.ts',
  'utils/bash/specs/index.ts',
  'utils/bash/specs/alias.ts',
  'utils/bash/specs/nohup.ts',
  'utils/bash/specs/srun.ts',
];

// ─── Bash Utility Files (for shell execution use cases) ────────────────────────

export const bashUtilityFiles: string[] = [
  'utils/bash/parser.ts',
  'utils/bash/treeSitterAnalysis.ts',
  'utils/bash/ParsedCommand.ts',
  'utils/bash/bashParser.ts',
  'utils/bash/shellCompletion.ts',
  'utils/bash/ast.ts',
  'utils/bash/shellPrefix.ts',
  'utils/bash/commands.ts',
  'utils/bash/bashPipeCommand.ts',
  'utils/bash/shellQuote.ts',
  'utils/bash/heredoc.ts',
  'utils/bash/registry.ts',
  'utils/bash/shellQuoting.ts',
  'utils/bash/prefix.ts',
  'utils/bash/ShellSnapshot.ts',
  'utils/bash/specs/time.ts',
  'utils/bash/specs/sleep.ts',
  'utils/bash/specs/timeout.ts',
  'utils/bash/specs/pyright.ts',
  'utils/bash/specs/index.ts',
  'utils/bash/specs/alias.ts',
  'utils/bash/specs/nohup.ts',
  'utils/bash/specs/srun.ts',
];

// ─── Use Case → File Categories ────────────────────────────────────────────────
// Each use case maps to an array of category keys that get resolved to actual files.

export type FileCategory =
  | 'tools-file-edit'
  | 'tools-file-write'
  | 'tools-file-read'
  | 'tools-shell'
  | 'tools-search'
  | 'tools-web'
  | 'tools-lsp'
  | 'tools-agent'
  | 'tools-task'
  | 'tools-todo'
  | 'tools-plan'
  | 'tools-git'
  | 'tools-mcp'
  | 'tools-comm'
  | 'tools-skill'
  | 'tools-config'
  | 'tools-notebook'
  | 'tools-utility'
  | 'tools-schedule'
  | 'tools-remote'
  | 'subsystem-ide-bridge'
  | 'subsystem-mcp'
  | 'subsystem-permissions'
  | 'subsystem-plugins'
  | 'subsystem-multi-agent'
  | 'subsystem-voice'
  | 'subsystem-lsp'
  | 'subsystem-memory'
  | 'subsystem-api'
  | 'subsystem-auth'
  | 'subsystem-analytics'
  | 'subsystem-compaction'
  | 'subsystem-hooks'
  | 'subsystem-remote'
  | 'subsystem-vim'
  | 'subsystem-git'
  | 'subsystem-settings'
  | 'skill-debug'
  | 'skill-loop'
  | 'skill-batch'
  | 'skill-verify'
  | 'skill-stuck'
  | 'skill-simplify'
  | 'skill-remember'
  | 'skill-schedule'
  | 'skill-chrome'
  | 'skill-api'
  | 'skill-skillify'
  | 'skill-infra'
  | 'core-files'
  | 'utility-files'
  | 'bash-utility';

/**
 * Maps use case IDs to the categories of files they need.
 * The 10 core use cases from the visual learning page:
 *
 * 1. code-gen       - Code Generation & Editing
 * 2. code-nav       - Code Navigation & Understanding
 * 3. debug          - Debugging & Troubleshooting
 * 4. git-vc         - Git & Version Control
 * 5. review         - Code Review & Quality
 * 6. multi-agent    - Multi-Agent Collaboration
 * 7. web-research   - Web Research & Integration
 * 8. config-setup   - Project Configuration & Setup
 * 9. knowledge      - Knowledge & Context Management
 * 10. extensibility - Extensibility & Integration
 */
export const useCaseToFileCategories: Record<string, FileCategory[]> = {
  'code-gen': [
    'tools-file-edit',
    'tools-file-write',
    'tools-file-read',
    'tools-shell',
    'tools-notebook',
    'tools-plan',
    'tools-todo',
    'tools-task',
    'tools-skill',
    'skill-debug',
    'skill-verify',
    'skill-loop',
    'skill-batch',
    'bash-utility',
    'subsystem-hooks',
    'core-files',
    'utility-files',
  ],

  'code-nav': [
    'tools-file-read',
    'tools-search',
    'tools-lsp',
    'tools-glob',
    'subsystem-lsp',
    'bash-utility',
    'utility-files',
  ],

  'debug': [
    'tools-file-read',
    'tools-shell',
    'tools-search',
    'tools-lsp',
    'tools-task',
    'tools-todo',
    'skill-debug',
    'skill-verify',
    'skill-stuck',
    'subsystem-lsp',
    'subsystem-hooks',
    'bash-utility',
    'utility-files',
  ],

  'git-vc': [
    'tools-shell',
    'tools-git',
    'tools-file-read',
    'tools-file-edit',
    'subsystem-git',
    'bash-utility',
    'core-files',
    'utility-files',
  ],

  'review': [
    'tools-file-read',
    'tools-search',
    'tools-shell',
    'tools-plan',
    'tools-task',
    'tools-todo',
    'skill-verify',
    'skill-simplify',
    'subsystem-lsp',
    'subsystem-hooks',
    'bash-utility',
    'utility-files',
  ],

  'multi-agent': [
    'tools-agent',
    'tools-comm',
    'tools-task',
    'tools-todo',
    'tools-remote',
    'tools-schedule',
    'skill-schedule',
    'subsystem-multi-agent',
    'subsystem-remote',
    'subsystem-memory',
    'subsystem-voice',
    'core-files',
    'utility-files',
  ],

  'web-research': [
    'tools-web',
    'tools-file-write',
    'tools-shell',
    'tools-skill',
    'subsystem-mcp',
    'tools-mcp',
    'skill-api',
    'bash-utility',
    'utility-files',
  ],

  'config-setup': [
    'tools-config',
    'tools-shell',
    'tools-file-read',
    'tools-file-write',
    'tools-file-edit',
    'subsystem-settings',
    'subsystem-auth',
    'skill-updateConfig',
    'bash-utility',
    'core-files',
    'utility-files',
  ],

  'knowledge': [
    'tools-file-read',
    'tools-shell',
    'subsystem-memory',
    'subsystem-compaction',
    'subsystem-api',
    'skill-remember',
    'subsystem-hooks',
    'utility-files',
  ],

  'extensibility': [
    'tools-mcp',
    'tools-skill',
    'tools-config',
    'tools-agent',
    'subsystem-mcp',
    'subsystem-plugins',
    'subsystem-hooks',
    'skill-skillify',
    'skill-infra',
    'subsystem-ide-bridge',
    'subsystem-vim',
    'skill-keybindings',
    'core-files',
    'utility-files',
  ],
};

// ─── Category → File Resolution Map ────────────────────────────────────────────
// Maps each FileCategory to the actual file paths it represents.

const categoryToFiles: Record<FileCategory, string[]> = {
  'tools-file-edit': fileMap.FileEditTool,
  'tools-file-write': fileMap.FileWriteTool,
  'tools-file-read': fileMap.FileReadTool,
  'tools-shell': [...fileMap.BashTool, ...fileMap.PowerShellTool],
  'tools-search': [...fileMap.GrepTool, ...fileMap.GlobTool],
  'tools-web': [...fileMap.WebFetchTool, ...fileMap.WebSearchTool],
  'tools-lsp': fileMap.LSPTool,
  'tools-agent': fileMap.AgentTool,
  'tools-task': [
    ...fileMap.TaskCreateTool,
    ...fileMap.TaskGetTool,
    ...fileMap.TaskListTool,
    ...fileMap.TaskUpdateTool,
    ...fileMap.TaskOutputTool,
    ...fileMap.TaskStopTool,
  ],
  'tools-todo': fileMap.TodoWriteTool,
  'tools-plan': [...fileMap.EnterPlanModeTool, ...fileMap.ExitPlanModeTool],
  'tools-git': [...fileMap.EnterWorktreeTool, ...fileMap.ExitWorktreeTool],
  'tools-mcp': [...fileMap.MCPTool, ...fileMap.McpAuthTool, ...fileMap.ListMcpResourcesTool, ...fileMap.ReadMcpResourceTool],
  'tools-comm': [...fileMap.SendMessageTool, ...fileMap.AskUserQuestionTool, ...fileMap.TeamCreateTool, ...fileMap.TeamDeleteTool],
  'tools-skill': fileMap.SkillTool,
  'tools-config': fileMap.ConfigTool,
  'tools-notebook': fileMap.NotebookEditTool,
  'tools-utility': [...fileMap.ToolSearchTool, ...fileMap.BriefTool, ...fileMap.SyntheticOutputTool, ...fileMap.SleepTool, ...fileMap.REPLTool],
  'tools-schedule': fileMap.ScheduleCronTool,
  'tools-remote': fileMap.RemoteTriggerTool,
  'tools-glob': fileMap.GlobTool,
  'subsystem-ide-bridge': subsystemFileMap['ide-bridge'],
  'subsystem-mcp': subsystemFileMap['mcp-service'],
  'subsystem-permissions': subsystemFileMap['tool-permissions'],
  'subsystem-plugins': subsystemFileMap['plugin-system'],
  'subsystem-multi-agent': subsystemFileMap['multi-agent'],
  'subsystem-voice': subsystemFileMap['voice-system'],
  'subsystem-lsp': subsystemFileMap['lsp-integration'],
  'subsystem-memory': subsystemFileMap['memory-system'],
  'subsystem-api': subsystemFileMap['api-client'],
  'subsystem-auth': subsystemFileMap['auth-system'],
  'subsystem-analytics': subsystemFileMap['analytics'],
  'subsystem-compaction': subsystemFileMap['context-compaction'],
  'subsystem-hooks': subsystemFileMap['hook-system'],
  'subsystem-remote': subsystemFileMap['remote-system'],
  'subsystem-vim': subsystemFileMap['vim-integration'],
  'subsystem-git': subsystemFileMap['git-operations'],
  'subsystem-settings': subsystemFileMap['settings-sync'],
  'skill-debug': skillFileMap.debug,
  'skill-loop': skillFileMap.loop,
  'skill-batch': skillFileMap.batch,
  'skill-verify': [...skillFileMap.verify, ...skillFileMap.verifyContent],
  'skill-stuck': skillFileMap.stuck,
  'skill-simplify': skillFileMap.simplify,
  'skill-remember': skillFileMap.remember,
  'skill-schedule': skillFileMap.scheduleRemoteAgents,
  'skill-chrome': skillFileMap.claudeInChrome,
  'skill-api': skillFileMap.claudeApi,
  'skill-skillify': skillFileMap.skillify,
  'skill-updateConfig': skillFileMap.updateConfig,
  'skill-keybindings': skillFileMap.keybindings,
  'skill-infra': skillFileMap['skill-infra'],
  'core-files': coreFiles,
  'utility-files': utilityFiles,
  'bash-utility': bashUtilityFiles,
};

// ─── Public Resolution Function ────────────────────────────────────────────────

/**
 * Resolves one or more use case IDs into a deduplicated list of absolute file paths
 * within the vicode repository.
 *
 * @param useCaseIds - Array of use case IDs (e.g., ['code-gen', 'debug', 'git-vc'])
 * @returns Deduplicated array of absolute file paths
 */
export function resolveFilesForUseCases(useCaseIds: string[]): string[] {
  const VICODE_REPO_PATH = '/home/z/my-project/vicode-repo/src';
  const seen = new Set<string>();
  const result: string[] = [];

  for (const useCaseId of useCaseIds) {
    const categories = useCaseToFileCategories[useCaseId];
    if (!categories) continue;

    for (const category of categories) {
      const files = categoryToFiles[category];
      if (!files) continue;

      for (const file of files) {
        if (!seen.has(file)) {
          seen.add(file);
          result.push(file);
        }
      }
    }
  }

  return result;
}

/**
 * Resolves tool names to their file paths.
 *
 * @param toolNames - Array of tool names (e.g., ['BashTool', 'FileEditTool'])
 * @returns Deduplicated array of relative file paths
 */
export function resolveFilesForTools(toolNames: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const toolName of toolNames) {
    const files = fileMap[toolName];
    if (!files) continue;

    for (const file of files) {
      if (!seen.has(file)) {
        seen.add(file);
        result.push(file);
      }
    }
  }

  return result;
}

/**
 * Resolves subsystem names to their file paths.
 *
 * @param subsystemNames - Array of subsystem names
 * @returns Deduplicated array of relative file paths
 */
export function resolveFilesForSubsystems(subsystemNames: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const name of subsystemNames) {
    const files = subsystemFileMap[name];
    if (!files) continue;

    for (const file of files) {
      if (!seen.has(file)) {
        seen.add(file);
        result.push(file);
      }
    }
  }

  return result;
}

/**
 * Resolves skill names to their file paths.
 *
 * @param skillNames - Array of skill names
 * @returns Deduplicated array of relative file paths
 */
export function resolveFilesForSkills(skillNames: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const name of skillNames) {
    const files = skillFileMap[name];
    if (!files) continue;

    for (const file of files) {
      if (!seen.has(file)) {
        seen.add(file);
        result.push(file);
      }
    }
  }

  return result;
}

// ─── Use Case Descriptions for LLM Prompt ──────────────────────────────────────
// These descriptions are included in the system prompt so the LLM knows what each use case covers.

export const useCaseDescriptions: Record<string, string> = {
  'code-gen': 'Code Generation & Editing — Writing new code, editing existing files, refactoring, multi-file edits, notebook editing',
  'code-nav': 'Code Navigation & Understanding — Searching codebases (grep/glob), reading files, LSP-powered symbol navigation, understanding code structure',
  'debug': 'Debugging & Troubleshooting — Finding and fixing bugs, analyzing errors, reading logs, testing fixes, iterative debugging loops',
  'git-vc': 'Git & Version Control — Git operations, branching, committing, worktree management, PR workflows',
  'review': 'Code Review & Quality — Reviewing code quality, simplifying code, verifying correctness, planning review workflows',
  'multi-agent': 'Multi-Agent Collaboration — Coordinating multiple AI agents, team creation, message passing, remote sessions, scheduled tasks',
  'web-research': 'Web Research & Integration — Web searching, fetching URLs, MCP (Model Context Protocol) integration, external API usage',
  'config-setup': 'Project Configuration & Setup — Project initialization, configuration management, environment setup, settings synchronization',
  'knowledge': 'Knowledge & Context Management — Memory systems, session memory, context compaction, auto-dreaming, knowledge extraction',
  'extensibility': 'Extensibility & Integration — Plugin system, skill creation, MCP servers, custom hooks, IDE bridge integration, Vim mode, keybindings',
};

// ─── All Available Tool Names ──────────────────────────────────────────────────
// Exported for the LLM prompt context.

export const allToolNames = Object.keys(fileMap);

// ─── All Available Subsystem Names ─────────────────────────────────────────────

export const allSubsystemNames = Object.keys(subsystemFileMap);

// ─── All Available Skill Names ─────────────────────────────────────────────────

export const allSkillNames = Object.keys(skillFileMap);

// ─── All Available Use Case IDs ────────────────────────────────────────────────

export const allUseCaseIds = Object.keys(useCaseToFileCategories);
