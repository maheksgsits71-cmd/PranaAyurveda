import { useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const orderId = location.state?.orderId;

  useEffect(() => {
    if (!orderId) {
      navigate('/');
    }
  }, [orderId, navigate]);

  return (
    <div className="min-h-screen py-12 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <Card className="max-w-2xl mx-auto">
          <CardContent className="text-center py-12 space-y-6">
            <div className="flex justify-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-primary" />
              </div>
            </div>
            
            <div className="space-y-2">
              <h1 className="text-4xl font-bold">Order Placed Successfully!</h1>
              <p className="text-xl text-muted-foreground">
                Thank you for your order
              </p>
            </div>

            <div className="bg-muted/50 rounded-lg p-6 space-y-2">
              <p className="text-sm text-muted-foreground">Order ID</p>
              <p className="text-2xl font-mono font-bold">{orderId}</p>
            </div>

            <div className="space-y-2">
              <p className="text-muted-foreground">
                We've received your order and will process it shortly.
              </p>
              <p className="text-muted-foreground">
                You'll receive a confirmation email with tracking details soon.
              </p>
            </div>

            <div className="flex gap-4 justify-center">
              <Link to="/profile">
                <Button size="lg">View Orders</Button>
              </Link>
              <Link to="/products">
                <Button variant="outline" size="lg">Continue Shopping</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default OrderSuccess;
