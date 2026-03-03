import { getReviews } from "@/app/actions/review"
import ReviewsClient from "./ReviewsClient"

export default async function ReviewsPage() {
  const reviews = await getReviews()
  return <ReviewsClient initialReviews={reviews} />
}
