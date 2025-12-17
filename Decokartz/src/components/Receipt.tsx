import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Printer } from "lucide-react";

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
  paymentMethod,
}: ReceiptProps) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold">Receipt</h3>
          <Button onClick={handlePrint} variant="outline" size="sm">
            <Printer className="w-4 h-4 mr-2" />
            Print
          </Button>
        </div>
        
        <div className="space-y-4 text-sm">
          <div className="grid grid-cols-2 gap-2">
            <div>Order: {orderNumber}</div>
            <div>Date: {new Date(orderDate).toLocaleDateString()}</div>
            <div className="col-span-2">Transaction: {transactionId}</div>
          </div>

          <div className="border-t pt-4">
            <div className="font-semibold mb-2">Items:</div>
            {orderItems?.map((item: any, i: number) => (
              <div key={i} className="flex justify-between">
                <span>{item.products?.name || item.name} x{item.quantity}</span>
                <span>₹{((item.products?.price || item.price) * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>

          <div className="border-t pt-4 space-y-1">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>₹{subtotal?.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax:</span>
              <span>₹{tax?.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping:</span>
              <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
            </div>
            <div className="flex justify-between font-bold text-base border-t pt-2">
              <span>Total:</span>
              <span>₹{total?.toLocaleString()}</span>
            </div>
          </div>

          <div className="border-t pt-4">
            <div className="font-semibold mb-1">Shipping Address:</div>
            <div>{shippingAddress?.fullName}</div>
            <div>{shippingAddress?.address}</div>
            <div>{shippingAddress?.city}, {shippingAddress?.state} - {shippingAddress?.pincode}</div>
            <div>Phone: {shippingAddress?.phone}</div>
          </div>

          <div className="border-t pt-4">
            <div className="font-semibold">Payment Method:</div>
            <div className="capitalize">{paymentMethod}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Receipt;
