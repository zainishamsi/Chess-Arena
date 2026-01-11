import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send } from 'lucide-react';

interface ChatMessage {
  id: string;
  from: string;
  to: string;
  message: string;
  timestamp: number;
}

interface ChatPanelProps {
  friends: { id: string; name: string; isOnline: boolean }[];
  chats: ChatMessage[];
  selectedFriend: string;
  onSelectFriend: (name: string) => void;
  onSendMessage: (message: string, to: string) => void;
}

export function ChatPanel({ friends, chats, selectedFriend, onSelectFriend, onSendMessage }: ChatPanelProps) {
  const [chatMessage, setChatMessage] = useState('');

  const sendMessage = () => {
    if (chatMessage.trim() && selectedFriend) {
      onSendMessage(chatMessage.trim(), selectedFriend);
      setChatMessage('');
    }
  };

  const getChatWithFriend = (friendName: string) => {
    return chats.filter(chat =>
      (chat.from === 'You' && chat.to === friendName) ||
      (chat.from === friendName && chat.to === 'You')
    );
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Select Friend to Chat</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 flex-wrap">
            {friends.map((friend) => (
              <Button
                key={friend.id}
                variant={selectedFriend === friend.name ? 'default' : 'outline'}
                size="sm"
                onClick={() => onSelectFriend(friend.name)}
              >
                {friend.name}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {selectedFriend && (
        <Card>
          <CardHeader>
            <CardTitle>Chat with {selectedFriend}</CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-64 mb-4">
              <div className="space-y-2">
                {getChatWithFriend(selectedFriend).map((message) => (
                  <div key={message.id} className={`flex ${message.from === 'You' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs p-2 rounded-lg ${
                      message.from === 'You' ? 'bg-primary text-primary-foreground' : 'bg-muted'
                    }`}>
                      <p className="text-sm">{message.message}</p>
                      <p className="text-xs opacity-70">
                        {new Date(message.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <div className="flex gap-2">
              <Input
                placeholder="Type a message..."
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              />
              <Button onClick={sendMessage}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
}