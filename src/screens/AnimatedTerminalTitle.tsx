// [Refactored] Extracted from screens/REPL.tsx - AnimatedTerminalTitle component
// Decompiled from React compiler output to clean source
import React, { useEffect, useState } from 'react'
import { useTerminalFocus } from '../hooks/useTerminalFocus.js'
import { useTerminalTitle } from '../hooks/useTerminalTitle.js'

const TITLE_ANIMATION_FRAMES = ['⠂', '⠐']
const TITLE_STATIC_PREFIX = '✳'
const TITLE_ANIMATION_INTERVAL_MS = 960

type AnimatedTerminalTitleProps = {
  isAnimating: boolean
  title: string
  disabled: boolean
  noPrefix: boolean
}

/**
 * Sets the terminal tab title, with an animated prefix glyph while a query
 * is running. Renders nothing visible — purely a side-effect component.
 */
export function AnimatedTerminalTitle({
  isAnimating,
  title,
  disabled,
  noPrefix,
}: AnimatedTerminalTitleProps): null {
  const terminalFocused = useTerminalFocus()
  const [frame, setFrame] = useState(0)

  useEffect(() => {
    if (disabled || noPrefix || !isAnimating || !terminalFocused) {
      return
    }
    const interval = setInterval(() => {
      setFrame(f => (f + 1) % TITLE_ANIMATION_FRAMES.length)
    }, TITLE_ANIMATION_INTERVAL_MS)
    return () => clearInterval(interval)
  }, [disabled, noPrefix, isAnimating, terminalFocused])

  const prefix = isAnimating
    ? (TITLE_ANIMATION_FRAMES[frame] ?? TITLE_STATIC_PREFIX)
    : TITLE_STATIC_PREFIX

  useTerminalTitle(disabled ? null : noPrefix ? title : `${prefix} ${title}`)

  return null
}
