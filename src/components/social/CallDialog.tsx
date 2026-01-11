import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Phone, PhoneOff } from 'lucide-react';

interface CallDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  friendName: string;
}

export function CallDialog({ open, onOpenChange, friendName }: CallDialogProps) {
  const [callStatus, setCallStatus] = useState<'calling' | 'connected' | 'ended'>('calling');

  useEffect(() => {
    if (open) {
      setCallStatus('calling');
      // Mock call connection
      const timer = setTimeout(() => {
        setCallStatus('connected');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [open]);

  const endCall = () => {
    setCallStatus('ended');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Call with {friendName}</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col items-center space-y-4">
          <div className="text-center">
            {callStatus === 'calling' && (
              <>
                <div className="animate-pulse text-lg">Calling...</div>
                <p className="text-muted-foreground">Waiting for {friendName} to answer</p>
              </>
            )}
            {callStatus === 'connected' && (
              <>
                <div className="text-green-500 text-lg">Connected</div>
                <p className="text-muted-foreground">Call in progress</p>
              </>
            )}
          </div>
          <Button onClick={endCall} variant="destructive">
            <PhoneOff className="w-4 h-4 mr-2" />
            End Call
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}