import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Heart, Star, Truck, Shield, Package } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { Link } from "react-router-dom";

interface Product {
  id: string;
  name: string;
  price: number;
  image_url: string;
  description?: string;
  stock?: number;
  category?: string;
}

interface ProductQuickViewProps {
  product: Product | null;
  open: boolean;
  onClose: () => void;
}

const ProductQuickView = ({ product, open, onClose }: ProductQuickViewProps) => {
  const { addToCart } = useCart();
  const { addToWishlist, isInWishlist } = useWishlist();

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product.id);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Quick View</DialogTitle>
        </DialogHeader>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Product Image */}
          <div className="relative">
            <img
              src={product.image_url || "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600"}
              alt={product.name}
              className="w-full h-96 object-cover rounded-lg"
            />
            {product.stock && product.stock <= 5 && product.stock > 0 && (
              <Badge className="absolute top-3 left-3 bg-red-500 text-white">
                Only {product.stock} left!
              </Badge>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h2>
              {product.category && (
                <Badge variant="outline" className="mb-3">
                  {product.category}
                </Badge>
              )}
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex items-center bg-green-600 text-white text-sm px-2 py-1 rounded">
                <span className="font-semibold">4.{Math.floor(Math.random() * 5 + 3)}</span>
                <Star className="w-4 h-4 ml-1 fill-white" />
              </div>
              <span className="text-sm text-gray-500">({Math.floor(Math.random() * 1000 + 100)} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
              <span className="text-lg text-gray-400 line-through">₹{(product.price * 1.5).toLocaleString()}</span>
              <span className="text-lg font-semibold text-green-600">33% off</span>
            </div>

            {/* Description */}
            {product.description && (
              <div>
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-gray-600 text-sm">{product.description}</p>
              </div>
            )}

            {/* Features */}
            <div className="space-y-2 py-4 border-y">
              <div className="flex items-center gap-2 text-sm">
                <Truck className="w-5 h-5 text-green-600" />
                <span>Free Delivery on orders above ₹1000</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Package className="w-5 h-5 text-blue-600" />
                <span>7-day Easy Returns</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Shield className="w-5 h-5 text-purple-600" />
                <span>100% Authentic Products</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold text-lg py-6"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </Button>
              
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  onClick={() => {
                    addToWishlist(product.id);
                    onClose();
                  }}
                  className={isInWishlist(product.id) ? "border-red-500 text-red-500" : ""}
                >
                  <Heart className={`w-5 h-5 mr-2 ${isInWishlist(product.id) ? "fill-red-500" : ""}`} />
                  Wishlist
                </Button>
                
                <Link to={`/product/${product.id}`} onClick={onClose}>
                  <Button variant="outline" className="w-full">
                    View Details
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProductQuickView;
