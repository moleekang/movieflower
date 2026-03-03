import { getInquiries } from "@/app/actions/inquiry"
import InquiriesClient from "./InquiriesClient"

export default async function InquiriesPage() {
  const inquiries = await getInquiries()
  return <InquiriesClient initialInquiries={inquiries} />
}
