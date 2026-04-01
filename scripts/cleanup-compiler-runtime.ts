#!/usr/bin/env bun
/**
 * React Compiler Runtime Cleanup Script
 *
 * This script removes the React compiler runtime import line from .tsx files.
 * It handles the simplest case: removing `import { c as _c } from "react/compiler-runtime"`
 *
 * For files that use _c() extensively (memoization cache), manual decompilation
 * is needed. This script only removes the import line for files where _c is
 * not actually used in the function bodies (or where it's a simple pattern).
 *
 * Usage: bun run scripts/cleanup-compiler-runtime.ts [--dry-run] [--remove-import-only]
 */

import { readFileSync, writeFileSync } from 'fs'
import { execSync } from 'child_process'

const args = process.argv.slice(2)
const dryRun = args.includes('--dry-run')
const removeImportOnly = args.includes('--remove-import-only')

// Find all files with the compiler runtime import
const files = execSync(
  'grep -rln "react/compiler-runtime" src/ --include="*.tsx"',
  { encoding: 'utf-8' },
)
  .trim()
  .split('\n')
  .filter(Boolean)

console.log(`Found ${files.length} files with react/compiler-runtime`)

let removedImportOnly = 0
let needsManualDecompilation = 0
let alreadyClean = 0

for (const file of files) {
  const content = readFileSync(file, 'utf-8')
  const lines = content.split('\n')

  // Check if _c() is actually used (beyond the import line)
  const importLineIndex = lines.findIndex(line =>
    line.includes('react/compiler-runtime'),
  )

  if (importLineIndex === -1) {
    alreadyClean++
    continue
  }

  // Count _c( usages excluding the import line
  const usageCount = lines.filter(
    (line, i) => i !== importLineIndex && /\b_c\(/.test(line),
  ).length

  if (usageCount === 0 || removeImportOnly) {
    // Safe to just remove the import line
    const newLines = lines.filter((_, i) => i !== importLineIndex)
    const newContent = newLines.join('\n')

    if (dryRun) {
      console.log(`[DRY RUN] Would remove import from: ${file}`)
    } else {
      writeFileSync(file, newContent)
      console.log(`✓ Removed import from: ${file}`)
    }
    removedImportOnly++
  } else {
    // File uses _c() - needs manual decompilation
    if (dryRun) {
      console.log(
        `[SKIP] ${file} uses _c() ${usageCount} times - needs manual decompilation`,
      )
    }
    needsManualDecompilation++
  }
}

console.log('\n--- Summary ---')
console.log(`Total files: ${files.length}`)
console.log(`Import removed (no _c usage): ${removedImportOnly}`)
console.log(`Needs manual decompilation: ${needsManualDecompilation}`)
console.log(`Already clean: ${alreadyClean}`)
if (dryRun) {
  console.log('\n(Dry run - no files were modified)')
}
