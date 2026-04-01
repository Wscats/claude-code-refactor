// [Refactored] Extracted from main.tsx - migration logic
import { feature } from 'bun:bundle'
import { getGlobalConfig, saveGlobalConfig } from 'src/utils/config.js'
import { migrateAutoUpdatesToSettings } from 'src/migrations/migrateAutoUpdatesToSettings.js'
import { migrateBypassPermissionsAcceptedToSettings } from 'src/migrations/migrateBypassPermissionsAcceptedToSettings.js'
import { migrateEnableAllProjectMcpServersToSettings } from 'src/migrations/migrateEnableAllProjectMcpServersToSettings.js'
import { resetProToOpusDefault } from 'src/migrations/resetProToOpusDefault.js'
import { migrateSonnet1mToSonnet45 } from 'src/migrations/migrateSonnet1mToSonnet45.js'
import { migrateLegacyOpusToCurrent } from 'src/migrations/migrateLegacyOpusToCurrent.js'
import { migrateSonnet45ToSonnet46 } from 'src/migrations/migrateSonnet45ToSonnet46.js'
import { migrateOpusToOpus1m } from 'src/migrations/migrateOpusToOpus1m.js'
import { migrateReplBridgeEnabledToRemoteControlAtStartup } from 'src/migrations/migrateReplBridgeEnabledToRemoteControlAtStartup.js'
import { resetAutoModeOptInForDefaultOffer } from 'src/migrations/resetAutoModeOptInForDefaultOffer.js'
import { migrateFennecToOpus } from 'src/migrations/migrateFennecToOpus.js'

// Lazy import to avoid pulling in changelog dependencies at startup
async function migrateChangelogFromConfig(): Promise<void> {
  const { migrateChangelogFromConfig: migrate } = await import('src/utils/changelog.js')
  return migrate()
}

// @[MODEL LAUNCH]: Consider any migrations you may need for model strings.
// Bump this when adding a new sync migration so existing users re-run the set.
export const CURRENT_MIGRATION_VERSION = 11

/**
 * Run all synchronous migrations if the stored version is behind.
 * Also fires the async changelog migration (fire-and-forget).
 */
export function runMigrations(): void {
  if (getGlobalConfig().migrationVersion !== CURRENT_MIGRATION_VERSION) {
    migrateAutoUpdatesToSettings()
    migrateBypassPermissionsAcceptedToSettings()
    migrateEnableAllProjectMcpServersToSettings()
    resetProToOpusDefault()
    migrateSonnet1mToSonnet45()
    migrateLegacyOpusToCurrent()
    migrateSonnet45ToSonnet46()
    migrateOpusToOpus1m()
    migrateReplBridgeEnabledToRemoteControlAtStartup()
    if (feature('TRANSCRIPT_CLASSIFIER')) {
      resetAutoModeOptInForDefaultOffer()
    }
    if ("external" === 'ant') {
      migrateFennecToOpus()
    }
    saveGlobalConfig(prev =>
      prev.migrationVersion === CURRENT_MIGRATION_VERSION
        ? prev
        : { ...prev, migrationVersion: CURRENT_MIGRATION_VERSION },
    )
  }
  // Async migration - fire and forget since it's non-blocking
  migrateChangelogFromConfig().catch(() => {
    // Silently ignore migration errors - will retry on next startup
  })
}
