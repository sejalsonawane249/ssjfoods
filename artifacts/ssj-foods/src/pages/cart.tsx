import { Link } from "wouter";
import { useCart } from "@/hooks/use-cart";
import { formatCurrency } from "@/lib/utils";
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Cart() {
  const { items, updateQuantity, removeItem, subtotal, shipping, total, itemCount } = useCart();

  if (itemCount === 0) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center max-w-2xl mx-auto px-4 text-center">
        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6">
          <ShoppingBag className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-3xl font-display font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-muted-foreground mb-8">
          Looks like you haven't added any delicious treats to your cart yet.
        </p>
        <Link 
          href="/products"
          className="px-8 py-4 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 hover:-translate-y-0.5 transition-all"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-display font-bold mb-10">Shopping Cart</h1>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Cart Items */}
          <div className="flex-1">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-border">
              <div className="hidden sm:grid grid-cols-12 gap-4 pb-4 border-b border-border text-sm font-medium text-muted-foreground">
                <div className="col-span-6">Product</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-3 text-right">Total</div>
              </div>

              <div className="divide-y divide-border">
                <AnimatePresence>
                  {items.map((item) => (
                    <motion.div 
                      key={`${item.productId}-${item.weightOption}`}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="py-6 flex flex-col sm:grid sm:grid-cols-12 gap-4 items-center"
                    >
                      <div className="col-span-6 flex items-center gap-4 w-full">
                        <Link href={`/products/${item.productId}`} className="shrink-0">
                          <img 
                            src={item.imageUrl} 
                            alt={item.productName} 
                            className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border border-border"
                          />
                        </Link>
                        <div className="flex-1">
                          <Link href={`/products/${item.productId}`} className="font-bold text-foreground hover:text-primary transition-colors line-clamp-2">
                            {item.productName}
                          </Link>
                          <div className="text-sm text-muted-foreground mt-1 mb-2">
                            Size: <span className="font-medium text-foreground">{item.weightOption}</span>
                          </div>
                          <div className="font-semibold text-primary sm:hidden">
                            {formatCurrency(item.price)}
                          </div>
                        </div>
                      </div>

                      <div className="col-span-3 flex justify-center w-full sm:w-auto">
                        <div className="flex items-center bg-secondary/50 border border-border rounded-lg p-1 h-10 w-32">
                          <button 
                            onClick={() => updateQuantity(item.productId, item.weightOption, item.quantity - 1)}
                            className="w-8 h-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white rounded transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="flex-1 text-center font-bold text-sm">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.productId, item.weightOption, item.quantity + 1)}
                            className="w-8 h-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white rounded transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      <div className="col-span-3 flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4">
                        <span className="font-bold text-lg hidden sm:block">
                          {formatCurrency(item.price * item.quantity)}
                        </span>
                        <button
                          onClick={() => removeItem(item.productId, item.weightOption)}
                          className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors ml-auto sm:ml-0"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-[400px] shrink-0">
            <div className="bg-white rounded-3xl p-8 shadow-xl shadow-orange-900/5 border border-border sticky top-24">
              <h2 className="font-display font-bold text-2xl mb-6 pb-4 border-b border-border">Order Summary</h2>
              
              <div className="space-y-4 mb-8 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal ({itemCount} items)</span>
                  <span className="font-medium text-foreground">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-medium text-foreground">
                    {shipping === 0 ? <span className="text-green-600 font-bold">Free</span> : formatCurrency(shipping)}
                  </span>
                </div>
                {shipping > 0 && (
                  <div className="text-xs text-primary/80 bg-primary/5 p-3 rounded-lg mt-2">
                    Add {formatCurrency(500 - subtotal)} more for free shipping!
                  </div>
                )}
              </div>
              
              <div className="flex justify-between items-end mb-8 pt-6 border-t border-border">
                <span className="font-bold text-lg">Total</span>
                <div className="text-right">
                  <span className="font-bold text-3xl text-foreground block">{formatCurrency(total)}</span>
                  <span className="text-xs text-muted-foreground">Inclusive of all taxes</span>
                </div>
              </div>

              <Link 
                href="/checkout"
                className="w-full flex items-center justify-center gap-2 py-4 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/25 hover:bg-primary/90 hover:-translate-y-0.5 transition-all"
              >
                Proceed to Checkout <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
