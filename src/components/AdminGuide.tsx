import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck, Users, Package, CheckCircle, XCircle } from 'lucide-react';

const AdminGuide = () => {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold mb-4 gradient-text">Admin Panel Guide</h1>
        <p className="text-muted-foreground text-lg">Complete guide to managing your Prana Ayurveda marketplace</p>
      </div>

      {/* Access Credentials */}
      <Card className="mb-6 border-primary/50 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-primary" />
            Admin Access
          </CardTitle>
          <CardDescription>Use these credentials to access the admin panel</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="bg-muted p-4 rounded-lg">
            <p className="font-semibold mb-2">Login Credentials:</p>
            <div className="space-y-1 font-mono text-sm">
              <p><span className="text-muted-foreground">Email:</span> <span className="text-primary font-bold">admin@pranaayurveda.com</span></p>
              <p><span className="text-muted-foreground">Password:</span> <span className="text-primary font-bold">admin123</span></p>
            </div>
          </div>
          <div className="flex items-start gap-2 text-sm text-muted-foreground">
            <ShieldCheck className="w-4 h-4 mt-0.5 text-primary" />
            <p>Navigate to the Login page, enter these credentials, and you'll be redirected to the admin dashboard.</p>
          </div>
        </CardContent>
      </Card>

      {/* Seller Approval */}
      <Card className="mb-6 card-3d hover-float">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            Seller Approval Process
          </CardTitle>
          <CardDescription>Review and approve new seller applications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Badge variant="outline" className="mt-1">Step 1</Badge>
              <div>
                <p className="font-semibold">Navigate to Pending Sellers Tab</p>
                <p className="text-sm text-muted-foreground">Click on the "Pending Sellers" tab in the admin dashboard</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Badge variant="outline" className="mt-1">Step 2</Badge>
              <div>
                <p className="font-semibold">Review Seller Information</p>
                <p className="text-sm text-muted-foreground">Check business name, details, contact info, and certification documents</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Badge variant="outline" className="mt-1">Step 3</Badge>
              <div>
                <p className="font-semibold">Approve or Reject</p>
                <div className="flex gap-2 mt-2">
                  <div className="flex items-center gap-1 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span>Click <strong>Approve</strong> to accept the seller</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm">
                    <XCircle className="w-4 h-4 text-destructive" />
                    <span>Click <strong>Reject</strong> to decline</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-blue-50 dark:bg-blue-950/30 p-3 rounded-lg border border-blue-200 dark:border-blue-900">
            <p className="text-sm font-semibold text-blue-900 dark:text-blue-300">Important:</p>
            <p className="text-sm text-blue-800 dark:text-blue-400">Only approved sellers can login and list products on the marketplace.</p>
          </div>
        </CardContent>
      </Card>

      {/* Product Verification */}
      <Card className="card-3d hover-float">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="w-5 h-5 text-primary" />
            Product Verification
          </CardTitle>
          <CardDescription>Grant authenticity badges to trusted products</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Badge variant="outline" className="mt-1">Step 1</Badge>
              <div>
                <p className="font-semibold">Navigate to Product Verification Tab</p>
                <p className="text-sm text-muted-foreground">Click on "Product Verification" tab in the admin dashboard</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Badge variant="outline" className="mt-1">Step 2</Badge>
              <div>
                <p className="font-semibold">Review Product Details</p>
                <p className="text-sm text-muted-foreground">Check product image, name, description, and price</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Badge variant="outline" className="mt-1">Step 3</Badge>
              <div>
                <p className="font-semibold">Grant or Remove Verification</p>
                <p className="text-sm text-muted-foreground">Click "Grant Verification Badge" to add the authenticity badge, or "Remove Verification" to revoke it</p>
              </div>
            </div>
          </div>
          <div className="bg-green-50 dark:bg-green-950/30 p-3 rounded-lg border border-green-200 dark:border-green-900">
            <p className="text-sm font-semibold text-green-900 dark:text-green-300">Verification Badge Benefits:</p>
            <ul className="text-sm text-green-800 dark:text-green-400 list-disc list-inside mt-1 space-y-1">
              <li>Builds customer trust and confidence</li>
              <li>Displays a shield icon on product cards</li>
              <li>Highlights authentic, quality-tested products</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminGuide;
