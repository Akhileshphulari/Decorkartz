import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from './useAuth';
import { toast } from './use-toast';

export const useWishlist = () => {
  const { user } = useAuth();
  const [wishlistItems, setWishlistItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      fetchWishlist();
    }
  }, [user]);

  const fetchWishlist = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('wishlist')
        .select('*, products(*)')
        .eq('user_id', user.id);

      if (error) throw error;
      setWishlistItems(data || []);
    } catch (error: any) {
      console.error('Error fetching wishlist:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToWishlist = async (productId: string) => {
    if (!user) {
      // Allow adding to wishlist without login - store in localStorage
      const guestWishlist = JSON.parse(localStorage.getItem('guestWishlist') || '[]');
      
      if (guestWishlist.includes(productId)) {
        toast({ title: "Already in wishlist", description: "This item is already in your wishlist" });
        return;
      }
      
      guestWishlist.push(productId);
      localStorage.setItem('guestWishlist', JSON.stringify(guestWishlist));
      toast({ title: "Added to wishlist", description: "Product added to your wishlist" });
      return;
    }

    try {
      const { error } = await supabase
        .from('wishlist')
        .insert([{ user_id: user.id, product_id: productId }]);

      if (error) throw error;

      toast({ title: "Added to wishlist", description: "Product added to your wishlist" });
      fetchWishlist();
    } catch (error: any) {
      if (error.code === '23505') {
        toast({ title: "Already in wishlist", description: "This item is already in your wishlist" });
      } else {
        toast({ title: "Error", description: error.message, variant: "destructive" });
      }
    }
  };

  const removeFromWishlist = async (productId: string) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('wishlist')
        .delete()
        .eq('user_id', user.id)
        .eq('product_id', productId);

      if (error) throw error;

      toast({ title: "Removed", description: "Item removed from wishlist" });
      fetchWishlist();
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    }
  };

  const isInWishlist = (productId: string) => {
    return wishlistItems.some(item => item.product_id === productId);
  };

  return {
    wishlistItems,
    loading,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    fetchWishlist
  };
};
