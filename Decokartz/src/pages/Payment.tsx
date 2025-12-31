import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "@/hooks/use-toast";
import { CreditCard, Truck, Shield, ArrowLeft } from "lucide-react";
import Header from "@/components/Header";

interface CartItem {
  id: string;
  product_id: string;
  quantity: number;
  products: {
    id: string;
    name: string;
    price: number;
    image_url: string;
  };
}

const Payment = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { cartItems, total } = location.state || { cartItems: [], total: 0 };

  const [paymentMethod, setPaymentMethod] = useState("card");
  const [processing, setProcessing] = useState(false);
  const [shippingAddress, setShippingAddress] = useState({
    fullName: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    phone: ""
  });
  const [cardDetails, setCardDetails] = useState({
    number: "",
    expiry: "",
    cvv: "",
    name: ""
  });

  const handleAddressChange = (field: string, value: string) => {
    setShippingAddress(prev => ({ ...prev, [field]: value }));
  };

  const handleCardChange = (field: string, value: string) => {
    setCardDetails(prev => ({ ...prev, [field]: value }));
  };

  const validateForm = () => {
    if (!shippingAddress.fullName || !shippingAddress.address || !shippingAddress.city || 
        !shippingAddress.state || !shippingAddress.pincode || !shippingAddress.phone) {
      toast({ title: "Error", description: "Please fill all shipping address fields", variant: "destructive" });
      return false;
    }

    if (paymentMethod === "card") {
      if (!cardDetails.number || !cardDetails.expiry || !cardDetails.cvv || !cardDetails.name) {
        toast({ title: "Error", description: "Please fill all card details", variant: "destructive" });
        return false;
      }
    }

    return true;
  };

  const processPayment = async () => {
    if (!validateForm() || !user) return;

    setProcessing(true);

    try {
      // Simulate payment processing delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Generate transaction ID
      const transactionId = `TXN${Date.now()}${Math.random().toString(36).substr(2, 9)}`;
      
      // Calculate amounts
      const subtotal = cartItems.reduce((sum, item) => sum + (item.products.price * item.quantity), 0);
      const shipping = subtotal > 1000 ? 0 : 100;
      const tax = Math.round(subtotal * 0.18);
      const totalAmount = subtotal + shipping + tax;

      // Create order with complete details
      const orderData = {
        user_id: user.id,
        total_amount: totalAmount,
        subtotal: subtotal,
        tax_amount: tax,
        shipping_cost: shipping,
        status: 'confirmed',
        payment_status: 'paid',
        shipping_address: `${shippingAddress.fullName}, ${shippingAddress.address}, ${shippingAddress.city}, ${shippingAddress.state} - ${shippingAddress.pincode}`,
        billing_address: `${shippingAddress.fullName}, ${shippingAddress.address}, ${shippingAddress.city}, ${shippingAddress.state} - ${shippingAddress.pincode}`,
        payment_method: paymentMethod
      };

      console.log('Creating order with data:', orderData);

      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert([orderData])
        .select()
        .single();

      console.log('Order creation result:', { order, orderError });

      if (orderError) throw orderError;

      // Create payment transaction record (only if table exists)
      try {
        await supabase
          .from('payment_transactions')
          .insert([{
            order_id: order.id,
            transaction_id: transactionId,
            payment_method: paymentMethod,
            amount: totalAmount,
            status: 'success',
            gateway_response: JSON.stringify({
              transaction_id: transactionId,
              payment_method: paymentMethod,
              status: 'success',
              timestamp: new Date().toISOString()
            })
          }]);
      } catch (paymentTxnError) {
        console.log('Payment transaction table not found, skipping...');
      }

      // Create order items with complete details
      const orderItems = cartItems.map((item: CartItem) => ({
        order_id: order.id,
        product_id: item.product_id,
        quantity: item.quantity,
        unit_price: item.products.price,
        total_price: item.products.price * item.quantity,
        product_name: item.products.name,
        product_image: item.products.image_url
      }));

      console.log('Creating order items:', orderItems);

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);

      console.log('Order items creation result:', itemsError);

      if (itemsError) throw itemsError;

      // Update product stock
      for (const item of cartItems) {
        const { data: product } = await supabase
          .from('products')
          .select('stock')
          .eq('id', item.product_id)
          .single();

        if (product) {
          const newStock = Math.max(0, product.stock - item.quantity);
          
          // Update stock
          await supabase
            .from('products')
            .update({ stock: newStock })
            .eq('id', item.product_id);
        }
      }

      // Clear cart
      const { error: cartError } = await supabase
        .from('cart_items')
        .delete()
        .eq('user_id', user.id);

      if (cartError) throw cartError;

      // Send order confirmation notification (optional)
      try {
        await supabase
          .from('notifications')
          .insert([{
            user_id: user.id,
            title: 'Order Confirmed! 🎉',
            message: `Your order has been confirmed and payment of ₹${totalAmount.toLocaleString()} received successfully.`,
            type: 'order'
          }]);
      } catch (notifError) {
        console.log('Notifications table not found, skipping...');
      }

      toast({ 
        title: "Payment Successful! 🎉", 
        description: `Order ${order.order_number} confirmed. Transaction ID: ${transactionId}` 
      });

      // Navigate to confirmation with order data
      const confirmationData = {
        orderId: order.id,
        orderNumber: order.order_number || `DK${Date.now()}`,
        transactionId,
        orderItems: cartItems,
        total: totalAmount,
        subtotal,
        tax,
        shipping,
        shippingAddress,
        paymentMethod,
        orderDate: new Date().toISOString()
      };

      console.log('Navigating to confirmation with:', confirmationData);

      navigate('/order-confirmation', { state: confirmationData });

    } catch (error: any) {
      // Log failed payment
      if (user) {
        await supabase
          .from('notifications')
          .insert([{
            user_id: user.id,
            title: 'Payment Failed ❌',
            message: `Payment failed: ${error.message}. Please try again or contact support.`,
            type: 'error'
          }]);
      }

      toast({ 
        title: "Payment Failed ❌", 
        description: error.message || "Payment processing failed. Please try again.", 
        variant: "destructive" 
      });
    } finally {
      setProcessing(false);
    }
  };

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-16">
            <h2 className="text-2xl font-semibold mb-2">No items to checkout</h2>
            <p className="text-muted-foreground mb-6">Your cart is empty</p>
            <Button onClick={() => navigate('/')}>Continue Shopping</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <Header />
      <div className="container mx-auto px-4 py-12 animate-in fade-in duration-500">
        <div className="flex items-center gap-4 mb-10">
          <Button variant="ghost" onClick={() => navigate('/cart')} className="hover:bg-neutral-100 transition-all">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Cart
          </Button>
          <div>
            <h1 className="text-3xl font-light tracking-wide text-neutral-800">Checkout</h1>
            <div className="w-16 h-0.5 bg-neutral-800 mt-2"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping Address */}
            <Card className="border-neutral-200 shadow-sm bg-white">
              <CardHeader className="border-b border-neutral-200">
                <CardTitle className="flex items-center gap-2 text-neutral-800 font-light tracking-wide">
                  <Truck className="w-5 h-5" />
                  Shipping Address
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input
                      id="fullName"
                      value={shippingAddress.fullName}
                      onChange={(e) => handleAddressChange('fullName', e.target.value)}
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={shippingAddress.phone}
                      onChange={(e) => handleAddressChange('phone', e.target.value)}
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="address">Address</Label>
                  <Textarea
                    id="address"
                    value={shippingAddress.address}
                    onChange={(e) => handleAddressChange('address', e.target.value)}
                    placeholder="Enter your complete address"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={shippingAddress.city}
                      onChange={(e) => handleAddressChange('city', e.target.value)}
                      placeholder="City"
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">State</Label>
                    <Input
                      id="state"
                      value={shippingAddress.state}
                      onChange={(e) => handleAddressChange('state', e.target.value)}
                      placeholder="State"
                    />
                  </div>
                  <div>
                    <Label htmlFor="pincode">Pincode</Label>
                    <Input
                      id="pincode"
                      value={shippingAddress.pincode}
                      onChange={(e) => handleAddressChange('pincode', e.target.value)}
                      placeholder="Pincode"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card className="border-neutral-200 shadow-sm bg-white">
              <CardHeader className="border-b border-neutral-200">
                <CardTitle className="flex items-center gap-2 text-neutral-800 font-light tracking-wide">
                  <CreditCard className="w-5 h-5" />
                  Payment Method
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="card" id="card" />
                    <Label htmlFor="card">Credit/Debit Card</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="upi" id="upi" />
                    <Label htmlFor="upi">UPI</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="cod" id="cod" />
                    <Label htmlFor="cod">Cash on Delivery</Label>
                  </div>
                </RadioGroup>

                {paymentMethod === "card" && (
                  <div className="space-y-4 mt-4">
                    <div>
                      <Label htmlFor="cardName">Cardholder Name</Label>
                      <Input
                        id="cardName"
                        value={cardDetails.name}
                        onChange={(e) => handleCardChange('name', e.target.value)}
                        placeholder="Name on card"
                      />
                    </div>
                    <div>
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input
                        id="cardNumber"
                        value={cardDetails.number}
                        onChange={(e) => handleCardChange('number', e.target.value)}
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="expiry">Expiry Date</Label>
                        <Input
                          id="expiry"
                          value={cardDetails.expiry}
                          onChange={(e) => handleCardChange('expiry', e.target.value)}
                          placeholder="MM/YY"
                          maxLength={5}
                        />
                      </div>
                      <div>
                        <Label htmlFor="cvv">CVV</Label>
                        <Input
                          id="cvv"
                          value={cardDetails.cvv}
                          onChange={(e) => handleCardChange('cvv', e.target.value)}
                          placeholder="123"
                          maxLength={3}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === "upi" && (
                  <div className="mt-4">
                    <Label htmlFor="upiId">UPI ID</Label>
                    <Input
                      id="upiId"
                      placeholder="yourname@upi"
                    />
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4 border-neutral-200 shadow-sm bg-white">
              <CardHeader className="border-b border-neutral-200">
                <CardTitle className="text-xl font-light tracking-wide text-neutral-800">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {cartItems.map((item: CartItem) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span>{item.products.name} x {item.quantity}</span>
                      <span>₹{(item.products.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                
                <Separator />
                
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span>₹{total.toLocaleString()}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Shield className="w-4 h-4" />
                  <span>Secure payment with SSL encryption</span>
                </div>

                <div className="space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-green-700 text-sm font-medium">
                      <Shield className="w-4 h-4" />
                      <span>100% Secure Payment - SSL Encrypted</span>
                    </div>
                    <div className="text-xs text-green-600 mt-1">
                      Your payment information is protected with bank-level security
                    </div>
                  </div>

                  <Button 
                    className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold" 
                    size="lg"
                    onClick={processPayment}
                    disabled={processing}
                  >
                    {processing ? (
                      <div className="flex items-center gap-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                        Processing Payment...
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4" />
                        Pay ₹{total.toLocaleString()} Securely
                      </div>
                    )}
                  </Button>

                  <div className="text-center text-xs text-muted-foreground">
                    By placing this order, you agree to our Terms & Conditions
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;