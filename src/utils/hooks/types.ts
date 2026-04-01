// [Refactored] Extracted from utils/hooks.ts - hook types and interfaces
import type { ElicitResult } from '@modelcontextprotocol/sdk/types.js'
import type { PermissionResult } from '../permissions/PermissionResult.js'
import type { PermissionRequestResult } from '../../types/hooks.js'
import type { HookResultMessage } from '../../types/message.js'
import type { HookCommand, HookCallback } from '../settings/types.js'
import type { FunctionHook } from './sessionHooks.js'

export interface HookBlockingError {
  blockingError: string
  command: string
}

/** Re-export ElicitResult from MCP SDK as ElicitationResponse for backward compat. */
export type ElicitationResponse = ElicitResult

export interface HookResult {
  message?: HookResultMessage
  systemMessage?: string
  blockingError?: HookBlockingError
  outcome: 'success' | 'blocking' | 'non_blocking_error' | 'cancelled'
  preventContinuation?: boolean
  stopReason?: string
  permissionBehavior?: 'ask' | 'deny' | 'allow' | 'passthrough'
  hookPermissionDecisionReason?: string
  additionalContext?: string
  initialUserMessage?: string
  updatedInput?: Record<string, unknown>
  updatedMCPToolOutput?: unknown
  permissionRequestResult?: PermissionRequestResult
  elicitationResponse?: ElicitationResponse
  watchPaths?: string[]
  elicitationResultResponse?: ElicitationResponse
  retry?: boolean
  hook: HookCommand | HookCallback | FunctionHook
}

export type AggregatedHookResult = {
  message?: HookResultMessage
  blockingError?: HookBlockingError
  preventContinuation?: boolean
  stopReason?: string
  hookPermissionDecisionReason?: string
  hookSource?: string
  permissionBehavior?: PermissionResult['behavior']
  additionalContexts?: string[]
  initialUserMessage?: string
  updatedInput?: Record<string, unknown>
  updatedMCPToolOutput?: unknown
  permissionRequestResult?: PermissionRequestResult
  watchPaths?: string[]
  elicitationResponse?: ElicitationResponse
  elicitationResultResponse?: ElicitationResponse
  retry?: boolean
}

export type HookOutsideReplResult = {
  hookName: string
  hookSource: string
  result: AggregatedHookResult
}

export type ConfigChangeSource =
  | 'settings'
  | 'permissions'
  | 'claude_md'
  | 'mcp_servers'
  | 'skills'

export type InstructionsLoadReason =
  | 'session_start'
  | 'cwd_change'
  | 'file_change'
  | 'config_change'
  | 'compact'

export type InstructionsMemoryType = 'User' | 'Project' | 'Local' | 'Managed'

export type ElicitationHookResult = {
  response?: ElicitationResponse
  additionalContexts?: string[]
}

export type ElicitationResultHookResult = {
  response?: ElicitationResponse
  additionalContexts?: string[]
}
