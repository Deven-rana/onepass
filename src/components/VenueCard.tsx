import Link from "next/link";
import { Venue } from "@/lib/mockData";

export default function VenueCard({ v }: { v: Venue }) {
  return (
    <div className="rounded-2xl shadow-sm border border-[#EAEAEA] overflow-hidden bg-white">
      {v.image && (
        <img
          src={v.image}
          alt={v.name}
          className="w-full h-40 object-cover"
        />
      )}
      <div className="p-4">
        {/* Venue name + type */}
        <h3 className="text-lg font-extrabold">{v.name}</h3>
        <p className="text-sm text-gray-500">{v.types.join(", ")}</p>

        {/* Distance + Rating */}
        <div className="mt-2 flex items-center justify-between text-sm">
          <span className="flex items-center gap-1 text-gray-600">
            <span>📍</span>
            {v.distanceKm.toFixed(1)} km
          </span>
          <span className="flex items-center gap-1 text-gray-600">
            <span>⭐</span>
            {v.rating.toFixed(1)}
          </span>
        </div>

        {/* View button → links to Venue Details */}
        <Link
          href={`/venue/${v.id}`}
          className="mt-4 block w-full text-center bg-[#00C2C7] text-white font-semibold rounded-2xl py-3"
        >
          View
        </Link>
      </div>
    </div>
  );
}
