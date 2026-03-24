import { Link } from "wouter";
import { ArrowRight, Star, ShieldCheck, HeartHandshake } from "lucide-react";
import { motion } from "framer-motion";
import { useListProducts } from "@workspace/api-client-react";
import { ProductCard } from "@/components/ui/product-card";

export default function Home() {
  const { data: products, isLoading } = useListProducts();

  const bestSellers = products?.filter(p => p.isBestSeller).slice(0, 4) || [];

  return (
    <main className="min-h-screen pb-20">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Hero Background - Unsplash URL */}
        {/* landing page hero scenic traditional indian sweets laddu setup */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1601050690597-df0568f70950?w=1400&q=80" 
            alt="Traditional Indian Sweets" 
            className="w-full h-full object-cover object-right"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6 border border-primary/20">
                100% Pure & Authentic
              </span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.1] mb-6 text-foreground text-balance">
                Taste the Tradition in Every Bite.
              </h1>
              <p className="text-lg md:text-xl text-foreground/80 mb-8 max-w-lg text-balance">
                Handcrafted Laddus, crispy Khakharas, and pure A2 Ghee made with recipes passed down through generations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/products" 
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white rounded-xl font-semibold hover:bg-primary/90 transition-all hover:shadow-lg hover:-translate-y-0.5"
                >
                  Shop Now <ArrowRight className="w-5 h-5" />
                </Link>
                <Link 
                  href="/products?category=Laddu" 
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-foreground border border-border rounded-xl font-semibold hover:bg-secondary transition-all"
                >
                  Explore Sweets
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features/Trust Banners */}
      <section className="py-12 bg-white border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-border">
            <div className="flex flex-col items-center text-center px-6 pt-6 md:pt-0">
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-primary mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg mb-2">Premium Quality</h3>
              <p className="text-muted-foreground text-sm text-balance">Sourced from the finest ingredients with strict quality checks.</p>
            </div>
            <div className="flex flex-col items-center text-center px-6 pt-6 md:pt-0">
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-primary mb-4">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg mb-2">Handcrafted Love</h3>
              <p className="text-muted-foreground text-sm text-balance">Made by expert artisans following traditional family recipes.</p>
            </div>
            <div className="flex flex-col items-center text-center px-6 pt-6 md:pt-0">
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-primary mb-4">
                <Star className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg mb-2">Authentic Taste</h3>
              <p className="text-muted-foreground text-sm text-balance">No artificial preservatives or colors. Just pure, real flavor.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Shop by Category</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Laddu", img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80", color: "bg-orange-100" },
              { name: "Khakhara", img: "https://images.unsplash.com/photo-1626132647523-66db69bba246?w=600&q=80", color: "bg-amber-100" },
              { name: "Ghee", img: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=600&q=80", color: "bg-yellow-100" },
              { name: "Healthy Snacks", img: "https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=600&q=80", color: "bg-green-100" }
            ].map((cat, i) => (
              <Link key={cat.name} href={`/products?category=${cat.name}`}>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group relative rounded-3xl overflow-hidden aspect-[4/5] shadow-lg cursor-pointer"
                >
                  <img src={cat.img} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-white font-display font-bold text-2xl mb-2">{cat.name}</h3>
                    <span className="text-white/90 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                      Explore <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Our Best Sellers</h2>
              <p className="text-muted-foreground">The most loved items by our community.</p>
            </div>
            <Link href="/products" className="text-primary font-semibold hover:underline flex items-center gap-1">
              View All Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="bg-white rounded-2xl h-[400px] animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {bestSellers.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
