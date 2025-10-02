import { useEffect } from 'react'

export const useKeyboardShortcuts = (shortcuts) => {
  useEffect(() => {
    const handleKeyDown = (event) => {
      const { key, ctrlKey, metaKey, shiftKey, altKey } = event
      
      // Check if any input is focused
      const activeElement = document.activeElement
      const isInputFocused = activeElement && (
        activeElement.tagName === 'INPUT' ||
        activeElement.tagName === 'TEXTAREA' ||
        activeElement.contentEditable === 'true'
      )

      // Skip shortcuts if input is focused (except for specific shortcuts)
      if (isInputFocused && !shortcuts[key]?.allowInInput) {
        return
      }

      const shortcut = shortcuts[key]
      if (shortcut) {
        const modifiersMatch = (
          (shortcut.ctrl === undefined || shortcut.ctrl === (ctrlKey || metaKey)) &&
          (shortcut.shift === undefined || shortcut.shift === shiftKey) &&
          (shortcut.alt === undefined || shortcut.alt === altKey)
        )

        if (modifiersMatch) {
          event.preventDefault()
          shortcut.action()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [shortcuts])
}
