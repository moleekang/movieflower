import { getEvents } from "@/app/actions/event"
import EventsClient from "./EventsClient"

export default async function EventsPage() {
  const events = await getEvents()
  return <EventsClient initialEvents={events} />
}
