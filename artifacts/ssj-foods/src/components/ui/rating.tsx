import { Star, StarHalf } from "lucide-react";
import { cn } from "@/lib/utils";

interface RatingProps {
  value: number;
  count?: number;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function Rating({ value, count, className, size = "sm" }: RatingProps) {
  const fullStars = Math.floor(value);
  const hasHalfStar = value % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  const iconSize = {
    sm: "w-3 h-3 md:w-4 md:h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  }[size];

  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div className="flex text-amber-400">
        {[...Array(fullStars)].map((_, i) => (
          <Star key={`full-${i}`} className={cn("fill-current", iconSize)} />
        ))}
        {hasHalfStar && <StarHalf className={cn("fill-current", iconSize)} />}
        {[...Array(emptyStars)].map((_, i) => (
          <Star key={`empty-${i}`} className={cn("text-muted-foreground/30", iconSize)} />
        ))}
      </div>
      {count !== undefined && (
        <span className="text-xs text-muted-foreground font-medium">({count})</span>
      )}
    </div>
  );
}
