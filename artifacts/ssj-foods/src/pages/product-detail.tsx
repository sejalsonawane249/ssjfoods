import { useState } from "react";
import { useGetProduct } from "@workspace/api-client-react";
import { useCart } from "@/hooks/use-cart";
import { getFallbackImage, formatCurrency } from "@/lib/utils";
import { Rating } from "@/components/ui/rating";
import { Minus, Plus, ShoppingBag, Check, Info, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

interface Props {
  id: string;
}

export default function ProductDetail({ id }: Props) {
  const productId = parseInt(id, 10);
  const { data: product, isLoading, error } = useGetProduct(productId);
  const { addItem } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [selectedWeight, setSelectedWeight] = useState<string>("");
  const [isAdded, setIsAdded] = useState(false);

  // Initialize selected weight when product loads
  if (product && !selectedWeight && product.weightOptions?.length > 0) {
    setSelectedWeight(product.weightOptions[0]);
  } else if (product && !selectedWeight && product.weight) {
    setSelectedWeight(product.weight);
  }

  if (isLoading) {
    return (
      <div className="min-h-screen pt-32 pb-20 max-w-7xl mx-auto px-4 animate-pulse flex gap-12">
        <div className="w-1/2 bg-white rounded-3xl h-[600px]" />
        <div className="w-1/2 space-y-6 pt-10">
          <div className="h-10 bg-white rounded-lg w-3/4" />
          <div className="h-6 bg-white rounded-lg w-1/4" />
          <div className="h-32 bg-white rounded-lg w-full" />
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Product Not Found</h2>
          <Link href="/products" className="text-primary hover:underline">Return to Shop</Link>
        </div>
      </div>
    );
  }

  const imageUrl = product.imageUrl || getFallbackImage(product.category);

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      productName: product.name,
      price: product.price,
      quantity,
      weightOption: selectedWeight,
      imageUrl,
    });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-primary transition-colors">Products</Link>
          <span>/</span>
          <span className="text-foreground font-medium">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Image Section */}
          <div className="relative rounded-3xl overflow-hidden bg-white shadow-xl shadow-orange-900/5 border border-border aspect-square lg:aspect-auto lg:h-[600px] lg:sticky lg:top-32">
            <img 
              src={imageUrl} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
            {product.isBestSeller && (
              <span className="absolute top-6 left-6 bg-primary text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-lg">
                Best Seller
              </span>
            )}
          </div>

          {/* Details Section */}
          <div className="flex flex-col py-6">
            <div className="mb-2">
              <span className="text-primary font-semibold tracking-wider text-sm uppercase">
                {product.category}
              </span>
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-display font-bold text-foreground leading-tight mb-4 text-balance">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-4 mb-6">
              <Rating value={product.rating} count={product.reviewCount} size="md" />
              <span className="text-muted-foreground text-sm">
                | {product.reviewCount > 0 ? "Highly Rated" : "New Arrival"}
              </span>
            </div>

            <div className="text-3xl font-bold text-foreground mb-8">
              {formatCurrency(product.price)}
            </div>

            <p className="text-muted-foreground leading-relaxed mb-8 text-lg">
              {product.description}
            </p>

            {/* Weight Selection */}
            {(product.weightOptions?.length > 0 || product.weight) && (
              <div className="mb-8">
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-primary" /> Select Size
                </h3>
                <div className="flex flex-wrap gap-3">
                  {(product.weightOptions?.length > 0 ? product.weightOptions : [product.weight]).map((w) => (
                    <button
                      key={w}
                      onClick={() => setSelectedWeight(w)}
                      className={`px-5 py-2.5 rounded-xl border-2 font-medium transition-all ${
                        selectedWeight === w 
                          ? "border-primary bg-primary/5 text-primary shadow-sm" 
                          : "border-border bg-white text-foreground hover:border-primary/40 hover:bg-secondary/50"
                      }`}
                    >
                      {w}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10 pb-10 border-b border-border/80">
              <div className="flex items-center bg-white border border-border rounded-xl p-1 h-14 w-full sm:w-32 shrink-0">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="flex-1 text-center font-bold text-lg">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`flex-1 h-14 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-lg ${
                  !product.inStock 
                    ? "bg-muted text-muted-foreground cursor-not-allowed shadow-none" 
                    : isAdded 
                      ? "bg-green-600 text-white shadow-green-900/20" 
                      : "bg-primary text-white hover:bg-primary/90 hover:shadow-primary/25"
                }`}
              >
                {isAdded ? (
                  <><Check className="w-5 h-5" /> Added to Cart</>
                ) : !product.inStock ? (
                  "Out of Stock"
                ) : (
                  <><ShoppingBag className="w-5 h-5" /> Add to Cart</>
                )}
              </motion.button>
            </div>

            {/* Extra Info */}
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center shrink-0">
                  <Info className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1">Ingredients</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {product.ingredients || "Premium quality traditional ingredients, made without artificial preservatives."}
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1">Quality Promise</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    100% vegetarian, hygienically packed, and delivered fresh to your doorstep.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
