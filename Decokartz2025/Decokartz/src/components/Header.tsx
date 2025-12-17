import { Link, useNavigate } from "react-router-dom";
import { Eye, Search, User, ShoppingCart, LogOut, Settings, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

const Header = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  useEffect(() => {
    if (user) {
      fetchCartCount();
    }
  }, [user]);

  const fetchCartCount = async () => {
    if (!user) return;
    
    const { data, error } = await supabase
      .from('cart_items')
      .select('quantity')
      .eq('user_id', user.id);
    
    if (!error && data) {
      const total = data.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(total);
    }
  };
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="font-serif text-2xl tracking-wider text-foreground">
            THEDECORKART
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link to="/new-arrivals" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              New Arrivals
            </Link>
            <Link to="/decor" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Decor
            </Link>
            <Link to="/kitchen" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Kitchen & Dining
            </Link>
            <Link to="/lighting" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Lighting
            </Link>
            <Link to="/wall-decor" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Wall Decor
            </Link>
            <Link to="/bath" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Bath Decor
            </Link>
            <Link to="/furniture" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Furniture
            </Link>
            <Link to="/curations" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Curations
            </Link>
            {user && (
              <Link to="/admin" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                Admin
              </Link>
            )}
          </nav>

          <div className="flex items-center gap-4">
            <Link to="/wishlist">
              <Button variant="ghost" size="icon" className="text-foreground">
                <Heart className="h-5 w-5" />
                <span className="sr-only">Wishlist</span>
              </Button>
            </Link>
            <div className="relative">
              {showSearch ? (
                <div className="flex items-center gap-2">
                  <Input
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && searchQuery.trim()) {
                        navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
                        setShowSearch(false);
                        setSearchQuery('');
                      }
                    }}
                    className="w-64"
                    autoFocus
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowSearch(false)}
                  >
                    ×
                  </Button>
                </div>
              ) : (
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-foreground"
                  onClick={() => setShowSearch(true)}
                >
                  <Search className="h-5 w-5" />
                  <span className="sr-only">Search</span>
                </Button>
              )}
            </div>
            {user ? (
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-foreground hover:text-primary"
                onClick={() => signOut()}
                title="Sign out"
              >
                <LogOut className="h-5 w-5" />
                <span className="sr-only">Sign out</span>
              </Button>
            ) : (
              <Link to="/login">
                <Button variant="ghost" size="icon" className="text-foreground">
                  <User className="h-5 w-5" />
                  <span className="sr-only">Account</span>
                </Button>
              </Link>
            )}
            <Link to="/cart">
              <Button variant="ghost" size="icon" className="relative text-foreground">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-xs text-primary-foreground flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
                <span className="sr-only">Cart</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
