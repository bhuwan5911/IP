import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState, useEffect } from "react";
import { useStore, type Category, type Condition } from "@/store/store";
import { ListingCard } from "@/components/ListingCard";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Search, SlidersHorizontal, X } from "lucide-react";

interface ListingsSearch {
  category?: Category;
  condition?: Condition;
  q?: string;
  location?: string;
}

export const Route = createFileRoute("/listings")({
  head: () => ({ meta: [{ title: "Browse listings — LocalMart" }] }),
  validateSearch: (s: Record<string, unknown>): ListingsSearch => ({
    category: (s.category as Category) || undefined,
    condition: (s.condition as Condition) || undefined,
    q: (s.q as string) || undefined,
    location: (s.location as string) || undefined,
  }),
  component: ListingsPage,
});

const categories: Category[] = ["books", "gadgets", "notes"];
const conditions: Condition[] = ["new", "good", "fair"];

function ListingsPage() {
  const { listings, fetchListings } = useStore();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000]);
  const [showFilters, setShowFilters] = useState(false);

  // Re-fetch from DB whenever search parameters change
  useEffect(() => {
    fetchListings({
      category: search.category,
      condition: search.condition,
      location: search.location,
      q: search.q
    });
  }, [search.category, search.condition, search.location, search.q, fetchListings]);

  const update = (patch: Partial<ListingsSearch>) =>
    navigate({ search: (prev: ListingsSearch) => ({ ...prev, ...patch }) });

  // Fallback local filtering for price slider since price might not be supported natively on backend yet
  const filtered = useMemo(() => {
    return listings.filter((l) => {
      // Local price filter fallback
      if (l.price < priceRange[0] || l.price > priceRange[1]) return false;
      return true;
    });
  }, [listings, priceRange]);

  const activeCount =
    (search.category ? 1 : 0) + (search.condition ? 1 : 0) + (search.location ? 1 : 0);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <div className="flex items-end justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Browse listings</h1>
          <p className="text-muted-foreground">{filtered.length} items available</p>
        </div>
      </div>

      {/* Search bar */}
      <div className="glass rounded-2xl p-3 flex items-center gap-2 mb-4">
        <Search className="h-5 w-5 text-muted-foreground ml-2 shrink-0" />
        <Input
          placeholder="Search by title or description…"
          value={search.q ?? ""}
          onChange={(e) => update({ q: e.target.value || undefined })}
          className="border-0 bg-transparent focus-visible:ring-0 shadow-none"
        />
        <Button variant="outline" size="sm" onClick={() => setShowFilters((s) => !s)} className="gap-1.5">
          <SlidersHorizontal className="h-4 w-4" />
          Filters {activeCount > 0 && <span className="px-1.5 rounded-full bg-primary text-primary-foreground text-xs">{activeCount}</span>}
        </Button>
      </div>

      <div className="grid lg:grid-cols-[280px_1fr] gap-6">
        {/* Filters */}
        <aside className={`${showFilters ? "block" : "hidden lg:block"} glass rounded-2xl p-5 h-fit space-y-6 sticky top-20`}>
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">Category</h3>
              {search.category && (
                <button onClick={() => update({ category: undefined })} className="text-xs text-muted-foreground hover:text-foreground">
                  <X className="h-3 w-3 inline" />
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => update({ category: search.category === c ? undefined : c })}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition ${
                    search.category === c ? "gradient-primary text-primary-foreground shadow-glow" : "bg-secondary hover:bg-muted"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">Condition</h3>
              {search.condition && (
                <button onClick={() => update({ condition: undefined })} className="text-xs text-muted-foreground hover:text-foreground">
                  <X className="h-3 w-3 inline" />
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {conditions.map((c) => (
                <button
                  key={c}
                  onClick={() => update({ condition: search.condition === c ? undefined : c })}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition ${
                    search.condition === c ? "gradient-primary text-primary-foreground shadow-glow" : "bg-secondary hover:bg-muted"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Price range</Label>
            <Slider
              value={priceRange}
              onValueChange={(v) => setPriceRange(v as [number, number])}
              max={50000}
              step={500}
              className="mt-3"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>₹{priceRange[0].toLocaleString()}</span>
              <span>₹{priceRange[1].toLocaleString()}</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="loc">Campus / Location</Label>
            <Input
              id="loc"
              placeholder="e.g. IIT Bombay"
              value={search.location ?? ""}
              onChange={(e) => update({ location: e.target.value || undefined })}
            />
          </div>
        </aside>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="glass rounded-2xl p-16 text-center">
            <p className="text-lg font-semibold">No listings match your filters</p>
            <p className="text-muted-foreground text-sm mt-1">Try widening your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map((l) => <ListingCard key={l.id} listing={l} />)}
          </div>
        )}
      </div>
    </div>
  );
}
