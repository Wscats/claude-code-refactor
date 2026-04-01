// [Refactored] Circular dependency analysis and tracking
//
// This file documents all known circular dependencies in the codebase,
// their current mitigation strategy, and recommended long-term fixes.
//
// Status: 'mitigated' = using lazy require/import (works but not ideal)
//         'fixed' = properly resolved via architecture changes
//         'open' = known issue, not yet addressed

export const CIRCULAR_DEPENDENCIES = [
  // --- MITIGATED (using lazy require/import) ---
  {
    status: 'mitigated' as const,
    cycle: 'tools/registry.ts -> TeamCreateTool -> ... -> tools/registry.ts',
    mitigation: 'Lazy require for getTeamCreateTool, getTeamDeleteTool, getSendMessageTool',
    fix: 'Extract tool registration into a separate registry pattern with deferred registration',
    file: 'src/tools/registry.ts',
    line: 61,
  },
  {
    status: 'mitigated' as const,
    cycle: 'main.tsx -> teammate.ts -> AppState -> ... -> main.tsx',
    mitigation: 'Lazy require for teammate module',
    fix: 'Extract teammate types to types/ layer; use dependency injection for teammate functions',
    file: 'src/main.tsx',
    line: 68,
  },
  {
    status: 'mitigated' as const,
    cycle: 'messages.ts -> teammateMailbox.ts -> teammate.ts -> ... -> messages.ts',
    mitigation: 'Lazy require for getTeammateMailbox()',
    fix: 'Extract shared message types to types/message.ts (already done); use event emitter for mailbox notifications',
    file: 'src/utils/messages.ts',
    line: 165,
  },
  {
    status: 'mitigated' as const,
    cycle: 'coordinatorMode.ts -> filesystem.ts -> permissions -> coordinatorMode.ts',
    mitigation: 'Inline env check instead of importing coordinatorModule',
    fix: 'Extract coordinator state to a standalone state module',
    file: 'src/coordinator/coordinatorMode.ts',
    line: 21,
  },
  {
    status: 'mitigated' as const,
    cycle: 'AgentTool.tsx -> tools.ts -> AgentTool (via tool registry)',
    mitigation: 'Inline env check instead of coordinatorModule; lazy tool lookup',
    fix: 'Use tool registry pattern with deferred registration',
    file: 'src/tools/AgentTool/AgentTool.tsx',
    line: 221,
  },
  {
    status: 'mitigated' as const,
    cycle: 'AgentTool/builtInAgents.ts -> tools.ts -> AgentTool',
    mitigation: 'Lazy require inside function body',
    fix: 'Extract built-in agent definitions to a separate config module',
    file: 'src/tools/AgentTool/builtInAgents.ts',
    line: 32,
  },
  {
    status: 'mitigated' as const,
    cycle: 'ToolSearchTool/prompt.ts -> forkSubagent -> coordinatorMode',
    mitigation: 'Lazy require for forkSubagent',
    fix: 'Extract subagent forking to an orchestration layer module',
    file: 'src/tools/ToolSearchTool/prompt.ts',
    line: 74,
  },
  {
    status: 'mitigated' as const,
    cycle: 'gitOperationTracking.ts -> dynamic import to avoid cycle',
    mitigation: 'Dynamic import()',
    fix: 'Extract git operation types to infrastructure layer',
    file: 'src/tools/shared/gitOperationTracking.ts',
    line: 231,
  },

  // --- RESOLVED BY EXTRACTION ---
  {
    status: 'fixed' as const,
    cycle: 'settings/allErrors.ts <-> MCP errors',
    mitigation: 'Extracted to separate module to break cycle',
    fix: 'allErrors.ts exists specifically to break this cycle',
    file: 'src/utils/settings/allErrors.ts',
    line: 4,
  },
  {
    status: 'fixed' as const,
    cycle: 'NotebookEditTool constants <-> NotebookEditTool',
    mitigation: 'Constants extracted to constants.ts',
    fix: 'Constants in separate file to avoid circular deps',
    file: 'src/tools/NotebookEditTool/constants.ts',
    line: 1,
  },
  {
    status: 'fixed' as const,
    cycle: 'FileEditTool constants <-> FileEditTool',
    mitigation: 'Constants extracted to constants.ts',
    fix: 'Constants in separate file to avoid circular deps',
    file: 'src/tools/FileEditTool/constants.ts',
    line: 1,
  },
  {
    status: 'fixed' as const,
    cycle: 'BashTool toolName <-> BashTool prompt',
    mitigation: 'Tool name extracted to toolName.ts',
    fix: 'Tool name in separate file to break cycle from prompt.ts',
    file: 'src/tools/BashTool/toolName.ts',
    line: 1,
  },
  {
    status: 'fixed' as const,
    cycle: 'PowerShellTool toolName <-> PowerShellTool prompt',
    mitigation: 'Tool name extracted to toolName.ts',
    fix: 'Tool name in separate file to break cycle from prompt.ts',
    file: 'src/tools/PowerShellTool/toolName.ts',
    line: 1,
  },
  {
    status: 'fixed' as const,
    cycle: 'permissions types <-> permissions implementation',
    mitigation: 'Types extracted to types/permissions.ts',
    fix: 'Permission types in types/ layer to avoid circular deps',
    file: 'src/types/permissions.ts',
    line: 6,
  },

  // --- SELF-REGISTRATION PATTERN ---
  {
    status: 'mitigated' as const,
    cycle: 'swarm/backends/TmuxBackend.ts <-> registry.ts',
    mitigation: 'Self-registration side effect at module load',
    fix: 'Use explicit registration in a bootstrap/init phase',
    file: 'src/utils/swarm/backends/TmuxBackend.ts',
    line: 762,
  },
  {
    status: 'mitigated' as const,
    cycle: 'swarm/backends/ITermBackend.ts <-> registry.ts',
    mitigation: 'Self-registration side effect at module load',
    fix: 'Use explicit registration in a bootstrap/init phase',
    file: 'src/utils/swarm/backends/ITermBackend.ts',
    line: 368,
  },
] as const

export type CircularDependencyStatus = 'mitigated' | 'fixed' | 'open'

export function getOpenCircularDependencies() {
  return CIRCULAR_DEPENDENCIES.filter(d => d.status === 'open')
}

export function getMitigatedCircularDependencies() {
  return CIRCULAR_DEPENDENCIES.filter(d => d.status === 'mitigated')
}

export function getFixedCircularDependencies() {
  return CIRCULAR_DEPENDENCIES.filter(d => d.status === 'fixed')
}
