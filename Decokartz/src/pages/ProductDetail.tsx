import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { toast } from "@/hooks/use-toast";
import { Star, Heart, ShoppingCart, ArrowLeft, Truck, Shield, RotateCcw } from "lucide-react";
import Header from "@/components/Header";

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
  brand?: string;
  sku?: string;
  weight?: number;
  dimensions?: any;
}

interface Review {
  id: string;
  rating: number;
  comment: string;
  created_at: string;
  profiles: {
    full_name: string;
  };
}

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [isInWishlist, setIsInWishlist] = useState(false);

  useEffect(() => {
    if (id) {
      fetchProduct();
      fetchReviews();
      checkWishlist();
    }
  }, [id, user]);

  const fetchProduct = async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      toast({ title: "Error", description: "Product not found", variant: "destructive" });
      navigate('/');
    } else {
      setProduct(data);
    }
    setLoading(false);
  };

  const fetchReviews = async () => {
    const { data, error } = await supabase
      .from('reviews')
      .select(`
        *,
        profiles(full_name)
      `)
      .eq('product_id', id)
      .order('created_at', { ascending: false });

    if (!error) {
      setReviews(data || []);
    }
  };

  const checkWishlist = async () => {
    if (!user) return;

    const { data } = await supabase
      .from('wishlist')
      .select('id')
      .eq('user_id', user.id)
      .eq('product_id', id)
      .single();

    setIsInWishlist(!!data);
  };

  const toggleWishlist = async () => {
    if (!user) {
      toast({ title: "Login required", description: "Please login to add to wishlist", variant: "destructive" });
      return;
    }

    if (isInWishlist) {
      const { error } = await supabase
        .from('wishlist')
        .delete()
        .eq('user_id', user.id)
        .eq('product_id', id);

      if (!error) {
        setIsInWishlist(false);
        toast({ title: "Removed", description: "Removed from wishlist" });
      }
    } else {
      const { error } = await supabase
        .from('wishlist')
        .insert([{ user_id: user.id, product_id: id }]);

      if (!error) {
        setIsInWishlist(true);
        toast({ title: "Added", description: "Added to wishlist" });
      }
    }
  };

  const submitReview = async () => {
    if (!user) {
      toast({ title: "Login required", description: "Please login to write a review", variant: "destructive" });
      return;
    }

    const { error } = await supabase
      .from('reviews')
      .insert([{
        user_id: user.id,
        product_id: id,
        rating: newReview.rating,
        comment: newReview.comment
      }]);

    if (error) {
      toast({ title: "Error", description: "Failed to submit review", variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Review submitted successfully" });
      setNewReview({ rating: 5, comment: '' });
      fetchReviews();
      fetchProduct(); // Refresh to get updated rating
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-8">Loading product...</div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-8">Product not found</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="container mx-auto px-4 py-12">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-8 hover:bg-neutral-100">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-neutral-100 rounded-sm overflow-hidden aspect-square">
            <img
              src={product.image_url || "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80"}
              alt={product.name}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80";
              }}
            />
          </div>

          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-light tracking-wide text-neutral-800 mb-2">{product.name}</h1>
              {product.brand && (
                <p className="text-neutral-500 font-light">by {product.brand}</p>
              )}
              <div className="w-16 h-0.5 bg-neutral-800 mt-4"></div>
              
              <div className="flex items-center gap-4 mt-4">
                <div className="flex items-center">
                  {renderStars(Math.round(product.average_rating || 0))}
                  <span className="ml-2 text-sm">
                    {product.average_rating?.toFixed(1) || '0.0'} ({product.review_count || 0} reviews)
                  </span>
                </div>
                <Badge 
                  variant={
                    product.stock === 0 ? "destructive" : 
                    product.stock <= 5 ? "default" : 
                    "secondary"
                  }
                  className={
                    product.stock <= 5 && product.stock > 0 ? "bg-orange-500 text-white animate-pulse" : ""
                  }
                >
                  {product.stock === 0 ? 'Out of stock' : 
                   product.stock <= 5 ? `Only ${product.stock} left!` : 
                   `${product.stock} in stock`}
                </Badge>
              </div>
            </div>

            <div>
              <span className="text-3xl font-light text-neutral-900">
                ₹{product.price.toLocaleString()}
              </span>
            </div>

            <p className="text-neutral-600 font-light leading-relaxed">{product.description}</p>

            <div className="flex items-center gap-4">
              <Select value={quantity.toString()} onValueChange={(value) => setQuantity(Number(value))}>
                <SelectTrigger className="w-20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: Math.min(product.stock, 10) }, (_, i) => (
                    <SelectItem key={i + 1} value={(i + 1).toString()}>
                      {i + 1}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button
                className="flex-1 bg-neutral-900 hover:bg-neutral-800 text-white font-light tracking-wide"
                onClick={() => addToCart(product.id, quantity)}
                disabled={product.stock === 0}
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Add to Cart
              </Button>

              <Button
                variant="outline"
                onClick={toggleWishlist}
              >
                <Heart className={`h-4 w-4 ${isInWishlist ? 'fill-red-500 text-red-500' : ''}`} />
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="flex flex-col items-center p-4 border border-neutral-200 rounded-sm bg-neutral-50">
                <Truck className="h-6 w-6 mb-2 text-neutral-700" />
                <span className="text-sm font-light">Free Delivery</span>
                <span className="text-xs text-neutral-500 font-light">On orders above ₹1000</span>
              </div>
              <div className="flex flex-col items-center p-4 border border-neutral-200 rounded-sm bg-neutral-50">
                <RotateCcw className="h-6 w-6 mb-2 text-neutral-700" />
                <span className="text-sm font-light">Easy Returns</span>
                <span className="text-xs text-neutral-500 font-light">30 day return policy</span>
              </div>
              <div className="flex flex-col items-center p-4 border border-neutral-200 rounded-sm bg-neutral-50">
                <Shield className="h-6 w-6 mb-2 text-neutral-700" />
                <span className="text-sm font-light">Secure Payment</span>
                <span className="text-xs text-neutral-500 font-light">100% secure checkout</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="border-neutral-200 shadow-sm">
            <CardContent className="p-6">
              <h3 className="text-xl font-light tracking-wide text-neutral-800 mb-4">Product Details</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Category:</span>
                  <span className="capitalize">{product.category}</span>
                </div>
                {product.sku && (
                  <div className="flex justify-between">
                    <span>SKU:</span>
                    <span>{product.sku}</span>
                  </div>
                )}
                {product.weight && (
                  <div className="flex justify-between">
                    <span>Weight:</span>
                    <span>{product.weight} kg</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="border-neutral-200 shadow-sm">
            <CardContent className="p-6">
              <h3 className="text-xl font-light tracking-wide text-neutral-800 mb-4">Write a Review</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Rating</label>
                  <Select value={newReview.rating.toString()} onValueChange={(value) => setNewReview({...newReview, rating: Number(value)})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[5, 4, 3, 2, 1].map(rating => (
                        <SelectItem key={rating} value={rating.toString()}>
                          <div className="flex items-center">
                            {renderStars(rating)}
                            <span className="ml-2">{rating} Star{rating !== 1 ? 's' : ''}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium">Comment</label>
                  <Textarea
                    placeholder="Share your experience with this product..."
                    value={newReview.comment}
                    onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                  />
                </div>
                <Button onClick={submitReview} disabled={!user} className="bg-neutral-900 hover:bg-neutral-800 font-light tracking-wide">
                  Submit Review
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-8 border-neutral-200 shadow-sm">
          <CardContent className="p-6">
            <h3 className="text-xl font-light tracking-wide text-neutral-800 mb-4">Customer Reviews</h3>
            {reviews.length === 0 ? (
              <p className="text-muted-foreground">No reviews yet. Be the first to review!</p>
            ) : (
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div key={review.id}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{review.profiles?.full_name || 'Anonymous'}</span>
                        <div className="flex">{renderStars(review.rating)}</div>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {new Date(review.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-muted-foreground">{review.comment}</p>
                    <Separator className="mt-4" />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ProductDetail;