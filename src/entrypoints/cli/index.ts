// [Refactored] Barrel file for CLI entrypoint modules extracted from main.tsx
export { runMigrations, CURRENT_MIGRATION_VERSION } from './migrations.js'
export {
  logTenguInit,
  logStartupTelemetry,
  logManagedSettings,
  getCertEnvVarTelemetry,
} from './telemetry.js'
export {
  startDeferredPrefetches,
  prefetchSystemContextIfSafe,
} from './prefetch.js'
export {
  type TeammateOptions,
  extractTeammateOptions,
  maybeActivateProactive,
  maybeActivateBrief,
  resetCursor,
} from './helpers.js'
