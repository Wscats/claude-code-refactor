// [Refactored] Extracted from screens/REPL.tsx - TranscriptModeFooter component
// Decompiled from React compiler output to clean source
import React from 'react'
import { Box, Text } from '../ink/index.js'
import { useShortcutDisplay } from '../hooks/useShortcutDisplay.js'
import figures from 'figures'

type TranscriptModeFooterProps = {
  showAllInTranscript: boolean
  virtualScroll: boolean
  searchBadge: { current: number; count: number } | null
  suppressShowAll?: boolean
  status: string | null
}

/**
 * Footer bar shown in transcript mode with navigation hints and search badge.
 */
export function TranscriptModeFooter({
  showAllInTranscript,
  virtualScroll,
  searchBadge,
  suppressShowAll = false,
  status,
}: TranscriptModeFooterProps): React.ReactNode {
  const toggleShortcut = useShortcutDisplay(
    'app:toggleTranscript',
    'Global',
    'ctrl+o',
  )
  const showAllShortcut = useShortcutDisplay(
    'transcript:toggleShowAll',
    'Transcript',
    'ctrl+e',
  )

  const suffix = searchBadge
    ? ' · n/N to navigate'
    : virtualScroll
      ? ` · ${figures.arrowUp}${figures.arrowDown} scroll · home/end top/bottom`
      : suppressShowAll
        ? ''
        : ` · ${showAllShortcut} to ${showAllInTranscript ? 'collapse' : 'show all'}`

  const rightContent = status ? (
    <>
      <Box flexGrow={1} />
      <Text>{status} </Text>
    </>
  ) : searchBadge ? (
    <>
      <Box flexGrow={1} />
      <Text dimColor>
        {searchBadge.current}/{searchBadge.count}{'  '}
      </Text>
    </>
  ) : null

  return (
    <Box
      noSelect
      alignItems="center"
      alignSelf="center"
      borderTopDimColor
      borderBottom={false}
      borderLeft={false}
      borderRight={false}
      borderStyle="single"
      marginTop={1}
      paddingLeft={2}
      width="100%"
    >
      <Text dimColor>
        Showing detailed transcript · {toggleShortcut} to toggle{suffix}
      </Text>
      {rightContent}
    </Box>
  )
}
