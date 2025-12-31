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
      const { data, error } = await supabase
        .from('products')
        .select('id, name, price, image_url, stock')
        .limit(8);

      if (!error && data) {
        setProducts(data);
      }
    } catch (err: any) {
      // Silently handle error
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Banner */}
      <div className="relative bg-neutral-900 text-white py-24 mb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-neutral-900/50"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3s' }}></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-8 md:mb-0 max-w-xl animate-in fade-in slide-in-from-left-8 duration-700">
              <div className="inline-block px-6 py-2 border border-white/30 rounded-sm text-xs font-light tracking-widest mb-6 animate-in fade-in slide-in-from-top-4 duration-500">
                NEW COLLECTION 2025
              </div>
              <h1 className="text-5xl md:text-6xl font-light tracking-wide mb-6 leading-tight animate-in fade-in slide-in-from-left-8 duration-700 delay-150">
                Transform Your Space
              </h1>
              <div className="w-24 h-0.5 bg-white mb-6 animate-in fade-in slide-in-from-left-4 duration-500 delay-300"></div>
              <p className="text-lg mb-8 font-light text-white/80 leading-relaxed">Discover premium home decor that brings elegance and style to every corner</p>
              <div className="flex gap-6 text-sm font-light text-white/70">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  <span>Authentic</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4" />
                  <span>Free Delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4" />
                  <span>Easy Returns</span>
                </div>
              </div>
            </div>
            <div className="animate-in fade-in slide-in-from-right-8 duration-700">
              <div className="bg-white/5 backdrop-blur-sm rounded-sm p-10 border border-white/20 hover:scale-105 hover:border-white/40 transition-all duration-500 hover:shadow-2xl hover:shadow-white/20">
                <div className="text-center">
                  <div className="text-5xl font-light text-white mb-4 animate-pulse">50% OFF</div>
                  <div className="text-sm font-light mb-2 tracking-wide">Premium Furniture</div>
                  <div className="text-xs text-white/60 mb-6 font-light">Limited Time Offer</div>
                  <Link to="/furniture">
                    <Button className="bg-white text-neutral-900 hover:bg-neutral-100 font-light tracking-wide px-8 transition-all">
                      Shop Now
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Cards */}
      <div className="container mx-auto px-4 mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-light tracking-wide text-neutral-800 mb-3">Shop by Category</h2>
          <div className="w-16 h-0.5 bg-neutral-800 mx-auto"></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { name: 'Furniture', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80', link: '/furniture' },
            { name: 'Lighting', image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=400&q=80', link: '/lighting' },
            { name: 'Decor', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80', link: '/decor' },
            { name: 'Kitchen', image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400&q=80', link: '/kitchen' },
            { name: 'Bath', image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=400&q=80', link: '/bath' },
            { name: 'Wall Art', image: 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=400&q=80', link: '/wall-decor' },
          ].map((category) => (
            <Link
              key={category.name}
              to={category.link}
              className="group relative overflow-hidden rounded-sm aspect-square"
            >
              <img 
                src={category.image} 
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-all duration-300"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="font-light text-lg tracking-wide">{category.name}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
      
      <main className="container mx-auto px-4 pb-8">
        {/* Trending Products Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-light tracking-wide text-neutral-800 mb-3">Trending Products</h2>
            <div className="w-16 h-0.5 bg-neutral-800"></div>
          </div>
          <Link to="/search">
            <Button variant="outline">View All</Button>
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-2 border-neutral-300 border-t-neutral-900 mx-auto mb-4"></div>
            <div className="text-sm font-light text-neutral-600">Loading products...</div>
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <div 
                key={product.id} 
                className="group bg-white border border-neutral-200 rounded-sm overflow-hidden hover:shadow-2xl hover:-translate-y-3 hover:border-neutral-400 transition-all duration-500 relative animate-in fade-in slide-in-from-bottom-8"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Product Image */}
                <div className="relative overflow-hidden bg-neutral-100 cursor-pointer aspect-square">
                  <Link to={`/product/${product.id}`} className="block h-full">
                    <img
                      src={product.image_url || "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80"}
                      alt={product.name}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-115 group-hover:brightness-105"
                      loading="lazy"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80";
                      }}
                    />
                  </Link>
                  {/* Image Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  
                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    <Badge className="bg-neutral-900 text-white font-light text-xs">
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
                    className={`absolute top-4 right-4 p-2.5 rounded-full bg-white/90 backdrop-blur-sm shadow-md hover:bg-white hover:scale-125 hover:rotate-12 transition-all duration-300 ${
                      isInWishlist(product.id) ? 'text-red-500' : 'text-neutral-400'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-red-500 animate-pulse' : ''}`} />
                  </button>

                  {/* Quick View Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                    <Button 
                      className="bg-white text-neutral-900 hover:bg-neutral-100 font-light tracking-wide shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300"
                      size="sm"
                      onClick={() => setQuickViewProduct(product)}
                    >
                      Quick View
                    </Button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <Link to={`/product/${product.id}`} className="block">
                    <h3 className="font-light text-neutral-800 mb-2 line-clamp-2 hover:text-neutral-600 transition-colors cursor-pointer">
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
                    <span className="text-xl font-light text-neutral-900">₹{product.price.toLocaleString()}</span>
                    <span className="text-sm text-neutral-400 line-through font-light">₹{(product.price * 1.5).toLocaleString()}</span>
                    <span className="text-xs font-light text-green-600">33% off</span>
                  </div>

                  {/* Free Delivery Badge */}
                  <div className="text-xs text-green-600 font-light mb-3 flex items-center gap-1">
                    <Truck className="w-3 h-3" />
                    Free Delivery
                  </div>

                  {/* Add to Cart Button */}
                  <Button 
                    className="w-full bg-neutral-900 hover:bg-neutral-800 text-white font-light tracking-wide transition-all hover:scale-105 hover:shadow-lg"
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

        {/* Features Section */}
        <div className="mt-24 mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-light tracking-wide text-neutral-800 mb-3">Why Choose Decokartz?</h2>
            <div className="w-16 h-0.5 bg-neutral-800 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-neutral-50 border border-neutral-200 p-8 rounded-sm text-center hover:shadow-md transition-all duration-300">
              <div className="bg-neutral-900 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-light text-lg mb-2 text-neutral-800 tracking-wide">100% Authentic</h3>
              <p className="text-sm text-neutral-600 font-light">Genuine products guaranteed</p>
            </div>
            <div className="bg-neutral-50 border border-neutral-200 p-8 rounded-sm text-center hover:shadow-md transition-all duration-300">
              <div className="bg-neutral-900 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-light text-lg mb-2 text-neutral-800 tracking-wide">Free Delivery</h3>
              <p className="text-sm text-neutral-600 font-light">On orders above ₹1000</p>
            </div>
            <div className="bg-neutral-50 border border-neutral-200 p-8 rounded-sm text-center hover:shadow-md transition-all duration-300">
              <div className="bg-neutral-900 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-light text-lg mb-2 text-neutral-800 tracking-wide">Easy Returns</h3>
              <p className="text-sm text-neutral-600 font-light">7-day return policy</p>
            </div>
            <div className="bg-neutral-50 border border-neutral-200 p-8 rounded-sm text-center hover:shadow-md transition-all duration-300">
              <div className="bg-neutral-900 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-light text-lg mb-2 text-neutral-800 tracking-wide">Best Quality</h3>
              <p className="text-sm text-neutral-600 font-light">Premium home decor</p>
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
          className="fixed bottom-8 right-8 bg-neutral-900 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110 z-50"
        >
          <ArrowUp className="w-6 h-6" />
        </button>
      )}

      <Footer />
    </div>
  );
};

export default Index;
