import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Download, Print } from "lucide-react";

interface ReceiptProps {
  orderNumber: string;
  transactionId: string;
  orderDate: string;
  orderItems: any[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  shippingAddress: any;
  paymentMethod: string;
}

const Receipt = ({ 
  orderNumber, 
  transactionId, 
  orderDate, 
  orderItems, 
  subtotal, 
  tax, 
  shipping, 
  total, 
  shippingAddress, 
  paymentMethod 
}: ReceiptProps) => {

  const printReceipt = () => {
    window.print();
  };

  const downloadReceipt = () => {
    const receiptContent = document.getElementById('receipt-content');
    if (receiptContent) {
      const printWindow = window.open('', '_blank');
      printWindow?.document.write(`
        <html>
          <head>
            <title>Receipt - ${orderNumber}</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; }
              .header { text-align: center; margin-bottom: 30px; }
              .company-name { font-size: 24px; font-weight: bold; color: #333; }
              .receipt-title { font-size: 18px; margin: 10px 0; }
              .details { margin: 20px 0; }
              .row { display: flex; justify-content: space-between; margin: 5px 0; }
              .total-row { font-weight: bold; border-top: 1px solid #ccc; padding-top: 10px; }
              .items { margin: 20px 0; }
              .item { display: flex; justify-content: space-between; margin: 8px 0; }
              .footer { margin-top: 30px; text-align: center; font-size: 12px; color: #666; }
            </style>
          </head>
          <body>
            ${receiptContent.innerHTML}
            <div class="footer">
              <p>Thank you for shopping with Decokartz!</p>
              <p>For support, contact us at support@decokartz.com</p>
            </div>
          </body>
        </html>
      `);
      printWindow?.document.close();
      printWindow?.print();
    }
  };

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-between">
          <span>Receipt</span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={printReceipt}>
              <Print className="w-4 h-4 mr-1" />
              Print
            </Button>
            <Button variant="outline" size="sm" onClick={downloadReceipt}>
              <Download className="w-4 h-4 mr-1" />
              Download
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div id="receipt-content">
          <div className="header text-center mb-6">
            <div className="company-name text-2xl font-bold text-primary">DECOKARTZ</div>
            <div className="receipt-title text-lg">Payment Receipt</div>
            <div className="text-sm text-muted-foreground">
              {new Date(orderDate).toLocaleDateString()} {new Date(orderDate).toLocaleTimeString()}
            </div>
          </div>

          <div className="details space-y-2">
            <div className="row flex justify-between">
              <span>Order Number:</span>
              <span className="font-mono">{orderNumber}</span>
            </div>
            <div className="row flex justify-between">
              <span>Transaction ID:</span>
              <span className="font-mono text-xs">{transactionId}</span>
            </div>
            <div className="row flex justify-between">
              <span>Payment Method:</span>
              <span className="capitalize">{paymentMethod}</span>
            </div>
          </div>

          <Separator className="my-4" />

          <div className="items">
            <h4 className="font-semibold mb-3">Items Purchased:</h4>
            {orderItems?.map((item, index) => (
              <div key={index} className="item flex justify-between text-sm mb-2">
                <div className="flex-1">
                  <div className="font-medium">{item.products?.name}</div>
                  <div className="text-muted-foreground">Qty: {item.quantity}</div>
                </div>
                <div className="text-right">
                  <div>₹{(item.products?.price * item.quantity).toLocaleString()}</div>
                </div>
              </div>
            ))}
          </div>

          <Separator className="my-4" />

          <div className="billing space-y-2">
            <div className="row flex justify-between">
              <span>Subtotal:</span>
              <span>₹{subtotal?.toLocaleString()}</span>
            </div>
            <div className="row flex justify-between">
              <span>Shipping:</span>
              <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
            </div>
            <div className="row flex justify-between">
              <span>Tax (GST 18%):</span>
              <span>₹{tax?.toLocaleString()}</span>
            </div>
            <Separator />
            <div className="total-row flex justify-between font-bold text-lg">
              <span>Total Paid:</span>
              <span className="text-green-600">₹{total?.toLocaleString()}</span>
            </div>
          </div>

          <Separator className="my-4" />

          <div className="shipping-address">
            <h4 className="font-semibold mb-2">Shipping Address:</h4>
            <div className="text-sm text-muted-foreground">
              <div>{shippingAddress?.fullName}</div>
              <div>{shippingAddress?.address}</div>
              <div>{shippingAddress?.city}, {shippingAddress?.state} - {shippingAddress?.pincode}</div>
              <div>Phone: {shippingAddress?.phone}</div>
            </div>
          </div>

          <div className="status mt-6 p-3 bg-green-50 rounded-lg border border-green-200">
            <div className="flex items-center gap-2 text-green-700">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="font-medium">Payment Status: SUCCESSFUL</span>
            </div>
            <div className="text-xs text-green-600 mt-1">
              Your payment has been processed successfully
            </div>
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-muted-foreground">
          <p>This is a computer generated receipt</p>
          <p>For any queries, contact: support@decokartz.com</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default Receipt;