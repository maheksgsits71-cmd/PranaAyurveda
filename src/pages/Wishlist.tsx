import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useCart } from '@/contexts/CartContext';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist, addToCart } = useCart();

  const handleAddToCart = (product: any) => {
    addToCart(product);
    toast.success('Added to cart');
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen py-12 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <Card className="max-w-md mx-auto text-center py-12">
            <CardContent className="space-y-4">
              <Heart className="w-16 h-16 mx-auto text-muted-foreground" />
              <h2 className="text-2xl font-bold">Your wishlist is empty</h2>
              <p className="text-muted-foreground">Save your favorite products here!</p>
              <Link to="/products">
                <Button size="lg">Browse Products</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">My Wishlist</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlistItems.map(item => (
            <Card key={item.id} className="overflow-hidden group">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Button
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2"
                  onClick={() => {
                    removeFromWishlist(item.id);
                    toast.success('Removed from wishlist');
                  }}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              <CardContent className="p-4">
                <Link to={`/product/${item.id}`}>
                  <h3 className="font-semibold text-lg hover:text-primary transition-colors line-clamp-1">
                    {item.name}
                  </h3>
                </Link>
                <p className="text-muted-foreground text-sm line-clamp-2 mt-1">
                  {item.description}
                </p>
                <div className="flex items-center justify-between mt-4">
                  <p className="text-2xl font-bold text-primary">₹{item.price}</p>
                  <Button
                    size="sm"
                    onClick={() => handleAddToCart(item)}
                    className="flex items-center space-x-1"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
