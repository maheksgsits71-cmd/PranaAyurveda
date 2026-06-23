import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { User, Address } from '@/types';
import { User as UserIcon, ShoppingBag, Heart, MapPin, Star, Edit, Mail, Phone, Calendar, Package, CreditCard, Save, X, Plus, Trash2, MessageSquare } from 'lucide-react';
import wellnessBackground from '@/assets/wellness-background.jpg';
import { useToast } from '@/hooks/use-toast';
import { useCart } from '@/contexts/CartContext';
import { getProducts } from '@/lib/storage';
import ProductCard from '@/components/ProductCard';

interface ProfileProps {
  currentUser: User | null;
}

const Profile = ({ currentUser }: ProfileProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { wishlistItems } = useCart();
  const [isEditing, setIsEditing] = useState(false);
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: '',
    address: '',
  });
  const [newAddress, setNewAddress] = useState({
    fullName: '',
    phoneNumber: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'India',
    isDefault: false,
  });

  useEffect(() => {
    if (!currentUser) {
      navigate('/auth');
    } else {
      loadAddresses();
    }
  }, [currentUser, navigate]);

  const loadAddresses = () => {
    if (!currentUser) return;
    const savedAddresses = localStorage.getItem(`addresses_${currentUser.id}`);
    if (savedAddresses) {
      setAddresses(JSON.parse(savedAddresses));
    }
  };

  if (!currentUser) {
    return null;
  }

  const handleSave = () => {
    toast({
      title: "Profile Updated",
      description: "Your profile information has been saved successfully.",
    });
    setIsEditing(false);
  };

  const handleAddAddress = () => {
    if (!newAddress.fullName || !newAddress.phoneNumber || !newAddress.addressLine1 || !newAddress.city || !newAddress.state || !newAddress.postalCode) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    const address: Address = {
      id: `addr_${Date.now()}`,
      userId: currentUser.id,
      ...newAddress,
    };

    const newAddresses = [...addresses, address];
    setAddresses(newAddresses);
    localStorage.setItem(`addresses_${currentUser.id}`, JSON.stringify(newAddresses));
    
    setNewAddress({
      fullName: '',
      phoneNumber: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'India',
      isDefault: false,
    });
    setShowAddAddress(false);
    toast({
      title: "Success",
      description: "Address added successfully.",
    });
  };

  const handleDeleteAddress = (addressId: string) => {
    const updatedAddresses = addresses.filter(addr => addr.id !== addressId);
    setAddresses(updatedAddresses);
    localStorage.setItem(`addresses_${currentUser.id}`, JSON.stringify(updatedAddresses));
    toast({
      title: "Success",
      description: "Address deleted successfully.",
    });
  };

  const getUserReviews = () => {
    if (!currentUser) return [];
    const allProducts = getProducts();
    const userReviews = allProducts
      .flatMap(p => p.reviews.filter(r => r.userId === currentUser.id))
      .map(review => {
        const product = allProducts.find(p => p.id === review.productId);
        return { ...review, productName: product?.name || 'Unknown Product', productImage: product?.imageUrl || '' };
      });
    return userReviews;
  };

  const orderHistory = [
    {
      id: 'ORD-001',
      date: '2024-10-15',
      status: 'delivered',
      total: 1299,
      items: 2,
    },
    {
      id: 'ORD-002',
      date: '2024-10-20',
      status: 'processing',
      total: 849,
      items: 1,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Background */}
      <div 
        className="relative h-64 bg-cover bg-center"
        style={{ backgroundImage: `url(${wellnessBackground})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/70" />
        <div className="relative h-full flex items-center justify-center">
          <h1 className="text-5xl font-bold text-white">My Profile</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-20 pb-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Sidebar */}
          <div className="lg:col-span-1">
            <Card className="shadow-elevated border-2">
              <CardContent className="p-6">
                <div className="flex flex-col items-center text-center space-y-6">
                  <div className="relative">
                    <div className="w-32 h-32 bg-gradient-primary rounded-full flex items-center justify-center shadow-3d ring-4 ring-background">
                      <UserIcon className="w-16 h-16 text-primary-foreground" />
                    </div>
                    <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground rounded-full p-2 shadow-medium">
                      <Star className="w-5 h-5 fill-current" />
                    </div>
                  </div>
                  
                  <div className="w-full">
                    <h2 className="text-2xl font-bold mb-1">{currentUser.name}</h2>
                    <p className="text-sm text-muted-foreground mb-2">{currentUser.email}</p>
                    <Badge variant="secondary" className="mb-4 capitalize">
                      {currentUser.role}
                    </Badge>
                    
                    <div className="space-y-3 text-left mt-6 pt-6 border-t">
                      <div className="flex items-center text-sm">
                        <Mail className="w-4 h-4 mr-2 text-primary" />
                        <span className="text-muted-foreground">{currentUser.email}</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Calendar className="w-4 h-4 mr-2 text-primary" />
                        <span className="text-muted-foreground">Joined October 2024</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Package className="w-4 h-4 mr-2 text-primary" />
                        <span className="text-muted-foreground">2 Orders Completed</span>
                      </div>
                    </div>
                  </div>

                  <Button
                    className="w-full shadow-medium hover:shadow-elevated"
                    onClick={() => setIsEditing(!isEditing)}
                  >
                    {isEditing ? (
                      <>
                        <X className="w-4 h-4 mr-2" />
                        Cancel
                      </>
                    ) : (
                      <>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Profile
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="mt-6 shadow-medium">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Quick Stats</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Total Orders</span>
                    <Badge variant="outline">2</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Wishlist Items</span>
                    <Badge variant="outline">0</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Reviews Written</span>
                    <Badge variant="outline">0</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Profile Content */}
          <div className="lg:col-span-2">
            {isEditing ? (
              <Card className="shadow-elevated border-2">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Edit className="w-5 h-5" />
                    <span>Edit Profile Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="address">Address</Label>
                      <Input
                        id="address"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        placeholder="Street, City, State"
                      />
                    </div>
                  </div>
                  <Button onClick={handleSave} className="w-full md:w-auto shadow-medium">
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Tabs defaultValue="orders" className="w-full">
                <TabsList className={`grid w-full grid-cols-${currentUser.role === 'buyer' ? '5' : '4'} mb-6`}>
                  <TabsTrigger value="orders" className="gap-2">
                    <ShoppingBag className="w-4 h-4" />
                    <span className="hidden sm:inline">Orders</span>
                  </TabsTrigger>
                  <TabsTrigger value="wishlist" className="gap-2">
                    <Heart className="w-4 h-4" />
                    <span className="hidden sm:inline">Wishlist</span>
                  </TabsTrigger>
                  {currentUser.role === 'buyer' && (
                    <TabsTrigger value="messages" className="gap-2">
                      <MessageSquare className="w-4 h-4" />
                      <span className="hidden sm:inline">Messages</span>
                    </TabsTrigger>
                  )}
                  <TabsTrigger value="addresses" className="gap-2">
                    <MapPin className="w-4 h-4" />
                    <span className="hidden sm:inline">Addresses</span>
                  </TabsTrigger>
                  <TabsTrigger value="reviews" className="gap-2">
                    <Star className="w-4 h-4" />
                    <span className="hidden sm:inline">Reviews</span>
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="orders" className="space-y-4">
                  <Card className="shadow-medium">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <ShoppingBag className="w-5 h-5" />
                        <span>Order History</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {orderHistory.map((order) => (
                        <Card key={order.id} className="hover:shadow-medium transition-all">
                          <CardContent className="p-4">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                              <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                  <Package className="w-4 h-4 text-primary" />
                                  <span className="font-semibold">{order.id}</span>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                  <span>{new Date(order.date).toLocaleDateString()}</span>
                                  <span>•</span>
                                  <span>{order.items} items</span>
                                </div>
                              </div>
                              <div className="flex items-center gap-4">
                                <Badge 
                                  variant={order.status === 'delivered' ? 'default' : 'secondary'}
                                  className="capitalize"
                                >
                                  {order.status}
                                </Badge>
                                <div className="text-right">
                                  <div className="text-sm text-muted-foreground">Total</div>
                                  <div className="font-bold text-lg">₹{order.total}</div>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={() => navigate('/products')}
                      >
                        Continue Shopping
                      </Button>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="wishlist" className="space-y-4">
                  <Card className="shadow-medium">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Heart className="w-5 h-5" />
                        <span>My Wishlist ({wishlistItems.length})</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {wishlistItems.length === 0 ? (
                        <div className="text-center py-12">
                          <Heart className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                          <p className="text-muted-foreground mb-4">Your wishlist is empty</p>
                          <Button onClick={() => navigate('/products')}>
                            Browse Products
                          </Button>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {wishlistItems.map(product => (
                            <ProductCard key={product.id} product={product} />
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                {currentUser.role === 'buyer' && (
                  <TabsContent value="messages" className="space-y-4">
                    <Card className="shadow-medium">
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                          <MessageSquare className="w-5 h-5" />
                          <span>My Messages</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-center py-12">
                          <MessageSquare className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                          <p className="text-muted-foreground mb-4">View and manage your conversations</p>
                          <Button onClick={() => navigate('/messages')}>
                            Open Messages
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                )}

                <TabsContent value="addresses" className="space-y-4">
                  <Card className="shadow-medium">
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-5 h-5" />
                          <span>Saved Addresses</span>
                        </div>
                        <Dialog open={showAddAddress} onOpenChange={setShowAddAddress}>
                          <DialogTrigger asChild>
                            <Button size="sm" className="bg-[#3B7A57] hover:bg-[#2f6244]">
                              <Plus className="w-4 h-4 mr-2" />
                              Add New
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>Add New Address</DialogTitle>
                            </DialogHeader>
                            <div className="grid grid-cols-2 gap-4 mt-4">
                              <div className="space-y-2">
                                <Label>Full Name *</Label>
                                <Input value={newAddress.fullName} onChange={(e) => setNewAddress({...newAddress, fullName: e.target.value})} placeholder="John Doe" />
                              </div>
                              <div className="space-y-2">
                                <Label>Phone Number *</Label>
                                <Input value={newAddress.phoneNumber} onChange={(e) => setNewAddress({...newAddress, phoneNumber: e.target.value})} placeholder="+91 98765 43210" />
                              </div>
                              <div className="space-y-2 col-span-2">
                                <Label>Address Line 1 *</Label>
                                <Input value={newAddress.addressLine1} onChange={(e) => setNewAddress({...newAddress, addressLine1: e.target.value})} placeholder="Street, Building, Apartment" />
                              </div>
                              <div className="space-y-2 col-span-2">
                                <Label>Address Line 2 (Optional)</Label>
                                <Input value={newAddress.addressLine2} onChange={(e) => setNewAddress({...newAddress, addressLine2: e.target.value})} placeholder="Landmark, Area" />
                              </div>
                              <div className="space-y-2">
                                <Label>City *</Label>
                                <Input value={newAddress.city} onChange={(e) => setNewAddress({...newAddress, city: e.target.value})} placeholder="Mumbai" />
                              </div>
                              <div className="space-y-2">
                                <Label>State *</Label>
                                <Input value={newAddress.state} onChange={(e) => setNewAddress({...newAddress, state: e.target.value})} placeholder="Maharashtra" />
                              </div>
                              <div className="space-y-2">
                                <Label>Postal Code *</Label>
                                <Input value={newAddress.postalCode} onChange={(e) => setNewAddress({...newAddress, postalCode: e.target.value})} placeholder="400001" />
                              </div>
                              <div className="space-y-2">
                                <Label>Country</Label>
                                <Input value={newAddress.country} onChange={(e) => setNewAddress({...newAddress, country: e.target.value})} />
                              </div>
                            </div>
                            <div className="flex items-center space-x-2 mt-4">
                              <input type="checkbox" id="isDefault" checked={newAddress.isDefault} onChange={(e) => setNewAddress({...newAddress, isDefault: e.target.checked})} />
                              <Label htmlFor="isDefault">Set as default address</Label>
                            </div>
                            <div className="flex gap-2 mt-6">
                              <Button onClick={handleAddAddress} className="flex-1 bg-[#3B7A57] hover:bg-[#2f6244]">
                                Save Address
                              </Button>
                              <Button variant="outline" onClick={() => setShowAddAddress(false)}>
                                Cancel
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {addresses.length === 0 ? (
                        <div className="text-center py-12">
                          <MapPin className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                          <p className="text-muted-foreground mb-2">No saved addresses</p>
                          <p className="text-sm text-muted-foreground">Add an address for faster checkout</p>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {addresses.map(address => (
                            <Card key={address.id} className="border-2 hover:border-primary/30 transition-all">
                              <CardContent className="p-4">
                                <div className="flex items-start justify-between">
                                  <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                      <p className="font-semibold">{address.fullName}</p>
                                      {address.isDefault && (
                                        <Badge variant="default" className="text-xs">Default</Badge>
                                      )}
                                    </div>
                                    <p className="text-sm text-muted-foreground mb-1">{address.phoneNumber}</p>
                                    <p className="text-sm">{address.addressLine1}</p>
                                    {address.addressLine2 && (
                                      <p className="text-sm text-muted-foreground">{address.addressLine2}</p>
                                    )}
                                    <p className="text-sm">{address.city}, {address.state} {address.postalCode}</p>
                                    <p className="text-sm text-muted-foreground">{address.country}</p>
                                  </div>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => handleDeleteAddress(address.id)}
                                    className="text-destructive hover:text-destructive"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="reviews" className="space-y-4">
                  <Card className="shadow-medium">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Star className="w-5 h-5" />
                        <span>My Reviews ({getUserReviews().length})</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {getUserReviews().length === 0 ? (
                        <div className="text-center py-12">
                          <Star className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                          <p className="text-muted-foreground mb-2">You haven't reviewed any products yet</p>
                          <p className="text-sm text-muted-foreground mb-4">Share your experience with other customers</p>
                          <Button onClick={() => navigate('/products')}>
                            Shop & Review
                          </Button>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {getUserReviews().map(review => (
                            <Card key={review.id} className="hover:shadow-medium transition-all">
                              <CardContent className="p-4">
                                <div className="flex items-start gap-4">
                                  <img 
                                    src={review.productImage} 
                                    alt={review.productName}
                                    className="w-20 h-20 object-cover rounded-lg"
                                  />
                                  <div className="flex-1">
                                    <div className="flex items-start justify-between mb-2">
                                      <div>
                                        <p className="font-semibold text-lg">{review.productName}</p>
                                        <p className="text-sm text-muted-foreground">
                                          {new Date(review.createdAt).toLocaleDateString()}
                                        </p>
                                      </div>
                                      <div className="flex items-center space-x-1 bg-primary/10 px-3 py-1 rounded-full">
                                        {[1, 2, 3, 4, 5].map(star => (
                                          <Star
                                            key={star}
                                            className={`w-4 h-4 ${
                                              star <= review.rating ? 'fill-primary text-primary' : 'text-muted-foreground/30'
                                            }`}
                                          />
                                        ))}
                                      </div>
                                    </div>
                                    <p className="text-muted-foreground leading-relaxed">{review.comment}</p>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
