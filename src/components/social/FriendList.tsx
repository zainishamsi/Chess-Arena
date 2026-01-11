import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { UserPlus, Swords, Phone } from 'lucide-react';
import { CallDialog } from './CallDialog';

interface Friend {
  id: string;
  name: string;
  isOnline: boolean;
}

interface FriendListProps {
  friends: Friend[];
  onAddFriend: (name: string) => void;
  onChallenge: (name: string) => void;
}

export function FriendList({ friends, onAddFriend, onChallenge }: FriendListProps) {
  const [newFriendName, setNewFriendName] = useState('');
  const [callDialogOpen, setCallDialogOpen] = useState(false);
  const [callingFriend, setCallingFriend] = useState<string>('');

  const addFriend = () => {
    if (newFriendName.trim() && !friends.find(f => f.name === newFriendName)) {
      onAddFriend(newFriendName.trim());
      setNewFriendName('');
    }
  };

  const handleCall = (friendName: string) => {
    setCallingFriend(friendName);
    setCallDialogOpen(true);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Add Friend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input
              placeholder="Enter friend name"
              value={newFriendName}
              onChange={(e) => setNewFriendName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addFriend()}
            />
            <Button onClick={addFriend}>
              <UserPlus className="w-4 h-4 mr-2" />
              Add
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Friends List</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-64">
            <div className="space-y-2">
              {friends.length === 0 ? (
                <p className="text-muted-foreground">No friends yet. Add some!</p>
              ) : (
                friends.map((friend) => (
                  <div key={friend.id} className="flex items-center justify-between p-2 border rounded">
                    <div className="flex items-center gap-2">
                      <Avatar>
                        <AvatarFallback>{friend.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <span>{friend.name}</span>
                        <div className={`text-xs ${friend.isOnline ? 'text-green-500' : 'text-gray-500'}`}>
                          {friend.isOnline ? 'Online' : 'Offline'}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => handleCall(friend.name)}>
                        <Phone className="w-4 h-4 mr-2" />
                        Call
                      </Button>
                      <Button size="sm" onClick={() => onChallenge(friend.name)}>
                        <Swords className="w-4 h-4 mr-2" />
                        Challenge
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      <CallDialog
        open={callDialogOpen}
        onOpenChange={setCallDialogOpen}
        friendName={callingFriend}
      />
    </>
  );
}