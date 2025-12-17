import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { toast } from "@/hooks/use-toast";
import { Heart, ShoppingCart, Trash2, Star } from "lucide-react";
import Header from "@/components/Header";

interface WishlistItem {
  id: string;
  products: {
    id: string;
    name: string;
    description: string;
    price: number;
    image_url: string;
    stock: number;
    average_rating: number;
    review_count: number;
  };
}

const Wishlist = () => {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchWishlist();
    }
  }, [user]);

  const fetchWishlist = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from('wishlist')
      .select(`
        id,
        products (
          id,
          name,
          description,
          price,
          image_url,
          stock,
          average_rating,
          review_count
        )
      `)
      .eq('user_id', user.id);

    if (error) {
      toast({ title: "Error", description: "Failed to fetch wishlist", variant: "destructive" });
    } else {
      setWishlistItems(data || []);
    }
    setLoading(false);
  };

  const removeFromWishlist = async (itemId: string) => {
    const { error } = await supabase
      .from('wishlist')
      .delete()
      .eq('id', itemId);

    if (error) {
      toast({ title: "Error", description: "Failed to remove from wishlist", variant: "destructive" });
    } else {
      setWishlistItems(items => items.filter(item => item.id !== itemId));
      toast({ title: "Removed", description: "Item removed from wishlist" });
    }
  };

  const moveToCart = async (productId: string, itemId: string) => {
    const success = await addToCart(productId);
    if (success) {
      removeFromWishlist(itemId);
      toast({ title: "Moved to cart", description: "Item moved from wishlist to cart" });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-8">Loading wishlist...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Heart className="h-8 w-8 text-red-500" />
          <h1 className="text-3xl font-bold">My Wishlist</h1>
          <Badge variant="secondary">{wishlistItems.length} items</Badge>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="text-center py-16">
            <Heart className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-2xl font-semibold mb-2">Your wishlist is empty</h2>
            <p className="text-muted-foreground mb-6">
              Save items you love to your wishlist
            </p>
            <Link to="/">
              <Button>Continue Shopping</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlistItems.map((item) => (
              <Card key={item.id} className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="relative mb-4">
                    <img
                      src={item.products.image_url || "/placeholder.svg"}
                      alt={item.products.name}
                      className="w-full h-48 object-cover rounded-md"
                    />
                    <Button
                      variant="destructive"
                      size="sm"
                      className="absolute top-2 right-2"
                      onClick={() => removeFromWishlist(item.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <h3 className="font-semibold mb-2 line-clamp-2">
                    {item.products.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                    {item.products.description}
                  </p>
                  
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm ml-1">
                        {item.products.average_rating?.toFixed(1) || '0.0'}
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      ({item.products.review_count || 0} reviews)
                    </span>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <span className="text-lg font-bold text-primary">
                      ₹{item.products.price.toLocaleString()}
                    </span>
                    <Badge variant={item.products.stock > 0 ? "default" : "destructive"}>
                      {item.products.stock > 0 ? 'In Stock' : 'Out of Stock'}
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    <Button
                      className="w-full"
                      onClick={() => moveToCart(item.products.id, item.id)}
                      disabled={item.products.stock === 0}
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Move to Cart
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => removeFromWishlist(item.id)}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Remove
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;