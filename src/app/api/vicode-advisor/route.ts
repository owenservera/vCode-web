/**
 * Vicode Advisor API Route
 *
 * POST /api/vicode-advisor
 *
 * Takes a user's project description and uses AI to:
 * 1. Identify which Claude Code (vicode) capabilities help their project
 * 2. Match relevant tools, skills, subsystems, and use cases
 * 3. Create a downloadable .tar.gz package with relevant source files
 * 4. Provide instructions on how to use those files
 */

import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';
import {
  allToolNames,
  allSubsystemNames,
  allSkillNames,
  allUseCaseIds,
  useCaseDescriptions,
  resolveFilesForUseCases,
} from '@/lib/vicode-file-mapping';
import { createVicodePackage } from '@/lib/vicode-tar-packager';

// ─── Tool metadata for enriching LLM responses ──────────────────────────────────

const toolMeta: Record<string, { type: string; description: string }> = {
  FileReadTool: { type: 'read', description: 'Read files (text, images, PDFs, notebooks)' },
  FileWriteTool: { type: 'write', description: 'Create or overwrite files' },
  FileEditTool: { type: 'write', description: 'Partial file modification via string replacement' },
  GlobTool: { type: 'search', description: 'Find files matching glob patterns' },
  GrepTool: { type: 'search', description: 'Content search using ripgrep' },
  BashTool: { type: 'execute', description: 'Execute shell commands in bash' },
  PowerShellTool: { type: 'execute', description: 'Execute PowerShell commands' },
  REPLTool: { type: 'execute', description: 'Run code in a REPL session' },
  AgentTool: { type: 'agent', description: 'Spawn a sub-agent for complex tasks' },
  SendMessageTool: { type: 'agent', description: 'Send messages between agents' },
  TeamCreateTool: { type: 'agent', description: 'Create a team of parallel agents' },
  TeamDeleteTool: { type: 'agent', description: 'Remove a team agent' },
  TaskCreateTool: { type: 'task', description: 'Create a new background task' },
  TaskUpdateTool: { type: 'task', description: 'Update task status' },
  TaskGetTool: { type: 'task', description: 'Get details of a specific task' },
  TaskListTool: { type: 'task', description: 'List all tasks' },
  TaskOutputTool: { type: 'task', description: 'Get output from a completed task' },
  TaskStopTool: { type: 'task', description: 'Stop a running task' },
  WebFetchTool: { type: 'web', description: 'Fetch content from a URL' },
  WebSearchTool: { type: 'web', description: 'Search the web' },
  MCPTool: { type: 'mcp', description: 'Invoke tools on connected MCP servers' },
  ListMcpResourcesTool: { type: 'mcp', description: 'List resources from MCP servers' },
  ReadMcpResourceTool: { type: 'mcp', description: 'Read a specific MCP resource' },
  McpAuthTool: { type: 'mcp', description: 'Handle MCP server authentication' },
  ToolSearchTool: { type: 'mcp', description: 'Discover deferred tools from MCP servers' },
  NotebookEditTool: { type: 'write', description: 'Edit Jupyter notebook cells' },
  LSPTool: { type: 'analyze', description: 'Language Server Protocol operations' },
  SkillTool: { type: 'extend', description: 'Execute a registered skill' },
  ConfigTool: { type: 'config', description: 'Read or modify Claude Code configuration' },
  EnterPlanModeTool: { type: 'mode', description: 'Switch to planning mode' },
  ExitPlanModeTool: { type: 'mode', description: 'Exit planning mode' },
  EnterWorktreeTool: { type: 'mode', description: 'Isolate work in a git worktree' },
  ExitWorktreeTool: { type: 'mode', description: 'Exit worktree isolation' },
  SleepTool: { type: 'mode', description: 'Pause execution (proactive mode)' },
  AskUserQuestionTool: { type: 'interact', description: 'Prompt the user for input' },
  BriefTool: { type: 'analyze', description: 'Generate a brief/summary' },
  TodoWriteTool: { type: 'write', description: 'Write to a structured todo file' },
  ScheduleCronTool: { type: 'extend', description: 'Create a scheduled cron trigger' },
  RemoteTriggerTool: { type: 'extend', description: 'Fire a remote trigger' },
  SyntheticOutputTool: { type: 'analyze', description: 'Generate structured output' },
};

