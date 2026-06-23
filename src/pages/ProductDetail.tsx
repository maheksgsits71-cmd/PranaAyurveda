import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Star, Shield, MessageSquare, ShoppingCart, Heart, Zap, Leaf, Award, Truck, RefreshCw, CheckCircle2, Sparkles } from 'lucide-react';
import { getProducts, addProductReview, getUsers } from '@/lib/storage';
import { Product, Review, User, Seller } from '@/types';
import { toast } from 'sonner';
import { useCart } from '@/contexts/CartContext';
import ChatBox from '@/components/ChatBox';
import wellnessImage from '@/assets/wellness-background.jpg';

interface ProductDetailProps {
  currentUser: (User | Seller) | null;
}

const ProductDetail = ({ currentUser }: ProductDetailProps) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [selectedTab, setSelectedTab] = useState<'description' | 'ingredients' | 'usage' | 'tradition'>('description');
  const [showChatBox, setShowChatBox] = useState(false);

  useEffect(() => {
    const products = getProducts();
    const found = products.find(p => p.id === id);
    setProduct(found || null);
  }, [id]);

  const handleAddReview = () => {
    // Role-based guard: Only buyers can review
    if (!currentUser) {
      toast.error('Please login to leave reviews');
      navigate('/auth');
      return;
    }

    if (currentUser.role === 'admin') {
      toast.error('Admins cannot write reviews');
      return;
    }

    if (currentUser.role === 'seller') {
      toast.error('Sellers cannot write reviews');
      return;
    }

    if (!reviewText.trim()) {
      toast.error('Please write a review');
      return;
    }

    const review: Review = {
      id: `review-${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      productId: id!,
      rating,
      comment: reviewText,
      createdAt: new Date().toISOString(),
    };

    addProductReview(id!, review);
    toast.success('Review added successfully!');
    setReviewText('');
    
    // Refresh product data
    const products = getProducts();
    const updated = products.find(p => p.id === id);
    setProduct(updated || null);
  };

  const handleContactSeller = () => {
    if (!currentUser) {
      toast.error('Please login to contact seller');
      navigate('/auth');
      return;
    }

    // Role-based guard: Only buyers can contact sellers
    if (currentUser.role === 'admin') {
      toast.error('Admins cannot message sellers');
      return;
    }

    if (currentUser.role === 'seller') {
      toast.error('Sellers cannot message other sellers');
      return;
    }

    setShowChatBox(true);
  };

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, quantity);
    toast.success('Added to cart');
  };

  const handleBuyNow = () => {
    // Role-based guard: Only buyers can purchase
    if (!currentUser) {
      toast.error('Please login to continue');
      navigate('/auth');
      return;
    }

    if (currentUser.role === 'admin' || currentUser.role === 'seller') {
      toast.error('Only buyers can purchase products');
      return;
    }

    if (!product) return;
    addToCart(product, quantity);
    navigate('/checkout');
  };

  const handleToggleWishlist = () => {
    if (!currentUser) {
      toast.error('Please login to add to wishlist');
      navigate('/auth');
      return;
    }
    if (!product) return;
    
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
      toast.success('Removed from wishlist');
    } else {
      addToWishlist(product);
      toast.success('Added to wishlist');
    }
  };

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-muted-foreground">Product not found</p>
      </div>
    );
  }

  const seller = getUsers().find(u => u.id === product.sellerId) as Seller;

  return (
    <div className="min-h-screen">
      {/* Discover Hero Section */}
      <section className="relative h-[400px] overflow-hidden mb-12">
        <img 
          src={wellnessImage} 
          alt="Discover Ayurvedic Wellness" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent">
          <div className="container mx-auto px-4 h-full flex items-center">
            <div className="max-w-2xl animate-fade-in">
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="w-8 h-8 text-white animate-pulse" />
                <span className="text-white/90 text-lg font-semibold tracking-wide">DISCOVER WELLNESS</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
                Authentic Ayurvedic Excellence
              </h1>
              <p className="text-xl text-white/90 leading-relaxed">
                Experience the transformative power of traditional healing with our verified products
              </p>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      <div className="container mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Product Image - Large Interactive Section */}
          <div className="lg:col-span-7">
            <div className="sticky top-24">
              <div className="relative group">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-[600px] object-cover rounded-3xl shadow-elevated card-3d"
                />
                {product.verified && (
                  <div className="absolute top-6 right-6 bg-accent text-accent-foreground px-6 py-3 rounded-2xl flex items-center space-x-3 shadow-elevated animate-pulse">
                    <Shield className="w-6 h-6" />
                    <span className="font-bold text-lg">Verified Authentic</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-4 gap-4 mt-6">
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="bg-gradient-primary text-primary-foreground p-4 rounded-xl text-center card-3d cursor-pointer">
                        <Leaf className="w-6 h-6 mx-auto mb-2" />
                        <p className="text-xs font-semibold">100% Natural</p>
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Made with pure natural ingredients</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>

                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="bg-gradient-primary text-primary-foreground p-4 rounded-xl text-center card-3d cursor-pointer">
                        <Award className="w-6 h-6 mx-auto mb-2" />
                        <p className="text-xs font-semibold">Certified</p>
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Certified by Ayurvedic experts</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>

                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="bg-gradient-primary text-primary-foreground p-4 rounded-xl text-center card-3d cursor-pointer">
                        <Truck className="w-6 h-6 mx-auto mb-2" />
                        <p className="text-xs font-semibold">Fast Ship</p>
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Quick delivery across India</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>

                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="bg-gradient-primary text-primary-foreground p-4 rounded-xl text-center card-3d cursor-pointer">
                        <RefreshCw className="w-6 h-6 mx-auto mb-2" />
                        <p className="text-xs font-semibold">Easy Return</p>
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>30-day return policy</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            </div>
          </div>

          {/* Product Info - Premium Card */}
          <div className="lg:col-span-5">
            <Card className="shadow-elevated border-2 border-primary/10 overflow-hidden">
              <div className="bg-gradient-subtle p-8">
                <h1 className="text-4xl font-bold mb-4 leading-tight">{product.name}</h1>
                
                {/* Rating */}
                <div className="flex items-center space-x-4 mb-6">
                  <div className="flex items-center space-x-1 bg-primary/10 px-4 py-2 rounded-full">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star
                        key={star}
                        className={`w-5 h-5 ${
                          star <= product.rating ? 'fill-primary text-primary' : 'text-muted-foreground/30'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-semibold text-lg">{product.rating.toFixed(1)}</span>
                  <span className="text-muted-foreground">({product.reviews.length})</span>
                </div>

                {/* Price Card */}
                <div className="bg-card p-6 rounded-2xl shadow-medium mb-6">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Price</p>
                      <p className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                        ₹{product.price}
                      </p>
                    </div>
                    <Badge variant="secondary" className="text-base px-4 py-2">
                      In Stock
                    </Badge>
                  </div>
                </div>

                {/* Quantity & Actions */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-center space-x-4">
                    <Label className="font-semibold">Quantity:</Label>
                    <div className="flex items-center bg-card rounded-xl shadow-soft overflow-hidden">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="rounded-none h-12 w-12"
                      >
                        -
                      </Button>
                      <span className="px-6 font-bold text-lg">{quantity}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setQuantity(quantity + 1)}
                        className="rounded-none h-12 w-12"
                      >
                        +
                      </Button>
                    </div>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={handleToggleWishlist}
                      className={`h-12 w-12 rounded-xl shadow-soft hover:shadow-medium transition-all heart-icon ${isInWishlist(product.id) ? 'liked' : ''}`}
                    >
                      <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <Button onClick={handleAddToCart} size="lg" variant="outline" className="h-14 text-base font-semibold shadow-medium hover:shadow-elevated">
                      <ShoppingCart className="w-5 h-5 mr-2" />
                      Add to Cart
                    </Button>
                    <Button onClick={handleBuyNow} size="lg" className="h-14 text-base font-semibold btn-gradient-hover shadow-elevated">
                      <Zap className="w-5 h-5 mr-2" />
                      Buy Now
                    </Button>
                  </div>
                </div>

                {/* Tabs Section */}
                <div className="mb-6">
                  <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                    {(['description', 'ingredients', 'usage', 'tradition'] as const).map((tab) => (
                      <Button
                        key={tab}
                        variant={selectedTab === tab ? 'default' : 'outline'}
                        onClick={() => setSelectedTab(tab)}
                        className="capitalize whitespace-nowrap"
                      >
                        {tab}
                      </Button>
                    ))}
                  </div>

                  <Card className="bg-card/50 backdrop-blur-sm border-primary/10">
                    <CardContent className="pt-6">
                      {selectedTab === 'description' && (
                        <div className="animate-fade-in">
                          <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                          <div className="mt-4">
                            <h4 className="font-semibold mb-3">Helps with:</h4>
                            <div className="flex flex-wrap gap-2">
                              {product.condition.map((cond, idx) => (
                                <Badge key={idx} variant="secondary" className="px-3 py-1">
                                  <CheckCircle2 className="w-3 h-3 mr-1" />
                                  {cond}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {selectedTab === 'ingredients' && (
                        <div className="animate-fade-in">
                          <h4 className="font-semibold mb-3">Natural Ingredients:</h4>
                          <div className="grid grid-cols-2 gap-2">
                            {product.ingredients.map((ing, idx) => (
                              <div key={idx} className="flex items-center gap-2 bg-primary/5 p-3 rounded-lg">
                                <Leaf className="w-4 h-4 text-primary flex-shrink-0" />
                                <span className="text-sm font-medium">{ing}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {selectedTab === 'usage' && (
                        <div className="animate-fade-in">
                          <h4 className="font-semibold mb-3">How to Use:</h4>
                          <p className="text-muted-foreground leading-relaxed">{product.usage}</p>
                        </div>
                      )}

                      {selectedTab === 'tradition' && (
                        <div className="animate-fade-in space-y-4">
                          <div>
                            <h4 className="font-semibold mb-2 flex items-center gap-2">
                              <Award className="w-4 h-4 text-primary" />
                              Source:
                            </h4>
                            <p className="text-muted-foreground pl-6">{product.source}</p>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-2 flex items-center gap-2">
                              <Sparkles className="w-4 h-4 text-primary" />
                              Tradition:
                            </h4>
                            <p className="text-muted-foreground pl-6">{product.traditions}</p>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>

                {/* Seller Card */}
                {seller && (
                  <Card className="shadow-medium border-primary/10">
                    <CardHeader className="pb-3">
                      <CardTitle className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                          <span className="text-primary-foreground font-bold">
                            {seller.businessName.charAt(0)}
                          </span>
                        </div>
                        {seller.businessName}
                      </CardTitle>
                      <CardDescription className="line-clamp-2">{seller.businessDetails}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button onClick={handleContactSeller} className="w-full shadow-medium hover:shadow-elevated">
                        <MessageSquare className="w-4 h-4 mr-2" />
                        Contact Seller
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </div>
            </Card>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center">Customer Reviews</h2>

          {/* Add Review Form */}
          {currentUser?.role === 'buyer' && (
            <Card className="mb-8 shadow-elevated border-2 border-primary/10">
              <CardHeader>
                <CardTitle className="text-2xl">Share Your Experience</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label className="text-base font-semibold mb-3 block">Your Rating</Label>
                  <div className="flex space-x-2">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        key={star}
                        onClick={() => setRating(star)}
                        className="focus:outline-none transition-transform hover:scale-110"
                      >
                        <Star
                          className={`w-10 h-10 ${
                            star <= rating ? 'fill-primary text-primary' : 'text-muted-foreground/30'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <Label className="text-base font-semibold mb-3 block">Your Review</Label>
                  <Textarea
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="Share your experience with this product..."
                    rows={4}
                    className="input-glow resize-none"
                  />
                </div>
                <Button onClick={handleAddReview} size="lg" className="w-full btn-gradient-hover">
                  Submit Review
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Reviews List */}
          <div className="space-y-6">
            {product.reviews.length > 0 ? (
              product.reviews.map(review => (
                <Card key={review.id} className="card-3d shadow-medium border-primary/5 hover:border-primary/20 transition-all">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                          <span className="text-primary-foreground font-bold text-lg">
                            {review.userName.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <CardTitle className="text-lg">{review.userName}</CardTitle>
                          <CardDescription>
                            {new Date(review.createdAt).toLocaleDateString('en-US', { 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}
                          </CardDescription>
                        </div>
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
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{review.comment}</p>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card className="text-center py-12 shadow-soft">
                <CardContent>
                  <Sparkles className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                  <p className="text-muted-foreground text-lg">No reviews yet. Be the first to review!</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* Chat Box Modal */}
      {product && seller && showChatBox && currentUser && currentUser.role === 'buyer' && (
        <ChatBox
          currentUser={currentUser as User}
          recipient={seller as User}
          productId={product.id}
          isOpen={showChatBox}
          onClose={() => setShowChatBox(false)}
        />
      )}
    </div>
  );
};

export default ProductDetail;
