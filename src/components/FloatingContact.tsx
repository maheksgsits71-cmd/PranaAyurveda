import { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, X } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const FloatingContact = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Contact Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {isOpen && (
          <Card className="absolute bottom-20 right-0 w-80 shadow-elevated animate-scale-in">
            <CardContent className="p-4 space-y-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-lg">Contact Us</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="h-6 w-6 p-0"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              
              <a
                href="mailto:contact@pranaayurveda.com"
                className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm">Email Us</p>
                  <p className="text-xs text-muted-foreground">contact@pranaayurveda.com</p>
                </div>
              </a>

              <a
                href="tel:+919876543210"
                className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-medium text-sm">Call Us</p>
                  <p className="text-xs text-muted-foreground">+91 98765 43210</p>
                </div>
              </a>

              <div className="flex items-start space-x-3 p-3 rounded-lg">
                <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <p className="font-medium text-sm">Visit Us</p>
                  <p className="text-xs text-muted-foreground">123 Wellness Street, Mumbai, Maharashtra</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
        
        <Button
          size="lg"
          onClick={() => setIsOpen(!isOpen)}
          className="h-16 w-16 rounded-full shadow-elevated hover:shadow-3d transition-all hover:scale-110 pulse-glow"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </div>
    </>
  );
};

export default FloatingContact;