// ─── Use case display info ──────────────────────────────────────────────────────

const useCaseDisplay: Record<string, { name: string; description: string }> = {
  'code-gen': { name: 'Code Generation & Editing', description: 'Write, create, and modify code across any language' },
  'code-nav': { name: 'Code Navigation & Understanding', description: 'Explore, search, and understand large codebases' },
  debug: { name: 'Debugging & Troubleshooting', description: 'Identify, diagnose, and resolve bugs' },
  'git-vc': { name: 'Git & Version Control', description: 'Full git workflow — commits, branches, PRs' },
  review: { name: 'Code Review & Quality', description: 'AI-powered code reviews, security audits' },
  'multi-agent': { name: 'Multi-Agent Collaboration', description: 'Spawn sub-agents, create parallel teams' },
  'web-research': { name: 'Web Research & Integration', description: 'Search the web, fetch docs, integrate via MCP' },
  'config-setup': { name: 'Project Configuration & Setup', description: 'Configure environments, manage permissions' },
  knowledge: { name: 'Knowledge & Context Management', description: 'Manage persistent memory and conversation context' },
  extensibility: { name: 'Extensibility & Integration', description: 'Extend via plugins, skills, MCP servers, IDE bridges' },
};

// ─── System Prompt ─────────────────────────────────────────────────────────────

function buildSystemPrompt(): string {
  const useCasesList = allUseCaseIds
    .map(id => `- "${id}": ${useCaseDescriptions[id]}`)
    .join('\n');

  return `You are an expert code architecture advisor for Claude Code (codename "vicode"), Anthropic's AI coding assistant. Your job is to analyze a user's project description and identify which Claude Code capabilities, tools, subsystems, and skills would be most useful for their project.

## Available Use Cases
${useCasesList}

## Available Tools (${allToolNames.length})
${allToolNames.map(t => `- ${t}`).join('\n')}

## Available Subsystems (${allSubsystemNames.length})
${allSubsystemNames.map(s => `- ${s}`).join('\n')}

## Available Skills (${allSkillNames.length})
${allSkillNames.map(s => `- ${s}`).join('\n')}

## How to Analyze

1. Read the user's project description carefully
2. Determine which use cases are relevant to their project (pick 1-5 most relevant)
3. For each use case, identify the specific tools, subsystems, and skills that would help
4. Assess priority: "high" if the project strongly aligns, "medium" if moderate alignment, "low" if weak alignment
5. Write clear, actionable instructions explaining how to use the recommended capabilities
6. Match relevant commands (slash commands) the user would benefit from
7. For each matched use case, write a brief "relevance" explaining why it matters for this specific project

## Response Format

You MUST respond with ONLY valid JSON (no markdown, no code fences). The JSON must have this exact structure:
{
  "analysis": "A detailed 2-3 paragraph explanation of which Claude Code capabilities help the user's project and why",
  "useCases": [
    { "id": "use-case-id", "relevance": "Why this use case matters for the user's specific project" }
  ],
  "matchedTools": ["ToolName1", "ToolName2"],
  "matchedCommands": ["/command1", "/command2"],
  "instructions": "Step-by-step instructions (5-10 steps) for using the packaged source files. Be specific about what to look at and how each file/component helps.",
  "priority": "high|medium|low"
}

### Key Rules:
- Only use use case IDs from the list above
- Only use tool names from the list above
- Only use subsystem names from the list above
- Only use skill names from the list above
- Include 1-5 use cases, each with a relevance field
- The analysis should explain the reasoning clearly
- Instructions should be practical and specific
- Priority should reflect how well the project matches Claude Code's strengths`;
}

