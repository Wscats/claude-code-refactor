// [Refactored] Barrel file for utils/messages/ modules extracted from utils/messages.ts
//
// This barrel re-exports the extracted sub-modules so that existing imports
// from 'src/utils/messages.js' continue to work via the original file's
// re-exports. New code should import directly from the sub-modules.

export {
  // String constants
  INTERRUPT_MESSAGE,
  INTERRUPT_MESSAGE_FOR_TOOL_USE,
  CANCEL_MESSAGE,
  REJECT_MESSAGE,
  REJECT_MESSAGE_WITH_REASON_PREFIX,
  SUBAGENT_REJECT_MESSAGE,
  SUBAGENT_REJECT_MESSAGE_WITH_REASON_PREFIX,
  PLAN_REJECTION_PREFIX,
  DENIAL_WORKAROUND_GUIDANCE,
  NO_RESPONSE_REQUESTED,
  SYNTHETIC_TOOL_RESULT_PLACEHOLDER,
  SYNTHETIC_MODEL,
  SYNTHETIC_MESSAGES,
  // Functions
  AUTO_REJECT_MESSAGE,
  DONT_ASK_REJECT_MESSAGE,
  isClassifierDenial,
  buildYoloRejectionMessage,
  buildClassifierUnavailableMessage,
  isSyntheticMessage,
  withMemoryCorrectionHint,
  deriveShortMessageId,
  isEmptyMessageText,
  wrapInSystemReminder,
} from './constants.js'

export {
  createSystemMessage,
  createPermissionRetryMessage,
  createBridgeStatusMessage,
  createScheduledTaskFireMessage,
  createStopHookSummaryMessage,
  createTurnDurationMessage,
  createAwaySummaryMessage,
  createMemorySavedMessage,
  createAgentsKilledMessage,
  createApiMetricsMessage,
  createCommandInputMessage,
  createCompactBoundaryMessage,
  createMicrocompactBoundaryMessage,
  createSystemAPIErrorMessage,
} from './systemFactory.js'

export {
  type StreamingToolUse,
  type StreamingThinking,
  handleMessageFromStream,
} from './streaming.js'
