import { Card } from "./Card";
import { StarRow } from "./StarRow";
import type { Review } from "@/lib/reviews";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <Card variant="fill" className="flex h-full flex-col p-6">
      <StarRow count={review.rating} size={18} />
      <blockquote className="mt-4 flex-1 text-ink">
        “{review.quote}”
      </blockquote>
      <figcaption className="mt-5 font-sans text-sm font-semibold text-ink-600">
        {review.name} — {review.town}
      </figcaption>
    </Card>
  );
}
