// Razorpay integration helper
export const loadRazorpay = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

interface RazorpayOptions {
  amount: number;
  currency: string;
  name: string;
  description: string;
  orderId: string;
  handler: (response: any) => void;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
  theme: {
    color: string;
  };
}

export const createRazorpayOrder = async (options: RazorpayOptions) => {
  const res = await loadRazorpay();

  if (!res) {
    alert("Razorpay SDK failed to load. Please check your internet connection.");
    return;
  }

  const razorpayOptions = {
    key: import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_test_demo", // Use test key for demo
    amount: options.amount * 100, // Convert to paise
    currency: options.currency,
    name: options.name,
    description: options.description,
    order_id: options.orderId,
    handler: options.handler,
    prefill: options.prefill,
    theme: options.theme,
    modal: {
      ondismiss: () => {
        console.log("Payment cancelled by user");
      },
    },
  };

  const paymentObject = new (window as any).Razorpay(razorpayOptions);
  paymentObject.open();
};