// ─── POST Handler ──────────────────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message } = body;

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'A non-empty "message" field is required.' },
        { status: 400 }
      );
    }

    if (message.length > 5000) {
      return NextResponse.json(
        { success: false, error: 'Message is too long. Please keep it under 5000 characters.' },
        { status: 400 }
      );
    }

    // Step 1: Call LLM to analyze the project
    const zai = await ZAI.create();

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'assistant',
          content: buildSystemPrompt(),
        },
        {
          role: 'user',
          content: `Analyze this project and recommend Claude Code capabilities:\n\n${message}`,
        },
      ],
      temperature: 0.3,
      max_tokens: 2000,
      thinking: { type: 'disabled' },
    });

    const rawContent = completion.choices[0]?.message?.content;

    if (!rawContent) {
      return NextResponse.json(
        { success: false, error: 'AI analysis returned no content. Please try again.' },
        { status: 500 }
      );
    }

    // Step 2: Parse the JSON response from the LLM
    let parsed: Record<string, unknown>;
    try {
      const cleaned = rawContent
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/i, '')
        .replace(/\s*```$/i, '')
        .trim();

      parsed = JSON.parse(cleaned);
    } catch {
      return NextResponse.json(
        {
          success: false,
          error: 'Failed to parse AI analysis results. The AI returned an unexpected format.',
        },
        { status: 502 }
      );
    }

    const useCaseIds = (parsed.useCases as Array<{ id: string; relevance?: string }>) || [];

    if (useCaseIds.length === 0) {
      return NextResponse.json({
        success: false,
        error: 'AI analysis did not return any use cases.',
      });
    }

    // Step 3: Resolve file paths from matched use cases
    const ids = useCaseIds.map(uc => uc.id);
    const resolvedFiles = resolveFilesForUseCases(ids);

    if (resolvedFiles.length === 0) {
      return NextResponse.json({
        success: true,
        analysis: parsed.analysis || 'Analysis complete but no files could be matched.',
        useCases: useCaseIds.map(uc => ({
          id: uc.id,
          name: useCaseDisplay[uc.id]?.name || uc.id,
          description: useCaseDisplay[uc.id]?.description || '',
          relevance: uc.relevance || '',
        })),
        matchedTools: ((parsed.matchedTools as string[]) || []).map(name => ({
          name,
          type: toolMeta[name]?.type || 'unknown',
          description: toolMeta[name]?.description || '',
        })),
        matchedCommands: (parsed.matchedCommands as string[]) || [],
        instructions: parsed.instructions || 'No specific instructions available.',
        error: 'No matching files found in the repository for the identified use cases.',
      });
    }

    // Step 4: Create the tar package
    let packageResult;
    try {
      packageResult = createVicodePackage(resolvedFiles);
    } catch (err) {
      return NextResponse.json(
        {
          success: false,
          error: 'Failed to create download package. Please try again.',
        },
        { status: 500 }
      );
    }

    // Step 5: Return the complete response matching frontend expectations
    return NextResponse.json({
      success: true,
      analysis: parsed.analysis || '',
      useCases: useCaseIds.map(uc => ({
        id: uc.id,
        name: useCaseDisplay[uc.id]?.name || uc.id,
        description: useCaseDisplay[uc.id]?.description || '',
        relevance: uc.relevance || `This capability helps with your project's needs.`,
      })),
      matchedTools: ((parsed.matchedTools as string[]) || []).map(name => ({
        name,
        type: toolMeta[name]?.type || 'unknown',
        description: toolMeta[name]?.description || '',
      })),
      matchedCommands: (parsed.matchedCommands as string[]) || [],
      instructions: parsed.instructions || '',
      packageId: packageResult.packageId,
      fileCount: packageResult.fileCount,
      sizeKB: packageResult.sizeKB,
    });
  } catch (error) {
    console.error('[vicode-advisor] Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'An unexpected error occurred while processing your request.',
      },
      { status: 500 }
    );
  }
}
