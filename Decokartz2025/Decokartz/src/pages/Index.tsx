import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/lib/supabase";
import { useCart } from "@/hooks/useCart";
import { Star, ShoppingCart, Heart, Eye } from "lucide-react";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image_url: string;
  stock: number;
  average_rating: number;
  review_count: number;
  brand: string;
  is_featured: boolean;
}

const Index = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (!error && data) {
      setProducts(data);
      setFeaturedProducts(data.filter(p => p.is_featured));
    }
    setLoading(false);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-3 w-3 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  const ProductCard = ({ product, index }: { product: Product; index: number }) => (
    <div 
      className="animate-fade-in-up opacity-0"
      style={{ 
        animationDelay: `${index * 100}ms`,
        animationFillMode: 'forwards'
      }}
    >
      <Card className="group hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 cursor-pointer border-0 shadow-lg overflow-hidden bg-gradient-to-br from-white to-gray-50">
        <CardContent className="p-0">
          <Link to={`/product/${product.id}`}>
            <div className="relative overflow-hidden">
              <img
                src={product.image_url || "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400"}
                alt={product.name}
                className="w-full h-48 object-cover group-hover:scale-125 transition-transform duration-700"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {product.is_featured && (
                <Badge className="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-pink-500 animate-pulse shadow-xl border-0">
                  ⭐ Featured
                </Badge>
              )}
              
              <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                <Button
                  variant="secondary"
                  size="sm"
                  className="backdrop-blur-md bg-white/90 hover:bg-white shadow-xl border-0 rounded-full w-10 h-10 p-0"
                  onClick={(e) => {
                    e.preventDefault();
                  }}
                >
                  <Heart className="h-4 w-4 text-red-500" />
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  className="backdrop-blur-md bg-white/90 hover:bg-white shadow-xl border-0 rounded-full w-10 h-10 p-0"
                >
                  <Eye className="h-4 w-4 text-blue-500" />
                </Button>
              </div>
              
              {product.stock < 5 && product.stock > 0 && (
                <Badge variant="destructive" className="absolute bottom-3 left-3 animate-bounce shadow-lg">
                  Only {product.stock} left!
                </Badge>
              )}
              
              <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <div className="bg-white/90 backdrop-blur-md rounded-full px-3 py-1 shadow-xl">
                  <span className="text-sm font-bold text-primary">₹{product.price.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </Link>
          
          <div className="p-4 space-y-3">
            <Link to={`/product/${product.id}`}>
              <h3 className="font-semibold text-sm line-clamp-2 hover:text-primary transition-colors duration-300 group-hover:text-primary">
                {product.name}
              </h3>
            </Link>
            
            {product.brand && (
              <div className="inline-block">
                <span className="text-xs text-muted-foreground font-medium bg-gradient-to-r from-gray-100 to-gray-200 px-3 py-1 rounded-full">
                  {product.brand}
                </span>
              </div>
            )}
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <div className="flex">
                  {renderStars(Math.round(product.average_rating || 0))}
                </div>
                <span className="text-xs text-muted-foreground ml-1 font-medium">
                  {product.average_rating?.toFixed(1) || '0.0'} ({product.review_count || 0})
                </span>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xl font-bold bg-gradient-to-r from-primary via-purple-600 to-blue-600 bg-clip-text text-transparent">
                    ₹{product.price.toLocaleString()}
                  </span>
                  <div className="text-xs text-green-600 font-medium">
                    {product.price > 1000 ? '🚚 Free delivery' : '🚚 ₹100 delivery'}
                  </div>
                  {product.price > 5000 && (
                    <div className="text-xs text-blue-600 font-medium">
                      💳 EMI from ₹{Math.round(product.price/12)}/month
                    </div>
                  )}
                </div>
                <div className="text-right">
                  <Badge 
                    variant={product.stock > 0 ? "default" : "destructive"} 
                    className={`text-xs ${product.stock > 0 ? 'bg-green-500' : ''}`}
                  >
                    {product.stock > 0 ? `✅ ${product.stock} in stock` : '❌ Out of Stock'}
                  </Badge>
                  {product.stock > 0 && product.stock < 5 && (
                    <div className="text-xs text-red-600 font-medium mt-1 animate-pulse">
                      ⚡ Only {product.stock} left!
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button
                  className="flex-1 bg-gradient-to-r from-primary via-purple-600 to-blue-600 hover:from-primary/90 hover:via-purple-600/90 hover:to-blue-600/90 transform hover:scale-105 transition-all duration-300 shadow-xl border-0"
                  size="sm"
                  onClick={() => addToCart(product.id)}
                  disabled={product.stock === 0}
                >
                  <ShoppingCart className="h-3 w-3 mr-1" />
                  {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </Button>
                <Link to={`/product/${product.id}`}>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="hover:scale-105 transition-all duration-300 border-2 hover:border-primary hover:bg-primary hover:text-white"
                  >
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-20">
            <div className="relative">
              <div className="animate-spin rounded-full h-20 w-20 border-4 border-primary/30 border-t-primary mx-auto mb-6"></div>
              <div className="absolute inset-0 rounded-full h-20 w-20 border-4 border-transparent border-r-purple-500 animate-spin mx-auto" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
            </div>
            <div className="text-2xl font-bold bg-gradient-to-r from-primary via-purple-600 to-blue-600 bg-clip-text text-transparent animate-pulse">
              Loading amazing products...
            </div>
            <div className="text-muted-foreground mt-2 animate-bounce">
              Please wait while we fetch the best deals for you! 🛍️
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-gray-50 to-background">
      <Header />
      
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-primary via-purple-600 to-blue-600 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full animate-bounce"></div>
          <div className="absolute top-32 right-20 w-24 h-24 bg-white/10 rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-white/10 rounded-full animate-ping"></div>
          <div className="absolute top-1/2 right-1/3 w-20 h-20 bg-white/5 rounded-full animate-spin"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-6xl font-bold mb-6 animate-fade-in-up">
            Welcome to <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent animate-pulse">Decokartz</span>
          </h1>
          <p className="text-2xl mb-8 animate-fade-in-up opacity-90" style={{ animationDelay: '200ms' }}>
            🏠 Discover Amazing Home Decor & Furniture with Best Prices 💰
          </p>
          <div className="flex gap-6 justify-center animate-fade-in-up" style={{ animationDelay: '400ms' }}>
            <Link to="/search">
              <Button 
                variant="secondary" 
                size="lg" 
                className="transform hover:scale-110 transition-all duration-300 shadow-2xl text-lg px-8 py-4 bg-white text-primary hover:bg-yellow-400 hover:text-white border-0"
              >
                🛍️ Shop Now ({products.length} Items)
              </Button>
            </Link>
            <Link to="/admin">
              <Button 
                variant="outline" 
                size="lg" 
                className="border-2 border-white text-white hover:bg-white hover:text-primary transform hover:scale-110 transition-all duration-300 text-lg px-8 py-4"
              >
                👨‍💼 Admin Panel
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Featured Products */}
        {featuredProducts.length > 0 && (
          <section className="mb-16">
            <div className="text-center mb-10">
              <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary via-purple-600 to-blue-600 bg-clip-text text-transparent">
                ⭐ Featured Products
              </h2>
              <p className="text-xl text-muted-foreground">Hand-picked premium items just for you</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
              {featuredProducts.slice(0, 10).map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </section>
        )}

        {/* All Products */}
        <section className="mb-16">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h2 className="text-4xl font-bold bg-gradient-to-r from-primary via-purple-600 to-blue-600 bg-clip-text text-transparent">
                🏠 All Products
              </h2>
              <p className="text-xl text-muted-foreground mt-2">{products.length} amazing items available with best prices</p>
            </div>
            <Link to="/search">
              <Button 
                variant="outline" 
                size="lg"
                className="hover:scale-105 transition-all duration-300 border-2 hover:border-primary hover:bg-primary hover:text-white text-lg px-6"
              >
                View All ({products.length}) →
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
            {products.slice(0, 25).map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </section>

        {/* Categories */}
        <section className="mb-16">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary via-purple-600 to-blue-600 bg-clip-text text-transparent">
              🛍️ Shop by Category
            </h2>
            <p className="text-xl text-muted-foreground">Explore our wide range of categories</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { name: 'Decor', path: '/decor', icon: '🏺', color: 'from-pink-500 via-rose-500 to-red-500' },
              { name: 'Furniture', path: '/furniture', icon: '🪑', color: 'from-blue-500 via-indigo-500 to-purple-500' },
              { name: 'Lighting', path: '/lighting', icon: '💡', color: 'from-yellow-500 via-orange-500 to-red-500' },
              { name: 'Kitchen', path: '/kitchen', icon: '🍽️', color: 'from-green-500 via-emerald-500 to-teal-500' },
              { name: 'Bath', path: '/bath', icon: '🛁', color: 'from-purple-500 via-violet-500 to-indigo-500' },
              { name: 'Wall Decor', path: '/wall-decor', icon: '🖼️', color: 'from-indigo-500 via-blue-500 to-cyan-500' }
            ].map((category, index) => (
              <Link key={category.name} to={category.path}>
                <Card 
                  className={`hover:shadow-2xl hover:-translate-y-4 transition-all duration-500 cursor-pointer border-0 shadow-xl animate-fade-in-up bg-gradient-to-br ${category.color} text-white group overflow-hidden`}
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <CardContent className="p-8 text-center relative">
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="text-5xl mb-4 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 relative z-10">
                      {category.icon}
                    </div>
                    <h3 className="font-bold text-lg text-white group-hover:text-yellow-200 transition-colors duration-300 relative z-10">
                      {category.name}
                    </h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-gradient-to-r from-primary/10 via-purple-600/10 to-blue-600/10 rounded-3xl p-10 shadow-xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="animate-fade-in-up">
              <div className="text-4xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent mb-3">
                {products.length}+
              </div>
              <div className="text-muted-foreground font-medium">🛍️ Products</div>
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <div className="text-4xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent mb-3">
                50K+
              </div>
              <div className="text-muted-foreground font-medium">😊 Happy Customers</div>
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: '400ms' }}>
              <div className="text-4xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent mb-3">
                4.8⭐
              </div>
              <div className="text-muted-foreground font-medium">📊 Average Rating</div>
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: '600ms' }}>
              <div className="text-4xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent mb-3">
                24/7
              </div>
              <div className="text-muted-foreground font-medium">🎧 Support</div>
            </div>
          </div>
        </section>
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Index;