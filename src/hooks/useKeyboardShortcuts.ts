import { useEffect, useCallback } from 'react';

export interface KeyboardShortcuts {
  onFlipBoard?: () => void;
  onNewGame?: () => void;
  onUndo?: () => void;
  onGoToStart?: () => void;
  onGoBack?: () => void;
  onGoForward?: () => void;
  onGoToEnd?: () => void;
  onToggleSound?: () => void;
  onResign?: () => void;
  onOfferDraw?: () => void;
  onToggleHelp?: () => void;
}

export const shortcutDescriptions = [
  { key: 'F', description: 'Flip board' },
  { key: 'N', description: 'New game' },
  { key: 'Z', description: 'Undo move' },
  { key: '←', description: 'Previous move' },
  { key: '→', description: 'Next move' },
  { key: 'Home', description: 'Go to start' },
  { key: 'End', description: 'Go to current' },
  { key: 'M', description: 'Toggle sound' },
  { key: '?', description: 'Show shortcuts' },
];

export function useKeyboardShortcuts(shortcuts: KeyboardShortcuts, enabled: boolean = true) {
  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (!enabled) return;
    
    // Don't trigger shortcuts when typing in input fields
    if (
      event.target instanceof HTMLInputElement ||
      event.target instanceof HTMLTextAreaElement ||
      (event.target as HTMLElement).isContentEditable
    ) {
      return;
    }

    const key = event.key.toLowerCase();
    
    switch (key) {
      case 'f':
        event.preventDefault();
        shortcuts.onFlipBoard?.();
        break;
      case 'n':
        if (!event.ctrlKey && !event.metaKey) {
          event.preventDefault();
          shortcuts.onNewGame?.();
        }
        break;
      case 'z':
        if (!event.ctrlKey && !event.metaKey) {
          event.preventDefault();
          shortcuts.onUndo?.();
        }
        break;
      case 'arrowleft':
        event.preventDefault();
        shortcuts.onGoBack?.();
        break;
      case 'arrowright':
        event.preventDefault();
        shortcuts.onGoForward?.();
        break;
      case 'arrowup':
        event.preventDefault();
        shortcuts.onGoToStart?.();
        break;
      case 'arrowdown':
        event.preventDefault();
        shortcuts.onGoToEnd?.();
        break;
      case 'home':
        event.preventDefault();
        shortcuts.onGoToStart?.();
        break;
      case 'end':
        event.preventDefault();
        shortcuts.onGoToEnd?.();
        break;
      case 'm':
        event.preventDefault();
        shortcuts.onToggleSound?.();
        break;
      case 'r':
        if (!event.ctrlKey && !event.metaKey) {
          event.preventDefault();
          shortcuts.onResign?.();
        }
        break;
      case 'd':
        if (!event.ctrlKey && !event.metaKey) {
          event.preventDefault();
          shortcuts.onOfferDraw?.();
        }
        break;
      case '?':
      case '/':
        if (event.shiftKey || key === '?') {
          event.preventDefault();
          shortcuts.onToggleHelp?.();
        }
        break;
      case 'escape':
        shortcuts.onToggleHelp?.();
        break;
    }
  }, [shortcuts, enabled]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
}
