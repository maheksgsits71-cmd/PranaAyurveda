import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Star, Shield, ShoppingCart, Heart, ImageOff } from 'lucide-react';
import { Product } from '@/types';
import { Link } from 'react-router-dom';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart, addToWishlist, removeFromWishlist, wishlistItems } = useCart();
  const [isLiked, setIsLiked] = useState(() => 
    wishlistItems.some(item => item.id === product.id)
  );
  const [imageError, setImageError] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast.success('Added to cart');
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isLiked) {
      removeFromWishlist(product.id);
      toast.success('Removed from favorites');
    } else {
      addToWishlist(product);
      toast.success('Added to favorites');
    }
    setIsLiked(!isLiked);
  };

  return (
    <Card className="overflow-hidden card-3d transition-all duration-300 animate-fade-in group border-2 hover:border-primary/30 bg-gradient-card flex flex-col h-full">
      <Link to={`/product/${product.id}`}>
        <div className="relative w-full h-56 overflow-hidden bg-muted">
          {!imageError ? (
            <img
              src={product.imageUrl || '/placeholder.svg'}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
              <ImageOff className="w-12 h-12 text-muted-foreground/30" />
            </div>
          )}
          {product.verified && (
            <div className="absolute top-3 left-3 bg-accent text-accent-foreground px-3 py-1.5 rounded-full flex items-center space-x-1.5 text-xs font-semibold shadow-medium">
              <Shield className="w-3.5 h-3.5" />
              <span>Verified</span>
            </div>
          )}
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={handleToggleWishlist}
                  className={`absolute top-3 right-3 p-2 rounded-full bg-white/95 backdrop-blur-sm shadow-medium hover:shadow-elevated transition-all heart-icon ${isLiked ? 'liked' : ''}`}
                  aria-label={isLiked ? 'Remove from favorites' : 'Add to favorites'}
                  style={{
                    color: isLiked ? '#3B7A57' : '#A8C686'
                  }}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <p>{isLiked ? 'Remove from Favorites' : 'Add to Favorites'}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </Link>
      
      <CardHeader className="pb-3">
        <CardTitle className="line-clamp-2 text-lg group-hover:text-primary transition-colors">{product.name}</CardTitle>
        <CardDescription className="line-clamp-2 text-sm">{product.description}</CardDescription>
      </CardHeader>
      
      <CardContent className="pb-3">
        <div className="flex items-center space-x-3 mb-3">
          <div className="flex items-center space-x-1 bg-secondary/20 px-2 py-1 rounded-md">
            <Star className="w-4 h-4 fill-secondary text-secondary" />
            <span className="text-sm font-semibold">{product.rating.toFixed(1)}</span>
          </div>
          <span className="text-xs text-muted-foreground">({product.reviews.length} reviews)</span>
        </div>
        <div className="flex flex-wrap gap-2 mb-4">
          {product.condition.slice(0, 3).map((cond, idx) => (
            <Badge key={idx} variant="secondary" className="text-xs font-medium">
              {cond}
            </Badge>
          ))}
        </div>
        <div className="flex items-baseline space-x-2">
          <p className="text-2xl font-bold text-[#3B7A57]">₹{product.price}</p>
          <span className="text-xs text-muted-foreground">/ unit</span>
        </div>
      </CardContent>
      
      <CardFooter className="flex gap-2 pt-0 mt-auto">
        <Link to={`/product/${product.id}`} className="flex-1">
          <Button variant="outline" className="w-full font-semibold border-[#3B7A57] text-[#3B7A57] hover:bg-[#3B7A57] hover:text-white transition-all">
            View Details
          </Button>
        </Link>
        <Button size="icon" onClick={handleAddToCart} className="shadow-medium hover:shadow-elevated bg-[#3B7A57] text-white hover:bg-[#2f6244] transition-all">
          <ShoppingCart className="w-4 h-4" />
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
