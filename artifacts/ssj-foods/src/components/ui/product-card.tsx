import { Link } from "wouter";
import { ShoppingCart } from "lucide-react";
import type { Product } from "@workspace/api-client-react";
import { formatCurrency, getFallbackImage } from "@/lib/utils";
import { Rating } from "./rating";
import { useCart } from "@/hooks/use-cart";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const imageUrl = product.imageUrl || getFallbackImage(product.category);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating to detail page
    addItem({
      productId: product.id,
      productName: product.name,
      price: product.price,
      quantity: 1,
      weightOption: product.weightOptions?.[0] || product.weight || "Standard",
      imageUrl: imageUrl,
    });
  };

  return (
    <Link href={`/products/${product.id}`} className="group block h-full">
      <div className="bg-white rounded-2xl overflow-hidden shadow-md shadow-orange-900/5 border border-border/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 h-full flex flex-col">
        
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-secondary/50">
          <img
            src={imageUrl}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.isBestSeller && (
              <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                Best Seller
              </span>
            )}
            {!product.inStock && (
              <span className="bg-destructive text-destructive-foreground text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                Out of Stock
              </span>
            )}
          </div>
          
          {/* Category Pill */}
          <span className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm text-foreground text-xs font-semibold px-3 py-1 rounded-full">
            {product.category}
          </span>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          <Rating value={product.rating} count={product.reviewCount} className="mb-2" />
          
          <h3 className="font-display font-semibold text-lg text-foreground line-clamp-2 leading-tight mb-1 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          
          <p className="text-muted-foreground text-sm line-clamp-2 mb-4 flex-1">
            {product.description}
          </p>
          
          <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/60">
            <span className="font-bold text-lg text-foreground">
              {formatCurrency(product.price)}
            </span>
            
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center transition-all duration-300 hover:bg-primary hover:text-white disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-primary/10 disabled:hover:text-primary group/btn"
              aria-label="Add to cart"
            >
              <ShoppingCart className="w-4 h-4 transition-transform group-hover/btn:scale-110" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
