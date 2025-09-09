"use client";
import { useMemo, useState } from "react";
import BottomNav from "@/components/BottomNav";
import FilterChips from "@/components/FilterChips";
import VenueCard from "@/components/VenueCard";
import { VENUES } from "@/lib/mockData";

const FILTERS = ["All", "Gym", "Yoga", "Sports"] as const;
type SortKey = "Nearest" | "Rating";

export default function ExplorePage() {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<string[]>(["All"]);
  const [sortBy, setSortBy] = useState<SortKey>("Nearest");

  const toggleFilter = (opt: string) => {
    if (opt === "All") { setFilters(["All"]); return; }
    const set = new Set(filters.includes("All") ? [] : filters);
    set.has(opt) ? set.delete(opt) : set.add(opt);
    const arr = Array.from(set);
    setFilters(arr.length ? arr : ["All"]);
  };

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    let out = VENUES.filter(v =>
      (!q || v.name.toLowerCase().includes(q)) &&
      (filters.includes("All") ||
        (filters.includes("Gym") && v.types.includes("Gym")) ||
        (filters.includes("Yoga") && v.types.includes("Yoga")) ||
        (filters.includes("Sports") && v.types.includes("Sports")))
    );
    out = [...out].sort((a, b) =>
      sortBy === "Nearest" ? a.distanceKm - b.distanceKm : b.rating - a.rating
    );
    return out;
  }, [query, filters, sortBy]);

  return (
    <main className="min-h-dvh bg-white pb-20">
      {/* Header */}
      <header className="mx-auto max-w-md px-4 py-4">
        <h1 className="text-xl font-extrabold text-center">Explore Venues</h1>

        {/* Search */}
        <div className="mt-3">
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search venues, sports, activities…"
            className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-[#00C2C7]"
          />
        </div>

        {/* Chips */}
        <FilterChips options={[...FILTERS]} active={filters} onToggle={toggleFilter} />

        {/* Sort */}
        <div className="px-0 mt-3">
          <label className="text-sm text-gray-600">Sort</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            className="mt-1 w-full rounded-2xl border border-gray-200 px-3 py-2"
          >
            <option>Nearest</option>
            <option>Rating</option>
          </select>
        </div>
      </header>

      {/* Venue list */}
      <section className="mx-auto max-w-md px-4 flex flex-col gap-4">
        {list.map(v => <VenueCard key={v.id} v={v} />)}
      </section>

      <BottomNav active="explore" />
    </main>
  );
}
