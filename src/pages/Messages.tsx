import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send } from 'lucide-react';
import { getMessages, sendMessage, getUsers, markMessageAsRead } from '@/lib/storage';
import { Message, User, Seller } from '@/types';
import { toast } from 'sonner';

interface MessagesProps {
  currentUser: (User | Seller) | null;
}

const Messages = ({ currentUser }: MessagesProps) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const sellerId = searchParams.get('seller');

  const [conversations, setConversations] = useState<{ [key: string]: Message[] }>({});
  const [selectedUserId, setSelectedUserId] = useState<string | null>(sellerId);
  const [messageText, setMessageText] = useState('');

  useEffect(() => {
    if (!currentUser) {
      navigate('/auth');
      return;
    }
    loadMessages();
  }, [currentUser, navigate]);

  const loadMessages = () => {
    if (!currentUser) return;

    const messages = getMessages(currentUser.id);
    const grouped: { [key: string]: Message[] } = {};

    messages.forEach(msg => {
      const otherUserId = msg.senderId === currentUser.id ? msg.recipientId : msg.senderId;
      if (!grouped[otherUserId]) {
        grouped[otherUserId] = [];
      }
      grouped[otherUserId].push(msg);
    });

    // Sort messages by timestamp
    Object.keys(grouped).forEach(userId => {
      grouped[userId].sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
    });

    setConversations(grouped);

    // Auto-select seller if provided in URL
    if (sellerId && !selectedUserId) {
      setSelectedUserId(sellerId);
    }
  };

  const handleSendMessage = () => {
    if (!currentUser || !selectedUserId || !messageText.trim()) {
      toast.error('Please enter a message');
      return;
    }

    const message: Message = {
      id: `msg-${Date.now()}`,
      senderId: currentUser.id,
      senderName: currentUser.name,
      recipientId: selectedUserId,
      content: messageText,
      timestamp: new Date().toISOString(),
      read: false,
    };

    sendMessage(message);
    setMessageText('');
    loadMessages();
    toast.success('Message sent!');
  };

  const users = getUsers();
  const selectedUser = selectedUserId ? users.find(u => u.id === selectedUserId) : null;
  const currentMessages = selectedUserId ? (conversations[selectedUserId] || []) : [];

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">Messages</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Conversations List */}
          <Card className="md:col-span-1">
            <CardHeader>
              <CardTitle>Conversations</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-[600px]">
                {Object.keys(conversations).length > 0 ? (
                  <div className="divide-y">
                    {Object.keys(conversations).map(userId => {
                      const user = users.find(u => u.id === userId);
                      const lastMessage = conversations[userId][conversations[userId].length - 1];
                      const unreadCount = conversations[userId].filter(
                        m => m.recipientId === currentUser?.id && !m.read
                      ).length;

                      return (
                        <button
                          key={userId}
                          onClick={() => {
                            setSelectedUserId(userId);
                            // Mark messages as read
                            conversations[userId].forEach(m => {
                              if (m.recipientId === currentUser?.id && !m.read) {
                                markMessageAsRead(m.id);
                              }
                            });
                          }}
                          className={`w-full p-4 text-left hover:bg-muted transition-colors ${
                            selectedUserId === userId ? 'bg-muted' : ''
                          }`}
                        >
                          <div className="flex justify-between items-start mb-1">
                            <p className="font-semibold">{user?.name || 'Unknown User'}</p>
                            {unreadCount > 0 && (
                              <Badge variant="default" className="ml-2">
                                {unreadCount}
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-1">
                            {lastMessage.content}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-4 text-center text-muted-foreground">
                    No conversations yet
                  </div>
                )}
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Message Thread */}
          <Card className="md:col-span-2">
            {selectedUser ? (
              <>
                <CardHeader>
                  <CardTitle>{selectedUser.name}</CardTitle>
                  <CardDescription>
                    {selectedUser.role === 'seller' ? (selectedUser as Seller).businessName : selectedUser.email}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[450px] mb-4 border rounded-lg p-4">
                    <div className="space-y-4">
                      {currentMessages.map(msg => (
                        <div
                          key={msg.id}
                          className={`flex ${
                            msg.senderId === currentUser?.id ? 'justify-end' : 'justify-start'
                          }`}
                        >
                          <div
                            className={`max-w-[70%] p-3 rounded-lg ${
                              msg.senderId === currentUser?.id
                                ? 'bg-primary text-primary-foreground'
                                : 'bg-muted'
                            }`}
                          >
                            <p className="text-sm mb-1">{msg.content}</p>
                            <p className="text-xs opacity-70">
                              {new Date(msg.timestamp).toLocaleTimeString()}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>

                  <div className="flex space-x-2">
                    <Textarea
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      placeholder="Type your message..."
                      rows={2}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                    />
                    <Button onClick={handleSendMessage} size="icon" className="h-auto">
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </>
            ) : (
              <CardContent className="h-[600px] flex items-center justify-center">
                <p className="text-xl text-muted-foreground">
                  Select a conversation to start messaging
                </p>
              </CardContent>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Messages;
