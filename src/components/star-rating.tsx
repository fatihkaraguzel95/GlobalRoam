import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  maxStars?: number;
  className?: string;
}

export function StarRating({ rating, maxStars = 5, className }: StarRatingProps) {
  return (
    <div className={cn("flex items-center gap-0.5", className)}>
      {[...Array(maxStars)].map((_, index) => (
        <Star
          key={index}
          className={cn(
            "h-4 w-4",
            rating > index ? "text-accent fill-accent" : "text-muted-foreground/50"
          )}
        />
      ))}
    </div>
  );
}
