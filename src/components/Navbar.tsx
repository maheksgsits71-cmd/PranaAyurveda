import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { User, Seller } from '@/types';
import { LogOut, Home, ShoppingBag, BookOpen, LayoutDashboard, MessageSquare, ShoppingCart, Heart, UserCircle } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import logo from '@/assets/logo.svg';

interface NavbarProps {
  currentUser: (User | Seller) | null;
  onLogout: () => void;
}

const Navbar = ({ currentUser, onLogout }: NavbarProps) => {
  const navigate = useNavigate();
  const { getCartCount, wishlistItems } = useCart();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <nav className="bg-[#F5F5DC]/95 backdrop-blur-md border-b border-[#3B7A57]/20 sticky top-0 z-50 shadow-medium">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 flex items-center justify-center shadow-soft group-hover:shadow-medium transition-all group-hover:scale-110">
              <img src={logo} alt="Prana Ayurveda" className="w-full h-full object-contain" />
            </div>
            <span className="text-xl font-bold text-[#3B7A57]">Prana Ayurveda</span>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            <Link to="/" className="flex items-center space-x-2 px-4 py-2 rounded-lg text-[#2C2C2C] hover:bg-[#3B7A57]/10 hover:text-[#3B7A57] transition-all nav-link">
              <Home className="w-4 h-4" />
              <span className="font-medium">Home</span>
            </Link>
            <Link to="/products" className="flex items-center space-x-2 px-4 py-2 rounded-lg text-[#2C2C2C] hover:bg-[#3B7A57]/10 hover:text-[#3B7A57] transition-all nav-link">
              <ShoppingBag className="w-4 h-4" />
              <span className="font-medium">Products</span>
            </Link>
            <Link to="/blog" className="flex items-center space-x-2 px-4 py-2 rounded-lg text-[#2C2C2C] hover:bg-[#3B7A57]/10 hover:text-[#3B7A57] transition-all nav-link">
              <BookOpen className="w-4 h-4" />
              <span className="font-medium">Blog</span>
            </Link>
            <a href="/#reviews" className="px-4 py-2 rounded-lg text-[#2C2C2C] hover:bg-[#3B7A57]/10 hover:text-[#3B7A57] transition-all font-medium nav-link">
              Reviews
            </a>
          </div>

          <div className="flex items-center space-x-2">
            <Link to="/cart" className="relative p-2 rounded-lg text-foreground hover:bg-primary/10 hover:text-primary transition-all">
              <ShoppingCart className="w-5 h-5" />
              {getCartCount() > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs animate-pulse">
                  {getCartCount()}
                </Badge>
              )}
            </Link>

            {currentUser && (
              <>
                <Link to="/wishlist" className="relative p-2 rounded-lg text-foreground hover:bg-primary/10 hover:text-primary transition-all">
                  <Heart className="w-5 h-5" />
                  {wishlistItems.length > 0 && (
                    <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs animate-pulse">
                      {wishlistItems.length}
                    </Badge>
                  )}
                </Link>
                {currentUser.role === 'buyer' && (
                  <Link to="/messages" className="relative p-2 rounded-lg text-foreground hover:bg-primary/10 hover:text-primary transition-all">
                    <MessageSquare className="w-5 h-5" />
                  </Link>
                )}
                <Link to="/profile" className="p-2 rounded-lg text-foreground hover:bg-primary/10 hover:text-primary transition-all">
                  <UserCircle className="w-5 h-5" />
                </Link>
              </>
            )}

            {currentUser ? (
              <div className="flex items-center space-x-2 ml-2">
                {currentUser.role === 'admin' && (
                  <Link to="/admin">
                    <Button variant="outline" size="sm" className="flex items-center space-x-2 shadow-soft hover:shadow-medium">
                      <LayoutDashboard className="w-4 h-4" />
                      <span>Admin</span>
                    </Button>
                  </Link>
                )}
                {currentUser.role === 'seller' && (
                  <Link to="/seller">
                    <Button variant="outline" size="sm" className="flex items-center space-x-2 shadow-soft hover:shadow-medium">
                      <LayoutDashboard className="w-4 h-4" />
                      <span>Dashboard</span>
                    </Button>
                  </Link>
                )}
                <div className="hidden lg:flex items-center space-x-3 pl-3 border-l border-border">
                  <span className="text-sm">
                    <span className="text-muted-foreground">Hi,</span>{' '}
                    <span className="font-semibold text-foreground">{currentUser.name}</span>
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleLogout}
                    className="flex items-center space-x-2 shadow-soft hover:shadow-medium hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </Button>
                </div>
              </div>
            ) : (
              <Link to="/auth" className="ml-2">
                <Button className="shadow-medium hover:shadow-elevated">Login / Register</Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
