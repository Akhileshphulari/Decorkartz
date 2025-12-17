import { Link, useNavigate } from "react-router-dom";
import { Search, User, ShoppingCart, Heart, Menu, X, Sparkles, Bell, UserCog } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";

const Header = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { getCartCount } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Safely get cart count
  const cartCount = getCartCount ? getCartCount() : 0;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white shadow-sm">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white text-center py-2 text-sm font-medium">
        <div className="flex items-center justify-center gap-2 animate-pulse">
          <Sparkles className="w-4 h-4" />
          <span>🎉 Grand Sale! Up to 70% OFF on All Products | Free Shipping Above ₹1000</span>
          <Sparkles className="w-4 h-4" />
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="font-bold text-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent group-hover:scale-105 transition-transform">
              Decokartz
            </div>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search for furniture, decor, lighting..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && searchQuery.trim()) {
                    navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
                    setSearchQuery('');
                  }
                }}
                className="pl-10 pr-4 py-2 w-full border-2 border-gray-300 focus:border-blue-500 rounded-lg"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            {/* Mobile Search */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setShowSearch(!showSearch)}
            >
              <Search className="h-5 w-5" />
            </Button>

            {/* Wishlist */}
            <Link to="/wishlist">
              <Button variant="ghost" size="icon" className="relative group">
                <Heart className="h-5 w-5 group-hover:fill-red-500 group-hover:text-red-500 transition-all" />
              </Button>
            </Link>

            {/* Admin Link - Only show if logged in */}
            {user && user.email === 'akhileshphulari2004@gmail.com' && (
              <Link to="/admin">
                <Button variant="ghost" className="hidden md:flex items-center gap-2 text-orange-600">
                  <UserCog className="h-5 w-5" />
                  <span className="text-sm font-medium">Admin</span>
                </Button>
              </Link>
            )}

            {/* Account */}
            <Link to={user ? "/account" : "/login"}>
              <Button variant="ghost" className="hidden md:flex items-center gap-2">
                <User className="h-5 w-5" />
                <span className="text-sm font-medium">{user ? 'Account' : 'Login'}</span>
              </Button>
            </Link>

            {/* Cart */}
            <Link to="/cart">
              <Button variant="ghost" className="relative group">
                <ShoppingCart className="h-5 w-5 group-hover:text-blue-600 transition-colors" />
                {cartCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-500 text-white text-xs font-bold animate-pulse">
                    {cartCount}
                  </Badge>
                )}
                <span className="hidden md:inline ml-2 text-sm font-medium">Cart</span>
              </Button>
            </Link>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {showSearch && (
          <div className="md:hidden mt-3 animate-in slide-in-from-top-2 duration-300">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && searchQuery.trim()) {
                    navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
                    setSearchQuery('');
                    setShowSearch(false);
                  }
                }}
                className="pl-10 pr-4 py-2 w-full"
                autoFocus
              />
            </div>
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t animate-in slide-in-from-top-4 duration-300">
          <nav className="flex flex-col gap-2 py-4">
            <Link to="/new-arrivals" className="px-4 py-2 hover:bg-gray-100 transition-colors" onClick={() => setMobileMenuOpen(false)}>
              New Arrivals
            </Link>
            <Link to="/furniture" className="px-4 py-2 hover:bg-gray-100 transition-colors" onClick={() => setMobileMenuOpen(false)}>
              Furniture
            </Link>
            <Link to="/lighting" className="px-4 py-2 hover:bg-gray-100 transition-colors" onClick={() => setMobileMenuOpen(false)}>
              Lighting
            </Link>
            <Link to="/decor" className="px-4 py-2 hover:bg-gray-100 transition-colors" onClick={() => setMobileMenuOpen(false)}>
              Decor
            </Link>
            <Link to="/kitchen" className="px-4 py-2 hover:bg-gray-100 transition-colors" onClick={() => setMobileMenuOpen(false)}>
              Kitchen
            </Link>
            <Link to="/bath" className="px-4 py-2 hover:bg-gray-100 transition-colors" onClick={() => setMobileMenuOpen(false)}>
              Bath
            </Link>
            <Link to="/wall-decor" className="px-4 py-2 hover:bg-gray-100 transition-colors" onClick={() => setMobileMenuOpen(false)}>
              Wall Art
            </Link>
          </nav>
        </div>
      )}

      {/* Category Navigation */}
      <div className="hidden md:block border-t border-gray-200 bg-gray-50">
        <div className="container mx-auto px-4">
          <nav className="flex items-center justify-center gap-8 py-3">
            <Link to="/furniture" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">
              Furniture
            </Link>
            <Link to="/lighting" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">
              Lighting
            </Link>
            <Link to="/decor" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">
              Decor
            </Link>
            <Link to="/kitchen" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">
              Kitchen
            </Link>
            <Link to="/bath" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">
              Bath
            </Link>
            <Link to="/wall-decor" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">
              Wall Art
            </Link>
            <Link to="/new-arrivals" className="text-sm font-medium text-orange-600 hover:text-orange-700 transition-colors flex items-center gap-1">
              <Sparkles className="w-4 h-4" />
              New Arrivals
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;