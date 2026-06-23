import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { User, Seller } from '@/types';
import { saveUser, loginUser } from '@/lib/storage';
import { z } from 'zod';

// Validation schemas
const emailSchema = z.string().trim().email({ message: "Invalid email address" }).max(255);
const passwordSchema = z.string().min(6, { message: "Password must be at least 6 characters" }).max(100);
const nameSchema = z.string().trim().min(2, { message: "Name must be at least 2 characters" }).max(100);
const businessNameSchema = z.string().trim().min(2, { message: "Business name must be at least 2 characters" }).max(200);
const detailsSchema = z.string().trim().min(10, { message: "Please provide at least 10 characters" }).max(1000);
const contactSchema = z.string().trim().min(5, { message: "Please provide valid contact info" }).max(200);

interface AuthProps {
  onLogin: (user: User | Seller) => void;
}

const Auth = ({ onLogin }: AuthProps) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('type') === 'seller' ? 'seller' : 'buyer';

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Buyer registration state
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [buyerPassword, setBuyerPassword] = useState('');

  // Seller registration state
  const [sellerName, setSellerName] = useState('');
  const [sellerEmail, setSellerEmail] = useState('');
  const [sellerPassword, setSellerPassword] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [businessDetails, setBusinessDetails] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [certificationDocs, setCertificationDocs] = useState('');

  const handleLogin = () => {
    try {
      emailSchema.parse(loginEmail);
      passwordSchema.parse(loginPassword);
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast.error(error.issues[0].message);
        return;
      }
    }

    const user = loginUser(loginEmail, loginPassword);
    if (user) {
      onLogin(user);
      toast.success('Logged in successfully!');
      navigate('/');
    } else {
      toast.error('Invalid credentials');
    }
  };

  const handleBuyerRegister = () => {
    try {
      nameSchema.parse(buyerName);
      emailSchema.parse(buyerEmail);
      passwordSchema.parse(buyerPassword);
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast.error(error.issues[0].message);
        return;
      }
    }

    const newUser: User = {
      id: `buyer-${Date.now()}`,
      name: buyerName.trim(),
      email: buyerEmail.trim().toLowerCase(),
      password: buyerPassword,
      role: 'buyer',
      createdAt: new Date().toISOString(),
    };

    saveUser(newUser);
    onLogin(newUser);
    toast.success('Welcome to Prana Ayurveda! Registration successful.');
    navigate('/');
  };

  const handleSellerRegister = () => {
    try {
      nameSchema.parse(sellerName);
      emailSchema.parse(sellerEmail);
      passwordSchema.parse(sellerPassword);
      businessNameSchema.parse(businessName);
      detailsSchema.parse(businessDetails);
      contactSchema.parse(contactInfo);
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast.error(error.issues[0].message);
        return;
      }
    }

    const newSeller: Seller = {
      id: `seller-${Date.now()}`,
      name: sellerName.trim(),
      email: sellerEmail.trim().toLowerCase(),
      password: sellerPassword,
      role: 'seller',
      businessName: businessName.trim(),
      businessDetails: businessDetails.trim(),
      contactInfo: contactInfo.trim(),
      certificationDocs: certificationDocs.trim() || 'pending-upload',
      status: 'pending',
      rating: 0,
      reviewCount: 0,
      createdAt: new Date().toISOString(),
    };

    saveUser(newSeller);
    toast.success('Registration submitted! Awaiting admin approval.');
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-subtle py-12 px-4">
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>
      
      <Card className="w-full max-w-2xl shadow-elevated border-2 relative z-10 animate-scale-in">
        <CardHeader className="space-y-3 pb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center shadow-medium">
              <span className="text-primary-foreground font-bold text-2xl">P</span>
            </div>
          </div>
          <CardTitle className="text-4xl text-center bg-gradient-primary bg-clip-text text-transparent">Welcome to Prana Ayurveda</CardTitle>
          <CardDescription className="text-center text-base">Join us on your wellness journey</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-3 p-1 h-auto">
              <TabsTrigger value="login" className="data-[state=active]:bg-gradient-primary data-[state=active]:text-primary-foreground">
                Login
              </TabsTrigger>
              <TabsTrigger value="buyer" className="data-[state=active]:bg-gradient-primary data-[state=active]:text-primary-foreground">
                Register as Buyer
              </TabsTrigger>
              <TabsTrigger value="seller" className="data-[state=active]:bg-gradient-primary data-[state=active]:text-primary-foreground">
                Register as Seller
              </TabsTrigger>
            </TabsList>

            {/* Login Tab */}
            <TabsContent value="login" className="space-y-6 mt-6">
              <div className="space-y-2">
                <Label htmlFor="login-email" className="text-base">Email</Label>
                <Input
                  id="login-email"
                  type="email"
                  placeholder="your@email.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="login-password" className="text-base">Password</Label>
                <Input
                  id="login-password"
                  type="password"
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="h-11"
                />
              </div>
              <div className="bg-gradient-card p-5 rounded-xl border-2 border-border shadow-soft">
                <p className="font-semibold mb-2 text-base">Demo Account:</p>
                <p className="text-sm text-muted-foreground">Admin: admin@pranaayurveda.com / admin123</p>
              </div>
              <Button onClick={handleLogin} className="w-full h-11 text-base shadow-medium hover:shadow-elevated">
                Login to Your Account
              </Button>
            </TabsContent>

            {/* Buyer Registration Tab */}
            <TabsContent value="buyer" className="space-y-6 mt-6">
              <div className="space-y-2">
                <Label htmlFor="buyer-name" className="text-base">Full Name</Label>
                <Input
                  id="buyer-name"
                  placeholder="John Doe"
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="buyer-email" className="text-base">Email</Label>
                <Input
                  id="buyer-email"
                  type="email"
                  placeholder="your@email.com"
                  value={buyerEmail}
                  onChange={(e) => setBuyerEmail(e.target.value)}
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="buyer-password" className="text-base">Password</Label>
                <Input
                  id="buyer-password"
                  type="password"
                  placeholder="Create a strong password"
                  value={buyerPassword}
                  onChange={(e) => setBuyerPassword(e.target.value)}
                  className="h-11"
                />
              </div>
              <div className="bg-primary/5 border-2 border-primary/20 p-5 rounded-xl">
                <p className="text-sm text-foreground">
                  ✓ Instant access after registration<br/>
                  ✓ No approval needed<br/>
                  ✓ Start shopping immediately
                </p>
              </div>
              <Button onClick={handleBuyerRegister} className="w-full h-11 text-base shadow-medium hover:shadow-elevated">
                Create Buyer Account
              </Button>
            </TabsContent>

            {/* Seller Registration Tab */}
            <TabsContent value="seller" className="space-y-5 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="seller-name" className="text-base">Full Name</Label>
                  <Input
                    id="seller-name"
                    placeholder="John Doe"
                    value={sellerName}
                    onChange={(e) => setSellerName(e.target.value)}
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="seller-email" className="text-base">Email</Label>
                  <Input
                    id="seller-email"
                    type="email"
                    placeholder="your@email.com"
                    value={sellerEmail}
                    onChange={(e) => setSellerEmail(e.target.value)}
                    className="h-11"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="seller-password" className="text-base">Password</Label>
                <Input
                  id="seller-password"
                  type="password"
                  placeholder="Create a strong password"
                  value={sellerPassword}
                  onChange={(e) => setSellerPassword(e.target.value)}
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="business-name" className="text-base">Business Name</Label>
                <Input
                  id="business-name"
                  placeholder="Himalayan Herbs Pvt Ltd"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="business-details" className="text-base">Business Details</Label>
                <Textarea
                  id="business-details"
                  placeholder="Tell us about your Ayurvedic manufacturing business..."
                  value={businessDetails}
                  onChange={(e) => setBusinessDetails(e.target.value)}
                  rows={3}
                  className="resize-none"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-info" className="text-base">Contact Information</Label>
                <Input
                  id="contact-info"
                  placeholder="Phone: +91 1234567890"
                  value={contactInfo}
                  onChange={(e) => setContactInfo(e.target.value)}
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="certification-docs" className="text-base">Certification Documents (URL)</Label>
                <Input
                  id="certification-docs"
                  placeholder="https://example.com/certifications.pdf (optional)"
                  value={certificationDocs}
                  onChange={(e) => setCertificationDocs(e.target.value)}
                  className="h-11"
                />
              </div>
              <div className="bg-accent/10 border-2 border-accent/30 p-5 rounded-xl">
                <p className="text-sm text-foreground font-medium mb-2">📋 Seller Approval Process</p>
                <p className="text-sm text-muted-foreground">
                  Your application will be reviewed by our admin team. You'll receive approval notification via email and can login once approved.
                </p>
              </div>
              <Button onClick={handleSellerRegister} className="w-full h-11 text-base shadow-medium hover:shadow-elevated">
                Submit Seller Application
              </Button>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default Auth;
