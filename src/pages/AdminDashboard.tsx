import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Check, X, Shield } from 'lucide-react';
import { getUsers, updateUser, getProducts, updateProduct } from '@/lib/storage';
import { Seller, Product, User } from '@/types';
import { toast } from 'sonner';

interface AdminDashboardProps {
  currentUser: User;
}

const AdminDashboard = ({ currentUser }: AdminDashboardProps) => {
  const navigate = useNavigate();
  const [pendingSellers, setPendingSellers] = useState<Seller[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (currentUser.role !== 'admin') {
      navigate('/');
      return;
    }
    loadData();
  }, [currentUser, navigate]);

  const loadData = () => {
    const users = getUsers();
    const sellers = users.filter(u => u.role === 'seller') as Seller[];
    setPendingSellers(sellers.filter(s => s.status === 'pending'));
    setProducts(getProducts());
  };

  const handleSellerApproval = (sellerId: string, approved: boolean) => {
    updateUser(sellerId, { status: approved ? 'approved' : 'rejected' } as any);
    toast.success(approved ? 'Seller approved!' : 'Seller rejected');
    loadData();
  };

  const handleProductVerification = (productId: string, verified: boolean) => {
    updateProduct(productId, { verified });
    toast.success(verified ? 'Product verified!' : 'Verification removed');
    loadData();
  };

  return (
    <div className="min-h-screen py-12 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold gradient-text">Admin Dashboard</h1>
          <Button
            variant="outline"
            onClick={() => navigate('/admin/guide')}
            className="hover-scale"
          >
            <Shield className="w-4 h-4 mr-2" />
            View Admin Guide
          </Button>
        </div>

        <Tabs defaultValue="sellers" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="sellers">Pending Sellers</TabsTrigger>
            <TabsTrigger value="products">Product Verification</TabsTrigger>
          </TabsList>

          {/* Pending Sellers Tab */}
          <TabsContent value="sellers" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Seller Approval Queue</CardTitle>
                <CardDescription>Review and approve seller applications</CardDescription>
              </CardHeader>
              <CardContent>
                {pendingSellers.length > 0 ? (
                  <div className="space-y-4">
                    {pendingSellers.map(seller => (
                      <Card key={seller.id} className="border-2">
                        <CardHeader>
                          <div className="flex justify-between items-start">
                            <div>
                              <CardTitle>{seller.name}</CardTitle>
                              <CardDescription>{seller.email}</CardDescription>
                            </div>
                            <Badge>Pending</Badge>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div>
                            <p className="font-semibold">Business Name:</p>
                            <p className="text-muted-foreground">{seller.businessName}</p>
                          </div>
                          <div>
                            <p className="font-semibold">Business Details:</p>
                            <p className="text-muted-foreground">{seller.businessDetails}</p>
                          </div>
                          <div>
                            <p className="font-semibold">Contact Information:</p>
                            <p className="text-muted-foreground">{seller.contactInfo}</p>
                          </div>
                          <div>
                            <p className="font-semibold">Certification Documents:</p>
                            <p className="text-muted-foreground">{seller.certificationDocs}</p>
                          </div>
                          <div className="flex space-x-2">
                            <Button
                              onClick={() => handleSellerApproval(seller.id, true)}
                              className="flex-1"
                            >
                              <Check className="w-4 h-4 mr-2" />
                              Approve
                            </Button>
                            <Button
                              variant="destructive"
                              onClick={() => handleSellerApproval(seller.id, false)}
                              className="flex-1"
                            >
                              <X className="w-4 h-4 mr-2" />
                              Reject
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-8">
                    No pending seller applications
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Product Verification Tab */}
          <TabsContent value="products" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Product Verification</CardTitle>
                <CardDescription>Grant authenticity badges to products</CardDescription>
              </CardHeader>
              <CardContent>
                {products.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {products.map(product => (
                      <Card key={product.id} className="border-2">
                        <CardHeader>
                          <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden bg-muted">
                            <img
                              src={product.imageUrl}
                              alt={product.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex justify-between items-start">
                            <CardTitle className="line-clamp-1">{product.name}</CardTitle>
                            {product.verified && (
                              <Badge variant="default">
                                <Shield className="w-3 h-3 mr-1" />
                                Verified
                              </Badge>
                            )}
                          </div>
                          <CardDescription className="line-clamp-2">
                            {product.description}
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <p className="text-lg font-bold text-primary mb-4">₹{product.price}</p>
                          {product.verified ? (
                            <Button
                              variant="outline"
                              onClick={() => handleProductVerification(product.id, false)}
                              className="w-full"
                            >
                              <X className="w-4 h-4 mr-2" />
                              Remove Verification
                            </Button>
                          ) : (
                            <Button
                              onClick={() => handleProductVerification(product.id, true)}
                              className="w-full"
                            >
                              <Shield className="w-4 h-4 mr-2" />
                              Grant Verification Badge
                            </Button>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-8">
                    No products available for verification
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
