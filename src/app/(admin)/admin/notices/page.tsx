import { getNotices } from "@/app/actions/notice"
import NoticesClient from "./NoticesClient"

export default async function NoticesPage() {
  const notices = await getNotices()
  return <NoticesClient initialNotices={notices} />
}
