import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCart } from "@/hooks/use-cart";
import { useCreateOrder } from "@workspace/api-client-react";
import { formatCurrency } from "@/lib/utils";
import { useLocation } from "wouter";
import { toast } from "@/hooks/use-toast";
import { ArrowLeft, Loader2, ShieldCheck } from "lucide-react";
import { Link } from "wouter";

const checkoutSchema = z.object({
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  customerEmail: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Valid phone number required"),
  address: z.string().min(10, "Please enter a complete delivery address"),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function Checkout() {
  const { items, subtotal, shipping, total, clearCart } = useCart();
  const [, setLocation] = useLocation();
  const { mutate: createOrder, isPending } = useCreateOrder();

  const { register, handleSubmit, formState: { errors } } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema)
  });

  // Redirect if cart is empty
  if (items.length === 0 && !isPending) {
    setLocation("/cart");
    return null;
  }

  const onSubmit = (data: CheckoutFormValues) => {
    const orderData = {
      ...data,
      totalAmount: total,
      items: items.map(item => ({
        productId: item.productId,
        productName: item.productName,
        quantity: item.quantity,
        price: item.price
      }))
    };

    createOrder({ data: orderData }, {
      onSuccess: () => {
        clearCart();
        toast({
          title: "Order Placed Successfully!",
          description: "Thank you for shopping with SSJ Foods.",
        });
        setLocation("/");
      },
      onError: (error) => {
        toast({
          title: "Order Failed",
          description: error.message || "Something went wrong. Please try again.",
          variant: "destructive"
        });
      }
    });
  };

  return (
    <div className="min-h-screen pt-24 pb-20 bg-secondary/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Link href="/cart" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 font-medium">
          <ArrowLeft className="w-4 h-4" /> Back to Cart
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Checkout Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-border">
              <h1 className="text-3xl font-display font-bold mb-8">Delivery Details</h1>
              
              <form id="checkout-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">Full Name</label>
                    <input 
                      {...register("customerName")}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      placeholder="John Doe"
                    />
                    {errors.customerName && <p className="text-destructive text-xs">{errors.customerName.message}</p>}
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">Email Address</label>
                    <input 
                      {...register("customerEmail")}
                      type="email"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      placeholder="john@example.com"
                    />
                    {errors.customerEmail && <p className="text-destructive text-xs">{errors.customerEmail.message}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Phone Number</label>
                  <input 
                    {...register("phone")}
                    type="tel"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    placeholder="+91 98765 43210"
                  />
                  {errors.phone && <p className="text-destructive text-xs">{errors.phone.message}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Delivery Address</label>
                  <textarea 
                    {...register("address")}
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                    placeholder="Enter your complete address with landmark and pincode"
                  />
                  {errors.address && <p className="text-destructive text-xs">{errors.address.message}</p>}
                </div>
              </form>
            </div>
          </div>

          {/* Order Summary & Payment */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-8 shadow-xl shadow-orange-900/5 border border-border sticky top-24">
              <h2 className="font-display font-bold text-2xl mb-6">Your Order</h2>
              
              <div className="max-h-[300px] overflow-y-auto pr-2 mb-6 space-y-4 divide-y divide-border">
                {items.map((item) => (
                  <div key={`${item.productId}-${item.weightOption}`} className="pt-4 first:pt-0 flex gap-4">
                    <div className="w-16 h-16 rounded-xl bg-secondary/50 border border-border overflow-hidden shrink-0 relative">
                      <img src={item.imageUrl} alt={item.productName} className="w-full h-full object-cover" />
                      <div className="absolute -top-2 -right-2 bg-primary text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                        {item.quantity}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm line-clamp-1">{item.productName}</h4>
                      <p className="text-xs text-muted-foreground">{item.weightOption}</p>
                      <p className="font-medium text-sm mt-1">{formatCurrency(item.price)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 mb-6 py-6 border-y border-border text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium text-foreground">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-medium text-foreground">
                    {shipping === 0 ? <span className="text-green-600">Free</span> : formatCurrency(shipping)}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-8">
                <span className="font-bold text-lg">Total to Pay</span>
                <span className="font-bold text-3xl text-foreground">{formatCurrency(total)}</span>
              </div>

              <div className="bg-secondary/50 rounded-xl p-4 mb-8 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Payments are processed securely. Your order will be dispatched within 24 hours of successful payment.
                </p>
              </div>

              <button
                type="submit"
                form="checkout-form"
                disabled={isPending}
                className="w-full flex items-center justify-center gap-2 py-4 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/25 hover:bg-primary/90 hover:-translate-y-0.5 transition-all disabled:opacity-70 disabled:hover:transform-none disabled:cursor-not-allowed"
              >
                {isPending ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> Processing...</>
                ) : (
                  `Pay ${formatCurrency(total)}`
                )}
              </button>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
