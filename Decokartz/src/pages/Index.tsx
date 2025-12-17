import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductQuickView from "@/components/ProductQuickView";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/lib/supabase";
import { useWishlist } from "@/hooks/useWishlist";
import { useCart } from "@/hooks/useCart";
import { Heart, ShoppingCart, Star, TrendingUp, Zap, Package, Truck, Shield, ArrowUp } from "lucide-react";

interface Product {
  id: string;
  name: string;
  price: number;
  image_url: string;
  stock?: number;
}

const Index = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const { addToWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      console.log("Fetching products...");
      const { data, error } = await supabase
        .from('products')
        .select('id, name, price, image_url, stock')
        .limit(8);

      console.log("Products data:", data);
      console.log("Products error:", error);

      if (error) {
        setError(error.message);
        console.error("Error fetching products:", error);
      } else if (data) {
        setProducts(data);
      }
    } catch (err: any) {
      console.error('Error:', err);
      setError(err.message || "Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />
      
      {/* Hero Banner - Enhanced Aesthetic */}
      <div className="relative bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white py-16 mb-8 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-yellow-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0 animate-in fade-in slide-in-from-left-8 duration-700">
              <h1 className="text-5xl md:text-7xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-yellow-200 to-white animate-in slide-in-from-left-8 duration-1000">
                ✨ Decokartz
              </h1>
              <p className="text-xl md:text-3xl mb-6 font-light tracking-wide">Transform Your Space, Elevate Your Style</p>
              <div className="flex gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  <span>100% Authentic</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-5 h-5" />
                  <span>Free Delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <Package className="w-5 h-5" />
                  <span>Easy Returns</span>
                </div>
              </div>
            </div>
            <div className="animate-in fade-in slide-in-from-right-8 duration-700">
              <div className="bg-white/20 backdrop-blur-xl rounded-3xl p-8 border-2 border-white/30 shadow-2xl hover:scale-105 transition-transform duration-300">
                <div className="text-center">
                  <div className="text-6xl font-black text-yellow-300 mb-3 drop-shadow-lg animate-bounce">50% OFF</div>
                  <div className="text-xl font-semibold mb-2">On Premium Furniture</div>
                  <div className="text-sm opacity-90 mb-4">Limited Time Offer</div>
                  <Link to="/furniture">
                    <Button className="mt-2 bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 hover:from-yellow-300 hover:to-orange-300 font-bold px-8 py-6 text-lg rounded-full shadow-xl hover:shadow-2xl transform hover:scale-110 transition-all duration-300">
                      Shop Now →
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Cards - Enhanced Aesthetic */}
      <div className="container mx-auto px-4 mb-16">
        <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {[
            { name: 'Furniture', icon: '🛋️', link: '/furniture', color: 'from-orange-400 to-orange-600' },
            { name: 'Lighting', icon: '💡', link: '/lighting', color: 'from-yellow-400 to-yellow-600' },
            { name: 'Decor', icon: '🎨', link: '/decor', color: 'from-pink-400 to-pink-600' },
            { name: 'Kitchen', icon: '🍳', link: '/kitchen', color: 'from-green-400 to-green-600' },
            { name: 'Bath', icon: '🚿', link: '/bath', color: 'from-blue-400 to-blue-600' },
            { name: 'Wall Art', icon: '🖼️', link: '/wall-decor', color: 'from-purple-400 to-purple-600' },
          ].map((category, index) => (
            <Link
              key={category.name}
              to={category.link}
              className="group"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className={`bg-gradient-to-br ${category.color} rounded-2xl p-8 text-center text-white shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:rotate-2 animate-in fade-in zoom-in border-2 border-white/20`}>
                <div className="text-5xl mb-3 group-hover:scale-150 group-hover:rotate-12 transition-all duration-500">{category.icon}</div>
                <div className="font-bold text-lg">{category.name}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
      
      <main className="container mx-auto px-4 pb-8">
        {/* Trending Products Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-orange-400 to-pink-500 p-3 rounded-2xl shadow-lg">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl font-extrabold bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent">Trending Products</h2>
          </div>
          <Link to="/search">
            <Button variant="outline">View All</Button>
          </Link>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            <strong>Error:</strong> {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
            <div className="text-xl font-semibold">Loading amazing products...</div>
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <div 
                key={product.id} 
                className="group bg-white border-2 border-gray-100 rounded-2xl overflow-hidden hover:shadow-2xl hover:border-purple-200 transition-all duration-500 hover:-translate-y-3 animate-in fade-in slide-in-from-bottom-4 relative backdrop-blur-sm"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Product Image */}
                <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 rounded-t-xl cursor-pointer">
                  <Link to={`/product/${product.id}`} className="block">
                    <img
                      src={`${product.image_url || "https://images.unsplash.com/photo-1586023492125-27b2c045efd7"}?w=800&q=85&auto=format&fit=crop`}
                      alt={product.name}
                      className="w-full h-64 object-cover transition-all duration-700 group-hover:scale-125 group-hover:brightness-110"
                      loading="lazy"
                    />
                  </Link>
                  {/* Image Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                  
                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold shadow-xl animate-pulse">
                      <Zap className="w-3 h-3 mr-1" />
                      Hot Deal
                    </Badge>
                    {product.stock && product.stock <= 5 && product.stock > 0 && (
                      <Badge className="bg-red-500 text-white animate-pulse shadow-lg">
                        Only {product.stock} left!
                      </Badge>
                    )}
                  </div>

                  {/* Wishlist Button */}
                  <button
                    onClick={() => addToWishlist(product.id)}
                    className={`absolute top-3 right-3 p-2 rounded-full bg-white shadow-lg hover:scale-110 transition-transform ${
                      isInWishlist(product.id) ? 'text-red-500' : 'text-gray-400'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-red-500' : ''}`} />
                  </button>

                  {/* Quick View Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                    <Button 
                      className="bg-white text-gray-900 hover:bg-gray-100 font-bold shadow-2xl transform scale-90 group-hover:scale-100 transition-transform duration-300"
                      size="lg"
                      onClick={() => setQuickViewProduct(product)}
                    >
                      👁️ Quick View
                    </Button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <Link to={`/product/${product.id}`} className="block">
                    <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2 hover:text-purple-600 transition-colors cursor-pointer">
                      {product.name}
                    </h3>
                  </Link>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-2">
                    <div className="flex items-center bg-green-600 text-white text-xs px-2 py-1 rounded">
                      <span className="font-semibold">4.{Math.floor(Math.random() * 5 + 3)}</span>
                      <Star className="w-3 h-3 ml-1 fill-white" />
                    </div>
                    <span className="text-xs text-gray-500">({Math.floor(Math.random() * 1000 + 100)})</span>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-2xl font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
                    <span className="text-sm text-gray-400 line-through">₹{(product.price * 1.5).toLocaleString()}</span>
                    <span className="text-sm font-semibold text-green-600">33% off</span>
                  </div>

                  {/* Free Delivery Badge */}
                  <div className="text-xs text-green-600 font-medium mb-3 flex items-center gap-1">
                    <Truck className="w-3 h-3" />
                    Free Delivery
                  </div>

                  {/* Add to Cart Button */}
                  <Button 
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 rounded-xl py-6"
                    onClick={() => addToCart(product.id)}
                  >
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-xl mb-4">Welcome to Decokartz!</div>
            <p className="text-gray-600 mb-4">No products found. Add products via the Admin panel.</p>
            <Link to="/admin">
              <Button>Go to Admin Panel</Button>
            </Link>
          </div>
        )}

        {/* Features Section - Enhanced */}
        <div className="mt-20 mb-16">
          <h2 className="text-3xl font-bold text-center mb-10 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Why Choose Decokartz?</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="bg-gradient-to-br from-blue-100 via-blue-50 to-white p-8 rounded-2xl text-center hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-2 border-blue-200">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-xl mb-2 text-blue-900">100% Authentic</h3>
              <p className="text-sm text-gray-600">Genuine products guaranteed</p>
            </div>
            <div className="bg-gradient-to-br from-green-100 via-green-50 to-white p-8 rounded-2xl text-center hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-2 border-green-200">
              <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-xl mb-2 text-green-900">Free Delivery</h3>
              <p className="text-sm text-gray-600">On orders above ₹1000</p>
            </div>
            <div className="bg-gradient-to-br from-orange-100 via-orange-50 to-white p-8 rounded-2xl text-center hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-2 border-orange-200">
              <div className="bg-orange-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Package className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-xl mb-2 text-orange-900">Easy Returns</h3>
              <p className="text-sm text-gray-600">7-day return policy</p>
            </div>
            <div className="bg-gradient-to-br from-purple-100 via-purple-50 to-white p-8 rounded-2xl text-center hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-2 border-purple-200">
              <div className="bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-xl mb-2 text-purple-900">Best Quality</h3>
              <p className="text-sm text-gray-600">Premium home decor</p>
            </div>
          </div>
        </div>
      </main>

      {/* Quick View Modal */}
      <ProductQuickView
        product={quickViewProduct}
        open={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all hover:scale-125 z-50 animate-in fade-in slide-in-from-bottom-4 hover:rotate-12"
        >
          <ArrowUp className="w-6 h-6" />
        </button>
      )}

      <Footer />
    </div>
  );
};

export default Index;
