import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Send, X } from 'lucide-react';
import { Message, User } from '@/types';
import { sendMessage, getMessages, markMessageAsRead } from '@/lib/storage';
import { toast } from 'sonner';

interface ChatBoxProps {
  currentUser: User;
  recipient: User;
  productId: string;
  isOpen: boolean;
  onClose: () => void;
}

const ChatBox = ({ currentUser, recipient, productId, isOpen, onClose }: ChatBoxProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [messageText, setMessageText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      loadMessages();
      // Poll for new messages every 2 seconds
      const interval = setInterval(loadMessages, 2000);
      return () => clearInterval(interval);
    }
  }, [isOpen, currentUser.id, recipient.id, productId]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const loadMessages = () => {
    const allMessages = getMessages(currentUser.id);
    const conversationMessages = allMessages.filter(
      m => 
        (m.senderId === currentUser.id && m.recipientId === recipient.id) ||
        (m.senderId === recipient.id && m.recipientId === currentUser.id)
    );
    
    // Mark as read
    conversationMessages.forEach(msg => {
      if (msg.recipientId === currentUser.id && !msg.read) {
        markMessageAsRead(msg.id);
      }
    });
    
    setMessages(conversationMessages.sort((a, b) => 
      new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    ));
  };

  const handleSendMessage = () => {
    if (!messageText.trim()) {
      toast.error('Please enter a message');
      return;
    }

    const message: Message = {
      id: `msg_${Date.now()}_${Math.random()}`,
      senderId: currentUser.id,
      senderName: currentUser.name,
      recipientId: recipient.id,
      content: messageText,
      timestamp: new Date().toISOString(),
      read: false,
    };

    sendMessage(message);
    setMessageText('');
    loadMessages();
    toast.success('Message sent!');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl max-h-[80vh] flex flex-col">
        <CardHeader className="flex-row items-center justify-between border-b pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground font-bold">
                {recipient.name.charAt(0)}
              </span>
            </div>
            <div>
              <CardTitle>{recipient.name}</CardTitle>
              <p className="text-sm text-muted-foreground">
                {recipient.email}
              </p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </CardHeader>
        
        <CardContent className="flex-1 flex flex-col p-0">
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4" ref={scrollRef}>
              {messages.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <p>No messages yet. Start the conversation!</p>
                </div>
              ) : (
                messages.map(msg => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.senderId === currentUser.id ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-3 ${
                        msg.senderId === currentUser.id
                          ? 'bg-[#3B7A57] text-white'
                          : 'bg-muted text-foreground'
                      }`}
                    >
                      <p className="text-sm font-medium mb-1">
                        {msg.senderName}
                      </p>
                      <p className="text-sm">{msg.content}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {new Date(msg.timestamp).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
          
          <div className="border-t p-4">
            <div className="flex gap-2">
              <Input
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder="Type your message..."
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
              />
              <Button
                onClick={handleSendMessage}
                disabled={isLoading || !messageText.trim()}
                className="bg-[#3B7A57] hover:bg-[#2f6244]"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ChatBox;

