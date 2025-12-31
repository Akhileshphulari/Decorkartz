import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/lib/supabase";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { Heart, ShoppingCart, Star, Zap, ArrowUp, Truck } from "lucide-react";

interface Product {
  id: string;
  name: string;
  price: number;
  image_url: string;
  stock?: number;
}

interface CategoryPageProps {
  category: string;
  title: string;
  icon: string;
  description: string;
}

const CategoryPage = ({ category, title, icon, description }: CategoryPageProps) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { addToCart } = useCart();
  const { addToWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    fetchProducts();
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [category]);

  const fetchProducts = async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('category', category)
      .order('created_at', { ascending: false });
    
    if (!error && data) setProducts(data);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-16">
          <div className="text-5xl mb-4">{icon}</div>
          <h1 className="text-4xl font-light tracking-wide text-neutral-800 mb-4">{title}</h1>
          <div className="w-16 h-0.5 bg-neutral-800 mx-auto mb-4"></div>
          <p className="text-neutral-600 font-light mb-2">{description}</p>
          <p className="text-sm text-neutral-500 font-light">{products.length} Products Available</p>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
            <p className="text-gray-600">Loading products...</p>
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <div 
                key={product.id} 
                className="group bg-white border border-neutral-200 rounded-sm overflow-hidden hover:shadow-lg transition-all duration-300" 
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="relative overflow-hidden bg-neutral-100 cursor-pointer aspect-square">
                  <Link to={`/product/${product.id}`} className="block h-full">
                    <img 
                      src={product.image_url || "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80"}
                      alt={product.name} 
                      className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105" 
                      loading="lazy"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80";
                      }}
                    />
                  </Link>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  
                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    <Badge className="bg-neutral-900 text-white font-light text-xs">
                      <Zap className="w-3 h-3 mr-1" />Deal
                    </Badge>
                    {product.stock && product.stock <= 5 && product.stock > 0 && (
                      <Badge className="bg-red-500 text-white animate-pulse shadow-lg">
                        Only {product.stock} left!
                      </Badge>
                    )}
                  </div>

                  <button
                    onClick={() => addToWishlist(product.id)}
                    className={`absolute top-4 right-4 p-2.5 rounded-full bg-white/90 backdrop-blur-sm shadow-md hover:bg-white hover:scale-110 transition-all ${
                      isInWishlist(product.id) ? 'text-red-500' : 'text-neutral-400'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-red-500' : ''}`} />
                  </button>
                </div>

                <div className="p-4">
                  <Link to={`/product/${product.id}`} className="block">
                    <h3 className="font-light text-neutral-800 mb-2 line-clamp-2 hover:text-neutral-600 transition-colors cursor-pointer">
                      {product.name}
                    </h3>
                  </Link>
                  
                  <div className="flex items-center gap-1 mb-2">
                    <div className="flex items-center bg-green-600 text-white text-xs px-2 py-1 rounded">
                      <span className="font-semibold">4.{Math.floor(Math.random() * 5 + 3)}</span>
                      <Star className="w-3 h-3 ml-1 fill-white" />
                    </div>
                    <span className="text-xs text-gray-500">({Math.floor(Math.random() * 1000 + 100)})</span>
                  </div>

                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-xl font-light text-neutral-900">₹{product.price.toLocaleString()}</span>
                    <span className="text-sm text-neutral-400 line-through font-light">₹{(product.price * 1.5).toLocaleString()}</span>
                    <span className="text-xs font-light text-green-600">33% off</span>
                  </div>

                  <div className="text-xs text-green-600 font-light mb-3 flex items-center gap-1">
                    <Truck className="w-3 h-3" />
                    Free Delivery
                  </div>

                  <Button 
                    className="w-full bg-neutral-900 hover:bg-neutral-800 text-white font-light tracking-wide transition-all" 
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
            <p className="text-xl text-gray-600 mb-4">No products found in this category</p>
            <Link to="/admin">
              <Button>Add Products</Button>
            </Link>
          </div>
        )}
      </main>

      {showScrollTop && (
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
          className="fixed bottom-8 right-8 bg-neutral-900 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110 z-50"
        >
          <ArrowUp className="w-6 h-6" />
        </button>
      )}

      <Footer />
    </div>
  );
};

export default CategoryPage;
