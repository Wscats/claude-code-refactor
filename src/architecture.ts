// Architecture Layer Definitions for Claude Code
//
// This file defines the dependency rules between architectural layers.
// Each layer can only depend on layers below it in the hierarchy.
//
// Layer Hierarchy (top to bottom):
//
// ┌─────────────────────────────────────────────┐
// │  ENTRYPOINTS (main.tsx, sdk/, cli/)          │  ← Top level: CLI, SDK entry
// ├─────────────────────────────────────────────┤
// │  SCREENS (screens/, components/)             │  ← UI layer: React/Ink components
// ├─────────────────────────────────────────────┤
// │  ORCHESTRATION (query/, bridge/, tasks/)     │  ← Business logic orchestration
// ├─────────────────────────────────────────────┤
// │  DOMAIN (tools/, commands/, hooks/)          │  ← Domain logic: tools, commands
// ├─────────────────────────────────────────────┤
// │  SERVICES (services/)                        │  ← External service integrations
// ├─────────────────────────────────────────────┤
// │  STATE (state/, bootstrap/)                  │  ← Application state management
// ├─────────────────────────────────────────────┤
// │  INFRASTRUCTURE (utils/, types/, constants/) │  ← Shared utilities, types
// └─────────────────────────────────────────────┘
//
// DEPENDENCY RULES:
// 1. Each layer may only import from layers BELOW it
// 2. No upward dependencies (e.g., utils/ must NOT import from tools/)
// 3. Same-layer imports are allowed but should be minimized
// 4. Circular dependencies should be broken by:
//    a. Extracting shared types to a lower layer (types/)
//    b. Using dependency injection (pass functions as parameters)
//    c. Using event emitters for cross-layer communication
//    d. Extracting constants to constants/ (lowest layer)
//
// KNOWN CIRCULAR DEPENDENCY PATTERNS TO FIX:
// - main.tsx <-> teammate.ts (via AppState) → Extract teammate types to types/
// - tools.ts <-> TeamCreateTool (via registry) → Use lazy registration
// - messages.ts <-> teammateMailbox.ts → Extract shared types
// - coordinatorMode.ts <-> filesystem.ts → Use dependency injection
// - AgentTool <-> tools.ts → Extract agent types to types/
// - settings/allErrors.ts <-> MCP errors → Extract error types

export const ARCHITECTURE_LAYERS = [
  'infrastructure', // utils/, types/, constants/
  'state',          // state/, bootstrap/
  'services',       // services/
  'domain',         // tools/, commands/, hooks/
  'orchestration',  // query/, bridge/, tasks/
  'screens',        // screens/, components/
  'entrypoints',    // main.tsx, entrypoints/, cli/
] as const

export type ArchitectureLayer = (typeof ARCHITECTURE_LAYERS)[number]

// Directory to layer mapping
export const DIRECTORY_LAYER_MAP: Record<string, ArchitectureLayer> = {
  'utils/': 'infrastructure',
  'types/': 'infrastructure',
  'constants/': 'infrastructure',
  'native-ts/': 'infrastructure',
  'state/': 'state',
  'bootstrap/': 'state',
  'services/': 'services',
  'tools/': 'domain',
  'commands/': 'domain',
  'hooks/': 'domain',
  'context/': 'domain',
  'query/': 'orchestration',
  'bridge/': 'orchestration',
  'tasks/': 'orchestration',
  'ink/': 'orchestration',
  'screens/': 'screens',
  'components/': 'screens',
  'entrypoints/': 'entrypoints',
  'cli/': 'entrypoints',
  'server/': 'entrypoints',
}
