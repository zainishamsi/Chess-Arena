import { Keyboard, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { shortcutDescriptions } from '@/hooks/useKeyboardShortcuts';

interface KeyboardShortcutsHelpProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function KeyboardShortcutsHelp({ open, onOpenChange }: KeyboardShortcutsHelpProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Keyboard className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              <p>Keyboard shortcuts (press ?)</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Keyboard className="h-5 w-5" />
            Keyboard Shortcuts
          </DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-3 py-4">
          {shortcutDescriptions.map(({ key, description }) => (
            <div key={key} className="flex items-center gap-3">
              <kbd className="px-2 py-1 text-xs font-semibold text-foreground bg-muted border border-border rounded min-w-[2rem] text-center">
                {key}
              </kbd>
              <span className="text-sm text-muted-foreground">{description}</span>
            </div>
          ))}
        </div>
        <div className="text-xs text-muted-foreground pt-2 border-t border-border">
          Press <kbd className="px-1 py-0.5 text-xs bg-muted border rounded">Esc</kbd> or <kbd className="px-1 py-0.5 text-xs bg-muted border rounded">?</kbd> to close
        </div>
      </DialogContent>
    </Dialog>
  );
}
