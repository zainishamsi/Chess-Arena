import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { FriendList } from '../components/social/FriendList';
import { ChatPanel } from '../components/social/ChatPanel';

interface Friend {
  id: string;
  name: string;
  isOnline: boolean;
}

interface Challenge {
  id: string;
  from: string;
  to: string;
  status: 'pending' | 'accepted' | 'declined';
  timestamp: number;
}

interface ChatMessage {
  id: string;
  from: string;
  to: string;
  message: string;
  timestamp: number;
}

export default function Social() {
  const [friends, setFriends] = useState<Friend[]>([]);
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [chats, setChats] = useState<ChatMessage[]>([]);
  const [selectedFriend, setSelectedFriend] = useState<string>('');

  // Load data from localStorage
  useEffect(() => {
    const savedFriends = localStorage.getItem('friends');
    const savedChallenges = localStorage.getItem('challenges');
    const savedChats = localStorage.getItem('chats');

    if (savedFriends) setFriends(JSON.parse(savedFriends));
    if (savedChallenges) setChallenges(JSON.parse(savedChallenges));
    if (savedChats) setChats(JSON.parse(savedChats));
  }, []);

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem('friends', JSON.stringify(friends));
  }, [friends]);

  useEffect(() => {
    localStorage.setItem('challenges', JSON.stringify(challenges));
  }, [challenges]);

  useEffect(() => {
    localStorage.setItem('chats', JSON.stringify(chats));
  }, [chats]);

  const addFriend = (name: string) => {
    if (name.trim() && !friends.find(f => f.name === name)) {
      const newFriend: Friend = {
        id: Date.now().toString(),
        name: name.trim(),
        isOnline: Math.random() > 0.5, // Mock online status
      };
      setFriends([...friends, newFriend]);
    }
  };

  const sendChallenge = (friendName: string) => {
    const newChallenge: Challenge = {
      id: Date.now().toString(),
      from: 'You',
      to: friendName,
      status: 'pending',
      timestamp: Date.now(),
    };
    setChallenges([...challenges, newChallenge]);
    // TODO: socket.emit('invite_game', newChallenge);
  };

  const acceptChallenge = (challengeId: string) => {
    setChallenges(challenges.map(c =>
      c.id === challengeId ? { ...c, status: 'accepted' } : c
    ));
    // TODO: socket.emit('accept_invite', challengeId);
  };

  const declineChallenge = (challengeId: string) => {
    setChallenges(challenges.map(c =>
      c.id === challengeId ? { ...c, status: 'declined' } : c
    ));
  };

  const sendMessage = (message: string, to: string) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      from: 'You',
      to,
      message,
      timestamp: Date.now(),
    };
    setChats([...chats, newMessage]);
    // TODO: socket.emit('chat_message', newMessage);
  };


  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Social</h1>
        <p className="text-muted-foreground">Connect with friends and join clubs.</p>
      </div>

      <Tabs defaultValue="friends" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="friends">Friends</TabsTrigger>
          <TabsTrigger value="challenges">Challenges</TabsTrigger>
          <TabsTrigger value="chat">Chat</TabsTrigger>
        </TabsList>

        <TabsContent value="friends" className="space-y-4">
          <FriendList
            friends={friends}
            onAddFriend={addFriend}
            onChallenge={sendChallenge}
          />
        </TabsContent>

        <TabsContent value="challenges" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Challenges</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-64">
                <div className="space-y-2">
                  {challenges.length === 0 ? (
                    <p className="text-muted-foreground">No challenges yet.</p>
                  ) : (
                    challenges.map((challenge) => (
                      <div key={challenge.id} className="flex items-center justify-between p-2 border rounded">
                        <div>
                          <p className="font-medium">
                            {challenge.from} challenged {challenge.to}
                          </p>
                          <Badge variant={
                            challenge.status === 'accepted' ? 'default' :
                            challenge.status === 'declined' ? 'destructive' : 'secondary'
                          }>
                            {challenge.status}
                          </Badge>
                        </div>
                        {challenge.to === 'You' && challenge.status === 'pending' && (
                          <div className="flex gap-2">
                            <Button size="sm" onClick={() => acceptChallenge(challenge.id)}>
                              Accept
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => declineChallenge(challenge.id)}>
                              Decline
                            </Button>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="chat" className="space-y-4">
          <ChatPanel
            friends={friends}
            chats={chats}
            selectedFriend={selectedFriend}
            onSelectFriend={setSelectedFriend}
            onSendMessage={sendMessage}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}