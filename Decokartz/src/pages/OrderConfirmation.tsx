import { useLocation, Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, Package, Truck, Home } from "lucide-react";
import Header from "@/components/Header";
import Receipt from "@/components/Receipt";

const OrderConfirmation = () => {
  const location = useLocation();
  const { 
    orderId, 
    orderNumber, 
    transactionId, 
    orderItems, 
    total, 
    subtotal, 
    tax, 
    shipping, 
    shippingAddress, 
    paymentMethod 
  } = location.state || {};

  if (!orderId) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-16">
            <h2 className="text-2xl font-semibold mb-2">Order not found</h2>
            <Link to="/">
              <Button>Continue Shopping</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Success Header */}
          <div className="text-center mb-8">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-green-600 mb-2">Order Confirmed!</h1>
            <p className="text-muted-foreground">
              Thank you for your purchase. Your order has been successfully placed.
            </p>
          </div>

          {/* Order Details */}
          <Card className="mb-6 border-green-200 bg-green-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-700">
                <Package className="w-5 h-5" />
                Order & Payment Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="font-medium">Order Number:</span>
                    <span className="font-mono text-green-700 font-bold">{orderNumber || `#${orderId?.slice(0, 8).toUpperCase()}`}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Order Date:</span>
                    <span>{new Date().toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Payment Method:</span>
                    <span className="capitalize">{paymentMethod || 'Card'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Transaction ID:</span>
                    <span className="font-mono text-xs">{transactionId || 'TXN' + Date.now()}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="font-medium">Subtotal:</span>
                    <span>₹{subtotal?.toLocaleString() || ((total || 0) * 0.85).toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Tax (GST 18%):</span>
                    <span>₹{tax?.toLocaleString() || ((total || 0) * 0.15).toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Shipping:</span>
                    <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
                  </div>
                  <div className="flex justify-between border-t pt-2">
                    <span className="font-bold text-lg">Total Paid:</span>
                    <span className="font-bold text-lg text-green-600">₹{total?.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-green-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="font-medium text-green-700">Payment Status:</span>
                  </div>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    ✓ Payment Successful
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Items */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Order Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {orderItems?.map((item: any) => (
                  <div key={item.id} className="flex gap-4">
                    <img
                      src={item.products.image_url || "/placeholder.svg"}
                      alt={item.products.name}
                      className="w-16 h-16 object-cover rounded-md"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium">{item.products.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        Quantity: {item.quantity}
                      </p>
                      <p className="font-semibold">₹{item.products.price.toLocaleString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">
                        ₹{(item.products.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Shipping Address */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Truck className="w-5 h-5" />
                Shipping Address
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                <p className="font-medium">{shippingAddress?.fullName}</p>
                <p>{shippingAddress?.address}</p>
                <p>
                  {shippingAddress?.city}, {shippingAddress?.state} - {shippingAddress?.pincode}
                </p>
                <p>Phone: {shippingAddress?.phone}</p>
              </div>
            </CardContent>
          </Card>

          {/* Order Timeline */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Order Timeline & Tracking</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <p className="font-medium text-green-700">Payment Received ✓</p>
                      <span className="text-sm text-muted-foreground">{new Date().toLocaleString()}</span>
                    </div>
                    <p className="text-sm text-green-600">Payment of ₹{total?.toLocaleString()} confirmed</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <p className="font-medium text-green-700">Order Confirmed ✓</p>
                      <span className="text-sm text-muted-foreground">{new Date().toLocaleString()}</span>
                    </div>
                    <p className="text-sm text-green-600">Your order has been confirmed and is being processed</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-4 h-4 bg-orange-500 rounded-full animate-pulse"></div>
                  <div className="flex-1">
                    <p className="font-medium text-orange-600">Processing</p>
                    <p className="text-sm text-muted-foreground">Your order is being prepared for shipment</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-4 h-4 bg-gray-300 rounded-full"></div>
                  <div className="flex-1">
                    <p className="font-medium text-muted-foreground">Shipped</p>
                    <p className="text-sm text-muted-foreground">We'll notify you when your order ships</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-4 h-4 bg-gray-300 rounded-full"></div>
                  <div className="flex-1">
                    <p className="font-medium text-muted-foreground">Delivered</p>
                    <p className="text-sm text-muted-foreground">Expected delivery: 3-5 business days</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-700 font-medium mb-2">📧 Order Updates</p>
                <p className="text-xs text-blue-600">
                  You'll receive email and SMS updates at each step. Track your order anytime in your account.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Receipt */}
          <div className="mb-8">
            <Receipt 
              orderNumber={orderNumber || `DK${Date.now()}`}
              transactionId={transactionId || `TXN${Date.now()}`}
              orderDate={new Date().toISOString()}
              orderItems={orderItems || []}
              subtotal={subtotal || ((total || 0) * 0.85)}
              tax={tax || ((total || 0) * 0.15)}
              shipping={shipping || 0}
              total={total || 0}
              shippingAddress={shippingAddress || {}}
              paymentMethod={paymentMethod || 'Card'}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/" className="flex-1">
              <Button variant="outline" className="w-full">
                <Home className="w-4 h-4 mr-2" />
                Continue Shopping
              </Button>
            </Link>
            <Button className="flex-1">
              Track Order
            </Button>
          </div>

          {/* Additional Info */}
          <div className="mt-8 p-4 bg-muted rounded-lg">
            <h3 className="font-semibold mb-2">What's Next?</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• You'll receive an email confirmation shortly</li>
              <li>• We'll send you tracking information once your order ships</li>
              <li>• Expected delivery: 3-5 business days</li>
              <li>• Need help? Contact our support team</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;