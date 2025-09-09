// src/app/venue/[id]/page.tsx
import VenueDetailClient from "./VenueDetailClient";

// Next.js 15: params is a Promise in Server Components.
// Unwrap it here, then pass plain props to the Client component.
export default async function VenueDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params; // ✅ unwrap params

  return <VenueDetailClient id={id} />;
}
