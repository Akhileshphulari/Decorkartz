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
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">{icon} {title}</h1>
          <p className="text-gray-600">{description}</p>
          <p className="text-sm text-gray-500 mt-2">{products.length} Products Available</p>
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
                className="group bg-white border-2 border-gray-100 rounded-2xl overflow-hidden hover:shadow-2xl hover:border-purple-200 transition-all duration-500 hover:-translate-y-3 animate-in fade-in slide-in-from-bottom-4" 
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 rounded-t-xl cursor-pointer">
                  <Link to={`/product/${product.id}`} className="block">
                    <img 
                      src={`${product.image_url || "https://images.unsplash.com/photo-1586023492125-27b2c045efd7"}?w=800&q=90&auto=format&fit=crop&sharp=10`}
                      alt={product.name} 
                      className="w-full h-64 object-cover transition-all duration-700 group-hover:scale-125 group-hover:brightness-110 group-hover:saturate-110" 
                      loading="lazy"
                    />
                  </Link>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                  
                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    <Badge className="bg-orange-500 text-white font-bold shadow-lg">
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
                    className={`absolute top-3 right-3 p-2 rounded-full bg-white shadow-lg hover:scale-110 transition-transform ${
                      isInWishlist(product.id) ? 'text-red-500' : 'text-gray-400'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-red-500' : ''}`} />
                  </button>
                </div>

                <div className="p-4">
                  <Link to={`/product/${product.id}`} className="block">
                    <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2 hover:text-purple-600 transition-colors cursor-pointer">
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
                    <span className="text-2xl font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
                    <span className="text-sm text-gray-400 line-through">₹{(product.price * 1.5).toLocaleString()}</span>
                    <span className="text-sm font-semibold text-green-600">33% off</span>
                  </div>

                  <div className="text-xs text-green-600 font-medium mb-3 flex items-center gap-1">
                    <Truck className="w-3 h-3" />
                    Free Delivery
                  </div>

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
          className="fixed bottom-8 right-8 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all hover:scale-125 z-50 animate-in fade-in hover:rotate-12"
        >
          <ArrowUp className="w-6 h-6" />
        </button>
      )}

      <Footer />
    </div>
  );
};

export default CategoryPage;
