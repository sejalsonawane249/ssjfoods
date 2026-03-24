import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
  }).format(amount);
}

// Helper to provide consistent stunning imagery if API lacks it
export function getFallbackImage(category: string | undefined): string {
  const cat = (category || "").toLowerCase();
  if (cat.includes('laddu')) return "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80";
  if (cat.includes('khakhara')) return "https://images.unsplash.com/photo-1626132647523-66db69bba246?w=600&q=80";
  if (cat.includes('ghee')) return "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=600&q=80";
  return "https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=600&q=80"; // healthy snacks
}
